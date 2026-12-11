// Lista os leads gravados em data/leads.db (formulário de /contato e o de
// fykos.com.br/acesso).
//
//   node scripts/leads.mjs           todos, do mais novo para o mais antigo
//   node scripts/leads.mjs --json    os mesmos, em JSON
//   node scripts/leads.mjs --pendentes   só os que não tiveram aviso por e-mail
//
// Rode na pasta do site (na VPS: /root/dexidigital.com.br), porque o banco é
// procurado em ./data.
import { listarLeads } from '../lib/leads-db.ts';

const args = process.argv.slice(2);
const emJson = args.includes('--json');
const soPendentes = args.includes('--pendentes');

const leads = listarLeads().filter((l) => !soPendentes || !l.emailEnviado);

if (emJson) {
  console.log(JSON.stringify(leads, null, 2));
} else if (leads.length === 0) {
  console.log(soPendentes ? 'Nenhum lead sem aviso por e-mail.' : 'Nenhum lead gravado até agora.');
} else {
  const semEmail = leads.filter((l) => !l.emailEnviado).length;
  console.log(`${leads.length} lead(s). Sem aviso por e-mail: ${semEmail}.\n`);
  for (const l of leads) {
    const quando = new Date(l.criadoEm).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' });
    console.log(`#${l.id} | ${quando} | ${l.origem} | e-mail ${l.emailEnviado ? 'enviado' : 'NÃO enviado'}`);
    console.log(`  Nome:     ${l.nome}`);
    console.log(`  Empresa:  ${l.empresa}`);
    console.log(`  WhatsApp: ${l.whatsapp || '(não informou)'}`);
    if (l.email) console.log(`  E-mail:   ${l.email}`);
    console.log(`  ${l.resumo.replace(/\r?\n/g, '\n  ')}`);
    console.log('');
  }
}
