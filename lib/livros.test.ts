import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';
import { LIVROS, BIG_BANG_DA_IA, caminhoLivro, schemaLivro } from './livros.ts';
import { buildMeta, TITULO_MAX, DESCRICAO_MAX } from './seo/meta.ts';

test('nenhum texto do livro tem travessão', () => {
  assert.ok(!/—/.test(JSON.stringify(LIVROS)));
});

test('slug único e caminho em /livros', () => {
  const slugs = LIVROS.map((l) => l.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  assert.equal(caminhoLivro(BIG_BANG_DA_IA), '/livros/o-big-bang-da-ia');
});

test('capítulos numerados de 1 a 12, com resumo curto', () => {
  const l = BIG_BANG_DA_IA;
  assert.deepEqual(l.capitulos.map((c) => c.numero), Array.from({ length: 12 }, (_, i) => i + 1));
  for (const c of l.capitulos) assert.ok(c.resumo.length <= 140, `${c.numero}: ${c.resumo.length}`);
  assert.ok(l.capitulos.some((c) => c.numero === l.amostra.capitulo));
});

test('a amostra existe, é PDF e cabe num anexo de e-mail', () => {
  const { arquivo, nomeAnexo } = BIG_BANG_DA_IA.amostra;
  assert.ok(existsSync(arquivo), arquivo);
  assert.ok(!arquivo.startsWith('public/'), 'a amostra não pode ficar pública');
  assert.ok(nomeAnexo.endsWith('.pdf'));
  assert.ok(statSync(arquivo).size < 5 * 1024 * 1024);
});

test('imagens da página existem em /public', () => {
  for (const img of [BIG_BANG_DA_IA.capa, BIG_BANG_DA_IA.imagemOg, { url: BIG_BANG_DA_IA.autora.foto }]) {
    assert.ok(existsSync(`public${img.url}`), img.url);
  }
  assert.equal(BIG_BANG_DA_IA.imagemOg.width, 1200);
  assert.equal(BIG_BANG_DA_IA.imagemOg.height, 630);
});

test('todo caso tem fonte com URL https', () => {
  for (const c of BIG_BANG_DA_IA.casos) assert.match(c.fonte.url, /^https:\/\//, c.empresa);
});

test('ISBN-13 da edição impressa tem dígito verificador válido', () => {
  const isbn = BIG_BANG_DA_IA.edicoes.find((e) => e.isbn)!.isbn!;
  assert.match(isbn, /^97[89]\d{10}$/);
  const soma = [...isbn.slice(0, 12)].reduce((s, d, i) => s + Number(d) * (i % 2 ? 3 : 1), 0);
  assert.equal((10 - (soma % 10)) % 10, Number(isbn[12]));
});

test('JSON-LD: Book ligado à página, à autora e à Organization da Dexi', () => {
  const schema = schemaLivro(BIG_BANG_DA_IA);
  const grafo = schema['@graph'] as Record<string, unknown>[];
  const porTipo = (t: string) => grafo.find((n) => n['@type'] === t)!;
  const pagina = porTipo('ItemPage');
  const livro = porTipo('Book');
  const autora = porTipo('Person');

  assert.equal((pagina.mainEntity as { '@id': string })['@id'], livro['@id']);
  assert.equal((livro.author as { '@id': string })['@id'], autora['@id']);
  assert.equal((autora.worksFor as { '@id': string })['@id'], 'https://dexidigital.com.br/#organization');
  assert.equal(livro.url, 'https://dexidigital.com.br/livros/o-big-bang-da-ia');
  assert.equal((livro.hasPart as unknown[]).length, 12);
  // Sem preço nem avaliação inventados.
  assert.ok(!('offers' in livro) && !('aggregateRating' in livro));
  const edicoes = livro.workExample as Record<string, unknown>[];
  assert.deepEqual(
    edicoes.map((e) => e.bookFormat),
    ['https://schema.org/EBook', 'https://schema.org/Paperback'],
  );
});

test('FAQ: respostas completas e sem pergunta repetida', () => {
  const qs = BIG_BANG_DA_IA.faq.map((f) => f.question);
  assert.equal(new Set(qs).size, qs.length);
  for (const f of BIG_BANG_DA_IA.faq) assert.ok(f.answer.length >= 60, f.question);
});

test('metadados da página: título e descrição no limite, og do tipo book com ISBN', () => {
  const m = buildMeta({
    title: 'O Big Bang da IA: livro sobre IA nas empresas',
    description:
      'Livro de Lorrayne Paraiso, CTO da Dexi Digital, sobre IA como infraestrutura: casos de Itaú, TIM e SulAmérica, riscos e governança. Capítulo 4 grátis.',
    path: caminhoLivro(BIG_BANG_DA_IA),
    type: 'book',
    isbn: '9798251520651',
    releaseDate: BIG_BANG_DA_IA.publicadoEm,
    authors: [BIG_BANG_DA_IA.autora.linkedin],
  });
  const titulo = (m.title as { absolute: string }).absolute;
  assert.ok(titulo.length <= TITULO_MAX, titulo);
  assert.ok(titulo.endsWith('| Dexi Digital'), titulo);
  assert.ok(!titulo.endsWith('…'));
  assert.ok((m.description as string).length <= DESCRICAO_MAX);
  assert.ok(!(m.description as string).endsWith('…'), 'descrição foi cortada');
  const og = m.openGraph as Record<string, unknown>;
  assert.equal(og.type, 'book');
  assert.equal(og.isbn, '9798251520651');
  assert.equal(og.releaseDate, '2026-03-30');
});
