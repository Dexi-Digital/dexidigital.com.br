// Páginas de tema (app/[pillarSlug]): título, meta, noindex e segmento do CTA
// definidos no reposicionamento de dez/2026.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PILLARS, getPillarBySlug, segmentoDoPilar, temaForaDoIndice } from './pillars.ts';
import { segmentoDoCaminho } from './cta.ts';
import { montarTitulo, DESCRICAO_MAX, SUFIXO_TITULO } from './seo/meta.ts';

const COM_META = PILLARS.filter((p) => p.metaTitle);

test('as 18 páginas de tema têm título e meta próprios', () => {
  assert.equal(COM_META.length, 18);
  for (const p of COM_META) assert.ok(p.metaDescription, p.slug);
});

test('título fecha com a marca em até 60 caracteres; meta fica entre 110 e 155, sem travessão', () => {
  for (const p of COM_META) {
    const titulo = montarTitulo(p.metaTitle!);
    assert.ok(titulo.endsWith(SUFIXO_TITULO), `${p.slug}: ${titulo}`);
    const meta = p.metaDescription!;
    assert.ok(meta.length >= 110 && meta.length <= DESCRICAO_MAX, `${p.slug}: meta com ${meta.length} caracteres`);
    assert.doesNotMatch(`${titulo} ${meta}`, /—| – /, p.slug);
    assert.doesNotMatch(`${titulo} ${meta} ${p.title} ${p.description}`, /ader[êe]ncia|\bDexi\b(?! Digital)/, p.slug);
  }
});

test('as 4 páginas finas ficam fora do índice até o tema ter 3 artigos', () => {
  const finas = PILLARS.filter((p) => p.noindex).map((p) => p.slug).sort();
  assert.deepEqual(finas, ['atribuicao-de-lead', 'carteira-incorporadora', 'ciclo-longo-imobiliario', 'indice-vgv']);
  const fina = getPillarBySlug('indice-vgv')!;
  assert.equal(temaForaDoIndice(fina, 1), true);
  assert.equal(temaForaDoIndice(fina, 2), true);
  assert.equal(temaForaDoIndice(fina, 3), false);
});

test('tema sem artigo fica fora do índice; tema comum com artigo entra', () => {
  const comum = getPillarBySlug('tempo-de-resposta-lead')!;
  assert.equal(temaForaDoIndice(comum, 0), true);
  assert.equal(temaForaDoIndice(comum, 1), false);
});

test('segmento do CTA sai da vertical e bate com o mapa de lib/cta.ts', () => {
  assert.equal(segmentoDoPilar(getPillarBySlug('base-morta-de-leads')!), 'automotivo');
  assert.equal(segmentoDoPilar(getPillarBySlug('ocupacao-de-agenda')!), 'clinicas');
  assert.equal(segmentoDoPilar(getPillarBySlug('atribuicao-de-lead')!), 'construtoras');
  for (const p of COM_META) assert.equal(segmentoDoPilar(p), segmentoDoCaminho(`/${p.slug}`), p.slug);
});
