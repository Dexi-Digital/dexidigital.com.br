import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  validarLeadConversa,
  digitosWhatsApp,
  mascaraWhatsApp,
  resumoDoLead,
  montarEmailConversa,
} from './lead-conversa.ts';
import { salvarLead, listarLeads, marcarLeadAvisado } from './leads-db.ts';
import { rotuloCta, hrefCta, mensagemWhatsApp, segmentoDoCaminho, ROTULO_CTA_CURTO } from './cta.ts';

const BASE = { nome: 'Ana Teste', empresa: 'Loja Teste', whatsapp: '(34) 99999-0000' };

test('aceita os três campos obrigatórios e normaliza o WhatsApp', () => {
  const r = validarLeadConversa(BASE);
  assert.equal(r.ok, true);
  if (!r.ok) return;
  assert.equal(r.lead.whatsapp, '34999990000');
  assert.equal(r.lead.segmento, 'geral');
  assert.equal(r.lead.cta, 'direto');
  assert.equal(r.lead.origem, 'dexi');
  assert.equal(r.lead.mensagem, '');
});

test('guarda segmento, cta, página e UTMs válidos', () => {
  const r = validarLeadConversa({
    ...BASE,
    mensagem: 'Vendemos pelo WhatsApp.',
    segmento: 'clinicas',
    cta: 'hero',
    pagina: 'https://dexidigital.com.br/contato?cta=hero&seg=clinicas',
    utm: { utm_source: 'google', outra: 'x' },
    eventId: 'abc',
  });
  assert.equal(r.ok, true);
  if (!r.ok) return;
  assert.equal(r.lead.segmento, 'clinicas');
  assert.equal(r.lead.cta, 'hero');
  assert.deepEqual(r.lead.utm, { utm_source: 'google' });
  assert.equal(r.lead.eventId, 'abc');
});

test('segmento desconhecido vira geral', () => {
  const r = validarLeadConversa({ ...BASE, segmento: 'banco' });
  assert.equal(r.ok && r.lead.segmento, 'geral');
});

test('recusa campo obrigatório vazio e aponta qual', () => {
  const semNome = validarLeadConversa({ ...BASE, nome: '  ' });
  assert.deepEqual(semNome.ok ? null : semNome.campo, 'nome');
  const semEmpresa = validarLeadConversa({ ...BASE, empresa: '' });
  assert.deepEqual(semEmpresa.ok ? null : semEmpresa.campo, 'empresa');
  const semZap = validarLeadConversa({ ...BASE, whatsapp: '9999' });
  assert.deepEqual(semZap.ok ? null : semZap.campo, 'whatsapp');
});

test('recusa quando o campo-isca vem preenchido', () => {
  const r = validarLeadConversa({ ...BASE, website: 'http://spam.example' });
  assert.equal(r.ok, false);
});

test('recusa corpo que não é objeto', () => {
  assert.equal(validarLeadConversa(null).ok, false);
  assert.equal(validarLeadConversa('texto').ok, false);
  assert.equal(validarLeadConversa([]).ok, false);
});

test('dígitos do WhatsApp: com 55, fixo de 10 dígitos e inválidos', () => {
  assert.equal(digitosWhatsApp('+55 (11) 99184-7629'), '11991847629');
  assert.equal(digitosWhatsApp('34 3232-0000'), '3432320000');
  assert.equal(digitosWhatsApp('0800 123 4567'), '');
  assert.equal(digitosWhatsApp('123'), '');
  assert.equal(digitosWhatsApp(undefined), '');
});

test('máscara do WhatsApp acompanha a digitação', () => {
  assert.equal(mascaraWhatsApp(''), '');
  assert.equal(mascaraWhatsApp('3'), '(3');
  assert.equal(mascaraWhatsApp('349'), '(34) 9');
  assert.equal(mascaraWhatsApp('3432320000'), '(34) 3232-0000');
  assert.equal(mascaraWhatsApp('34999990000'), '(34) 99999-0000');
  assert.equal(mascaraWhatsApp('349999900001234'), '(34) 99999-0000');
});

test('resumo e e-mail escapam HTML e não usam travessão', () => {
  const r = validarLeadConversa({ ...BASE, nome: '<b>Ana</b>', mensagem: 'linha 1\nlinha 2', cta: 'hero' });
  assert.equal(r.ok, true);
  if (!r.ok) return;
  const resumo = resumoDoLead(r.lead);
  assert.match(resumo, /Como vende hoje: linha 1/);
  assert.match(resumo, /CTA: hero/);
  const email = montarEmailConversa(r.lead, new Date('2026-12-10T12:00:00Z'));
  assert.ok(!email.html.includes('<b>Ana</b>'));
  assert.ok(email.html.includes('&lt;b&gt;Ana&lt;/b&gt;'));
  assert.ok(email.html.includes('phone=5534999990000'));
  assert.ok(!email.html.includes('—') && !email.subject.includes('—'));
});

test('banco interno grava, lista do mais novo para o mais antigo e marca aviso', () => {
  const pasta = mkdtempSync(join(tmpdir(), 'leads-'));
  const caminho = join(pasta, 'leads.db');
  try {
    const base = {
      tipo: 'conversa' as const,
      origem: 'dexidigital.com.br',
      empresa: 'Loja Teste',
      whatsapp: '(34) 99999-0000',
      email: '',
      resumo: 'x',
      segmento: 'geral',
      cta: 'hero',
      pagina: '',
    };
    const id1 = salvarLead({ ...base, nome: 'Primeiro' }, caminho);
    const id2 = salvarLead({ ...base, nome: 'Segundo' }, caminho);
    marcarLeadAvisado(id1, caminho);
    const leads = listarLeads(caminho);
    assert.equal(leads.length, 2);
    assert.equal(leads[0].id, id2);
    assert.equal(leads[0].emailEnviado, false);
    assert.equal(leads[1].nome, 'Primeiro');
    assert.equal(leads[1].emailEnviado, true);
  } finally {
    rmSync(pasta, { recursive: true, force: true });
  }
});

test('CTA único: rótulos, destino e mensagem do WhatsApp por segmento', () => {
  assert.equal(rotuloCta(), 'Descobrir onde a IA vende na minha empresa');
  assert.equal(rotuloCta('automotivo'), 'Descobrir onde a IA vende na minha loja');
  assert.equal(rotuloCta('construtoras'), 'Descobrir onde a IA vende na minha incorporadora');
  assert.equal(rotuloCta('clinicas'), 'Descobrir onde a IA vende na minha clínica');
  assert.equal(rotuloCta('automotivo', 'grupo'), 'Descobrir onde a IA vende no meu grupo');
  assert.equal(ROTULO_CTA_CURTO, 'Descobrir onde a IA vende');
  assert.equal(hrefCta('hero', 'clinicas'), '/contato?cta=hero&seg=clinicas');
  assert.equal(hrefCta('header'), '/contato?cta=header&seg=geral');
  assert.equal(mensagemWhatsApp('geral'), 'Olá! Quero descobrir onde a IA vende na minha empresa.');
  assert.equal(segmentoDoCaminho('/'), 'geral');
  assert.equal(segmentoDoCaminho('/automotivo'), 'automotivo');
  assert.equal(segmentoDoCaminho('/setores/grupos/multimarcas'), 'automotivo');
  assert.equal(segmentoDoCaminho('/construtoras'), 'construtoras');
  assert.equal(segmentoDoCaminho('/clinicas'), 'clinicas');
});
