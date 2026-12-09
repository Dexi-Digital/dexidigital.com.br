import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validarFeedbackEvento, telefoneParaWhatsApp, montarEmailFeedback, FEEDBACK_MAX } from './feedback-evento.ts';

const BASE = { nome: 'Ana Souza', empresa: 'Grupo Exemplo', telefone: '(34) 99999-0000', feedback: 'Gostei muito.' };

function valido(corpo: unknown) {
  const r = validarFeedbackEvento(corpo);
  if (!r.ok) throw new Error(`esperava válido, veio: ${r.erro}`);
  return r.feedback;
}

test('aceita os quatro campos e apara espaços', () => {
  const f = valido({ ...BASE, nome: '  Ana   Souza ', pagina: 'https://dexidigital.com.br/ai-festival' });
  assert.equal(f.nome, 'Ana Souza');
  assert.equal(f.empresa, 'Grupo Exemplo');
  assert.equal(f.telefone, '(34) 99999-0000');
  assert.equal(f.feedback, 'Gostei muito.');
  assert.equal(f.pagina, 'https://dexidigital.com.br/ai-festival');
});

test('feedback é opcional', () => {
  assert.equal(valido({ ...BASE, feedback: '' }).feedback, '');
  assert.equal(valido({ nome: BASE.nome, empresa: BASE.empresa, telefone: BASE.telefone }).feedback, '');
});

test('recusa corpo que não é objeto', () => {
  for (const corpo of [null, undefined, 'texto', 42, [BASE]]) {
    assert.equal(validarFeedbackEvento(corpo).ok, false);
  }
});

test('recusa quando falta nome, empresa ou telefone', () => {
  for (const campo of ['nome', 'empresa', 'telefone'] as const) {
    assert.equal(validarFeedbackEvento({ ...BASE, [campo]: '   ' }).ok, false, campo);
    assert.equal(validarFeedbackEvento({ ...BASE, [campo]: 123 }).ok, false, campo);
  }
});

test('telefone precisa de DDD; aceita máscara e código do país', () => {
  for (const telefone of ['(34) 99999-0000', '34 3210-0000', '34999990000', '+55 34 99999-0000', '5534999990000']) {
    assert.equal(validarFeedbackEvento({ ...BASE, telefone }).ok, true, telefone);
  }
  for (const telefone of ['99999-0000', '123', 'meu telefone', '34 9999a-0000', '34+999990000']) {
    assert.equal(validarFeedbackEvento({ ...BASE, telefone }).ok, false, telefone);
  }
});

test('campo-isca preenchido é tratado como robô', () => {
  assert.equal(validarFeedbackEvento({ ...BASE, site: 'http://spam.example' }).ok, false);
  assert.equal(validarFeedbackEvento({ ...BASE, site: '' }).ok, true);
});

test('corta feedback longo e tira quebra de linha de nome e empresa', () => {
  const f = valido({ ...BASE, nome: 'Ana\nSouza', empresa: 'Grupo\r\nExemplo', feedback: 'a'.repeat(FEEDBACK_MAX + 500) });
  assert.equal(f.nome, 'Ana Souza');
  assert.equal(f.empresa, 'Grupo Exemplo');
  assert.equal(f.feedback.length, FEEDBACK_MAX);
});

test('link do WhatsApp ganha o 55 quando o telefone vem só com DDD', () => {
  assert.equal(telefoneParaWhatsApp('(34) 99999-0000'), '5534999990000');
  assert.equal(telefoneParaWhatsApp('34 3210-0000'), '553432100000');
  assert.equal(telefoneParaWhatsApp('+55 34 99999-0000'), '5534999990000');
});

test('e-mail escapa HTML e mantém as quebras de linha do feedback', () => {
  const f = valido({ ...BASE, nome: 'Ana <b>Souza</b>', feedback: 'Linha 1\n<script>alert(1)</script>' });
  const { subject, html } = montarEmailFeedback(f, '09/12/2026, 18:00');
  assert.equal(subject, 'AI Festival: Ana <b>Souza</b> (Grupo Exemplo)');
  assert.ok(html.includes('Ana &lt;b&gt;Souza&lt;/b&gt;'));
  assert.ok(html.includes('Linha 1<br>&lt;script&gt;alert(1)&lt;/script&gt;'));
  assert.ok(!html.includes('<script>'));
  assert.ok(html.includes('https://api.whatsapp.com/send?phone=5534999990000'));
});

test('sem feedback, o e-mail diz que a pessoa não escreveu', () => {
  const { html } = montarEmailFeedback(valido({ ...BASE, feedback: '' }), '09/12/2026, 18:00');
  assert.ok(html.includes('Não escreveu'));
});

test('texto do e-mail não tem travessão', () => {
  const { subject, html } = montarEmailFeedback(valido(BASE), '09/12/2026, 18:00');
  assert.ok(!`${subject}${html}`.includes('—'));
});
