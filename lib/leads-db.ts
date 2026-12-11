/**
 * Banco interno dos leads do site (formulário de /contato e o de
 * fykos.com.br/acesso, que usa a mesma rota).
 *
 * Por que existe: a rota gravava só no Supabase e avisava por e-mail. Sem as
 * variáveis do Supabase ou a chave do Resend no servidor, o pedido se perdia
 * e a pessoa via erro. Gravando aqui primeiro, nenhum lead depende de serviço
 * externo. Para ler: `node scripts/leads.mjs`.
 *
 * Mesmo padrão de lib/evento-db.ts: arquivo SQLite em data/ (fora do git).
 * Sem imports com alias: roda no Next e no `node --test`.
 */
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';

const DB_PATH = join(process.cwd(), 'data', 'leads.db');

export interface NovoLead {
  /** 'conversa' = formulário novo de /contato; 'aderencia' = payload antigo (fykos.com.br/acesso). */
  tipo: 'conversa' | 'aderencia';
  origem: string;
  nome: string;
  empresa: string;
  whatsapp: string;
  email: string;
  /** Texto livre: o que a pessoa escreveu e o rastreio de origem. */
  resumo: string;
  segmento: string;
  cta: string;
  pagina: string;
}

export interface LeadGravado extends NovoLead {
  id: number;
  /** ISO 8601, em UTC. */
  criadoEm: string;
  emailEnviado: boolean;
}

function getDb(caminho: string): DatabaseSync {
  mkdirSync(dirname(caminho), { recursive: true });
  const db = new DatabaseSync(caminho);
  db.exec(`
    CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tipo TEXT NOT NULL,
      origem TEXT NOT NULL,
      nome TEXT NOT NULL,
      empresa TEXT NOT NULL,
      whatsapp TEXT NOT NULL DEFAULT '',
      email TEXT NOT NULL DEFAULT '',
      resumo TEXT NOT NULL DEFAULT '',
      segmento TEXT NOT NULL DEFAULT '',
      cta TEXT NOT NULL DEFAULT '',
      pagina TEXT NOT NULL DEFAULT '',
      criado_em TEXT NOT NULL,
      email_enviado INTEGER NOT NULL DEFAULT 0
    );
    CREATE INDEX IF NOT EXISTS idx_leads_criado_em ON leads(criado_em DESC);
  `);
  return db;
}

/** Grava o lead e devolve o id da linha. */
export function salvarLead(lead: NovoLead, caminho: string = DB_PATH): number {
  const db = getDb(caminho);
  try {
    const r = db
      .prepare(
        'INSERT INTO leads (tipo, origem, nome, empresa, whatsapp, email, resumo, segmento, cta, pagina, criado_em) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      )
      .run(
        lead.tipo,
        lead.origem,
        lead.nome,
        lead.empresa,
        lead.whatsapp,
        lead.email,
        lead.resumo,
        lead.segmento,
        lead.cta,
        lead.pagina,
        new Date().toISOString(),
      );
    return Number(r.lastInsertRowid);
  } finally {
    db.close();
  }
}

export function marcarLeadAvisado(id: number, caminho: string = DB_PATH): void {
  const db = getDb(caminho);
  try {
    db.prepare('UPDATE leads SET email_enviado = 1 WHERE id = ?').run(id);
  } finally {
    db.close();
  }
}

interface LinhaLead {
  id: number;
  tipo: string;
  origem: string;
  nome: string;
  empresa: string;
  whatsapp: string;
  email: string;
  resumo: string;
  segmento: string;
  cta: string;
  pagina: string;
  criado_em: string;
  email_enviado: number;
}

/** Leads gravados, do mais novo para o mais antigo. */
export function listarLeads(caminho: string = DB_PATH): LeadGravado[] {
  const db = getDb(caminho);
  try {
    const linhas = db.prepare('SELECT * FROM leads ORDER BY id DESC').all() as unknown as LinhaLead[];
    return linhas.map((l) => ({
      id: l.id,
      tipo: l.tipo === 'aderencia' ? 'aderencia' : 'conversa',
      origem: l.origem,
      nome: l.nome,
      empresa: l.empresa,
      whatsapp: l.whatsapp,
      email: l.email,
      resumo: l.resumo,
      segmento: l.segmento,
      cta: l.cta,
      pagina: l.pagina,
      criadoEm: l.criado_em,
      emailEnviado: l.email_enviado === 1,
    }));
  } finally {
    db.close();
  }
}
