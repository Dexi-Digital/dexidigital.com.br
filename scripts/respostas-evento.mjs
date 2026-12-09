// Lista as respostas de uma página de evento gravadas em data/eventos.db.
//
//   node scripts/respostas-evento.mjs              respostas do AI Festival
//   node scripts/respostas-evento.mjs --json       as mesmas, em JSON
//   node scripts/respostas-evento.mjs outro-evento
//
// Rode na pasta do site (na VPS: /root/dexidigital.com.br), porque o banco é
// procurado em ./data.
import { listarRespostasEvento } from '../lib/evento-db.ts';

const args = process.argv.slice(2);
const emJson = args.includes('--json');
const evento = args.find((a) => !a.startsWith('--')) ?? 'ai-festival';

const respostas = listarRespostasEvento(evento);

if (emJson) {
  console.log(JSON.stringify(respostas, null, 2));
} else if (respostas.length === 0) {
  console.log(`Nenhuma resposta de "${evento}" até agora.`);
} else {
  const semEmail = respostas.filter((r) => !r.emailEnviado).length;
  console.log(`${respostas.length} resposta(s) de "${evento}". Sem aviso por e-mail: ${semEmail}.\n`);
  for (const r of respostas) {
    const quando = new Date(r.criadoEm).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' });
    console.log(`#${r.id} | ${quando} | e-mail ${r.emailEnviado ? 'enviado' : 'NÃO enviado'}`);
    console.log(`  Nome:     ${r.nome}`);
    console.log(`  Empresa:  ${r.empresa}`);
    console.log(`  Telefone: ${r.telefone}`);
    console.log(`  Feedback: ${r.feedback ? r.feedback.replace(/\r?\n/g, '\n            ') : '(não escreveu)'}`);
    console.log('');
  }
}
