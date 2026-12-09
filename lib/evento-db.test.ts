import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { salvarRespostaEvento, marcarEmailEnviado, listarRespostasEvento } from './evento-db.ts';

const RESPOSTA = {
  nome: 'Ana Souza',
  empresa: 'Grupo Exemplo',
  telefone: '(34) 99999-0000',
  feedback: 'Gostei muito.\nQuero saber da consultoria.',
  pagina: 'https://dexidigital.com.br/ai-festival',
};

function comBanco(fn: (caminho: string) => void) {
  const pasta = mkdtempSync(join(tmpdir(), 'evento-db-'));
  try {
    // Subpasta que ainda não existe: o módulo precisa criar.
    fn(join(pasta, 'data', 'eventos.db'));
  } finally {
    rmSync(pasta, { recursive: true, force: true });
  }
}

test('grava a resposta e devolve do jeito que entrou', () => {
  comBanco((caminho) => {
    const id = salvarRespostaEvento('ai-festival', RESPOSTA, caminho);
    const [r] = listarRespostasEvento('ai-festival', caminho);
    assert.equal(r.id, id);
    assert.equal(r.nome, RESPOSTA.nome);
    assert.equal(r.empresa, RESPOSTA.empresa);
    assert.equal(r.telefone, RESPOSTA.telefone);
    assert.equal(r.feedback, RESPOSTA.feedback);
    assert.equal(r.pagina, RESPOSTA.pagina);
    assert.equal(r.emailEnviado, false);
    assert.ok(!Number.isNaN(new Date(r.criadoEm).getTime()));
  });
});

test('lista da mais nova para a mais antiga e só do evento pedido', () => {
  comBanco((caminho) => {
    salvarRespostaEvento('ai-festival', { ...RESPOSTA, nome: 'Primeira' }, caminho);
    salvarRespostaEvento('outro-evento', { ...RESPOSTA, nome: 'De outro evento' }, caminho);
    salvarRespostaEvento('ai-festival', { ...RESPOSTA, nome: 'Segunda' }, caminho);
    assert.deepEqual(
      listarRespostasEvento('ai-festival', caminho).map((r) => r.nome),
      ['Segunda', 'Primeira'],
    );
  });
});

test('marca só a resposta cujo e-mail saiu', () => {
  comBanco((caminho) => {
    const a = salvarRespostaEvento('ai-festival', RESPOSTA, caminho);
    const b = salvarRespostaEvento('ai-festival', RESPOSTA, caminho);
    marcarEmailEnviado(b, caminho);
    const porId = new Map(listarRespostasEvento('ai-festival', caminho).map((r) => [r.id, r.emailEnviado]));
    assert.equal(porId.get(a), false);
    assert.equal(porId.get(b), true);
  });
});

test('texto com aspas e ponto e vírgula entra como texto', () => {
  comBanco((caminho) => {
    const nome = `Ana'); DROP TABLE respostas_evento;--`;
    salvarRespostaEvento('ai-festival', { ...RESPOSTA, nome }, caminho);
    assert.equal(listarRespostasEvento('ai-festival', caminho)[0].nome, nome);
  });
});
