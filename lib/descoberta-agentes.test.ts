// O que assistentes e agentes de IA leem para descobrir a Dexi Digital: o /llms.txt, o
// /llms-full.txt e o /.well-known/poppy.json (Personal Agent Protocol 1.0, seção 3).
// A Dexi Digital oferece só o site, sem login: o kit do protocolo manda publicar
// protocol_version, organization e web, sem auth ("Website only").
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const raiz = new URL('..', import.meta.url).pathname;
const ler = (caminho: string) => readFileSync(join(raiz, caminho), 'utf8');
const poppy = () => JSON.parse(ler('public/.well-known/poppy.json'));

// Posicionamento de dez/2026: a empresa decide onde a IA vale e implementa; o
// Fykos é um produto dela, não o protagonista.
const HEADLINE = 'IA só vale se terminar em venda. A gente descobre onde, e implementa.';
const DESCRICAO =
  'A Dexi Digital decide com você onde a IA chega mais perto da venda na sua operação e implementa com as ferramentas que você já usa.';
const ARQUIVOS_DE_TEXTO = ['public/llms.txt', 'app/llms-full.txt/route.ts'];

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

test('llms.txt e llms-full.txt abrem com a headline e a descrição do posicionamento', () => {
  for (const arquivo of ARQUIVOS_DE_TEXTO) {
    const texto = ler(arquivo);
    assert.ok(texto.includes(`> ${HEADLINE} ${DESCRICAO}`), arquivo);
  }
});

test('llms.txt lista o Fykos como produto da Dexi Digital e aponta para o Agentic Commerce', () => {
  const llms = ler('public/llms.txt');
  assert.match(llms, /\n## Produto da Dexi Digital\n\n- \[Fykos\]\(https:\/\/dexidigital\.com\.br\/o-fykos\): produto desenvolvido pela Dexi Digital/);
  assert.match(llms, /\n- \[Fykos Agentic Commerce\]\(https:\/\/fykos\.com\.br\/agentic-commerce\/\): /);
});

test('o Fykos não é o protagonista: fora da abertura e sem os nomes de categoria antigos', () => {
  for (const arquivo of ARQUIVOS_DE_TEXTO) {
    const texto = ler(arquivo);
    const abertura = texto.split('\n').find((linha) => linha.trimStart().replace(/^'/, '').startsWith('> ')) ?? '';
    assert.doesNotMatch(abertura, /Fykos/, arquivo);
    assert.doesNotMatch(texto, /Criadora do Fykos|Agentic Revenue Platform|Revenue OS|decisões comerciais de alto valor/, arquivo);
  }
});

test('sem "aderência", sem "Dexi" sozinho e sem as páginas que saíram do caminho', () => {
  for (const arquivo of ARQUIVOS_DE_TEXTO) {
    const texto = ler(arquivo);
    assert.doesNotMatch(texto, /ader[êe]ncia/i, arquivo);
    assert.doesNotMatch(texto, /\/noticias|\/produtos\/webos/, arquivo);
  }
  assert.doesNotMatch(ler('public/llms.txt'), /\bDexi\b(?! Digital)/);
});

test('nada do que os agentes leem cita Muse, Poppy ou cliente', () => {
  for (const arquivo of ['public/llms.txt', 'app/llms-full.txt/route.ts', 'public/.well-known/poppy.json']) {
    assert.doesNotMatch(ler(arquivo), /\b(Muse|Poppy|Attra)\b/, arquivo);
  }
});
