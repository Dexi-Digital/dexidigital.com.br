// O que assistentes e agentes de IA leem para descobrir a Dexi: o /llms.txt, o
// /llms-full.txt e o /.well-known/poppy.json (Personal Agent Protocol 1.0, seção 3).
// A Dexi oferece só o site, sem login: o kit do protocolo manda publicar
// protocol_version, organization e web, sem auth ("Website only").
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const raiz = new URL('..', import.meta.url).pathname;
const ler = (caminho: string) => readFileSync(join(raiz, caminho), 'utf8');
const poppy = () => JSON.parse(ler('public/.well-known/poppy.json'));

const APRESENTACAO_FYKOS = 'Criadora do Fykos, Agentic Revenue Platform com duas frentes: Agentic Commerce e Revenue OS.';

test('poppy.json: versão 1.0 e organização no domínio que serve o arquivo', () => {
  const doc = poppy();
  assert.equal(doc.protocol_version, '1.0');
  assert.equal(doc.organization.name, 'Dexi Digital');
  assert.equal(doc.organization.domain, 'dexidigital.com.br');
});

test('poppy.json: só o site, sem login, sem agente e sem APIs', () => {
  const doc = poppy();
  assert.deepEqual(doc.web, {});
  for (const campo of ['auth', 'agent', 'apis', 'tasks', 'extensions']) {
    assert.equal(campo in doc, false, `não deve ter ${campo}`);
  }
});

test('poppy.json: o logo é um arquivo do próprio site', () => {
  const { logo_uri } = poppy().organization;
  assert.match(logo_uri, /^https:\/\/dexidigital\.com\.br\/[a-z-]+\.png$/);
  assert.ok(existsSync(join(raiz, 'public', new URL(logo_uri).pathname)), `${logo_uri} não está em public/`);
});

test('llms.txt apresenta o Fykos com as duas frentes e aponta para o Agentic Commerce', () => {
  const llms = ler('public/llms.txt');
  assert.ok(llms.includes(APRESENTACAO_FYKOS));
  assert.match(llms, /\[O Fykos\]\(https:\/\/dexidigital\.com\.br\/o-fykos\): Agentic Revenue Platform da Dexi/);
  assert.match(llms, /\n- \[Fykos Agentic Commerce\]\(https:\/\/fykos\.com\.br\/agentic-commerce\/\): /);
  assert.doesNotMatch(llms, /produto de inteligência e execução comercial\./);
});

test('llms-full.txt traz a mesma apresentação do Fykos', () => {
  const rota = ler('app/llms-full.txt/route.ts');
  assert.ok(rota.includes(APRESENTACAO_FYKOS));
  assert.doesNotMatch(rota, /Criadora do Fykos, produto de inteligência e execução comercial\./);
});

test('nada do que os agentes leem cita Muse, Poppy ou cliente', () => {
  for (const arquivo of ['public/llms.txt', 'app/llms-full.txt/route.ts', 'public/.well-known/poppy.json']) {
    assert.doesNotMatch(ler(arquivo), /\b(Muse|Poppy|Attra)\b/, arquivo);
  }
});
