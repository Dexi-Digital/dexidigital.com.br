/**
 * Banco interno das respostas de páginas de evento (hoje, só /ai-festival).
 *
 * Por que existe: o formulário não pede e-mail, então a resposta não cabe na
 * tabela `leads` do Supabase, e o aviso por e-mail depende de RESEND_API_KEY
 * estar no servidor. Gravando aqui, nenhuma resposta se perde quando o e-mail
 * falha. Para ler: `node scripts/respostas-evento.mjs`.
 *
 * Mesmo padrão de lib/news-db.ts: arquivo SQLite em data/ (fora do git).
 * Sem imports com alias: roda no Next e no `node --test`.
 */
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import type { FeedbackEvento } from './feedback-evento.ts';

const DB_PATH = join(process.cwd(), 'data', 'eventos.db');

export interface RespostaEvento {
  id: number;
  evento: string;
  nome: string;
  empresa: string;
  telefone: string;
  feedback: string;
  pagina: string;
  /** ISO 8601, em UTC. */
  criadoEm: string;
  emailEnviado: boolean;
}

function getDb(caminho: string): DatabaseSync {
  mkdirSync(dirname(caminho), { recursive: true });
  const db = new DatabaseSync(caminho);
  db.exec(`
    CREATE TABLE IF NOT EXISTS respostas_evento (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      evento TEXT NOT NULL,
      nome TEXT NOT NULL,
      empresa TEXT NOT NULL,
      telefone TEXT NOT NULL,
      feedback TEXT NOT NULL DEFAULT '',
      pagina TEXT NOT NULL DEFAULT '',
      criado_em TEXT NOT NULL,
      email_enviado INTEGER NOT NULL DEFAULT 0
    );
    CREATE INDEX IF NOT EXISTS idx_respostas_evento ON respostas_evento(evento, criado_em DESC);
  `);
  return db;
}

/** Grava a resposta e devolve o id da linha. */
export function salvarRespostaEvento(evento: string, f: FeedbackEvento, caminho: string = DB_PATH): number {
  const db = getDb(caminho);
  try {
    const r = db
      .prepare(
        'INSERT INTO respostas_evento (evento, nome, empresa, telefone, feedback, pagina, criado_em) VALUES (?, ?, ?, ?, ?, ?, ?)',
      )
      .run(evento, f.nome, f.empresa, f.telefone, f.feedback, f.pagina, new Date().toISOString());
    return Number(r.lastInsertRowid);
  } finally {
    db.close();
  }
}

export function marcarEmailEnviado(id: number, caminho: string = DB_PATH): void {
  const db = getDb(caminho);
  try {
    db.prepare('UPDATE respostas_evento SET email_enviado = 1 WHERE id = ?').run(id);
  } finally {
    db.close();
  }
}

interface LinhaResposta {
  id: number;
  evento: string;
  nome: string;
  empresa: string;
  telefone: string;
  feedback: string;
  pagina: string;
  criado_em: string;
  email_enviado: number;
}

/** Respostas de um evento, da mais nova para a mais antiga. */
export function listarRespostasEvento(evento: string, caminho: string = DB_PATH): RespostaEvento[] {
  const db = getDb(caminho);
  try {
    const linhas = db
      .prepare('SELECT * FROM respostas_evento WHERE evento = ? ORDER BY id DESC')
      .all(evento) as unknown as LinhaResposta[];
    return linhas.map((l) => ({
      id: l.id,
      evento: l.evento,
      nome: l.nome,
      empresa: l.empresa,
      telefone: l.telefone,
      feedback: l.feedback,
      pagina: l.pagina,
      criadoEm: l.criado_em,
      emailEnviado: l.email_enviado === 1,
    }));
  } finally {
    db.close();
  }
}
