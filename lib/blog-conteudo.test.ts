// Renderização do corpo do post (lib/blog-conteudo.ts). O defeito que originou
// o módulo: `**texto**` aparecia literal em 34 dos 67 posts, sempre em célula
// de tabela, porque só parágrafo e item de lista passavam pelo negrito.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  comNomeCompleto,
  hrefDoPost,
  interpretarInline,
  interpretarMarkdown,
  segmentoDoPost,
  semConviteAntigo,
  textoPlano,
  type Bloco,
  type Inline,
} from './blog-conteudo.ts';

/** HTML mínimo dos blocos, só para conferir o que chega ao leitor. */
function htmlInline(filhos: Inline[]): string {
  return filhos
    .map((f) => {
      if (f.tipo === 'texto') return f.texto;
      if (f.tipo === 'codigo') return `<code>${f.texto}</code>`;
      if (f.tipo === 'negrito') return `<strong>${htmlInline(f.filhos)}</strong>`;
      return `<a href="${f.href}">${htmlInline(f.filhos)}</a>`;
    })
    .join('');
}

function html(blocos: Bloco[]): string {
  return blocos
    .map((b) => {
      switch (b.tipo) {
        case 'titulo':
          return `<h${b.nivel}>${htmlInline(b.filhos)}</h${b.nivel}>`;
        case 'paragrafo':
          return `<p>${htmlInline(b.filhos)}</p>`;
        case 'lista':
          return `<ul>${b.itens.map((i) => `<li>${htmlInline(i)}</li>`).join('')}</ul>`;
        case 'tarefa':
          return `<div>${htmlInline(b.filhos)}</div>`;
        case 'tabela':
          return `<table><tr>${b.cabecalho.map((c) => `<th>${htmlInline(c)}</th>`).join('')}</tr>${b.linhas
            .map((l) => `<tr>${l.map((c) => `<td>${htmlInline(c)}</td>`).join('')}</tr>`)
            .join('')}</table>`;
        default:
          return '<hr>';
      }
    })
    .join('\n');
}

const POST = `**Resposta rápida:** O lead sem responsável custa duas vezes: no CPL e na margem.

## Quanto custa um lead sem responsável?

| Indicador Operacional | Exemplo de Cenário Operacional |
| :--- | :--- |
| Volume mensal de leads | 1.500 leads |
| **Prejuízo direto no orçamento de marketing (CPL)** | **R$ 30.000,00** |
| Conectado aos dados da operação via [IA sobre CRM](/ia-sobre-crm) | 7 vendas |
| **Prejuízo total consolidado (Marketing + Margem)** | **R$ 102.800,00 / mês** |

### **Onde a receita se perde**

* **Padrão de retorno da carteira:** mapear quem volta.
* Exposição acidental de informações privadas.
- Item com hífen e **negrito (com parênteses)**.
1. Primeiro passo com [link](/tempo-de-resposta-lead).

Texto com **negrito aberto e sem fechar.

Equipe Dexi Digital`;

test('negrito em célula de tabela vira <strong>, com parênteses e pontuação', () => {
  const saida = html(interpretarMarkdown(POST));
  assert.match(saida, /<td><strong>Prejuízo direto no orçamento de marketing \(CPL\)<\/strong><\/td>/);
  assert.match(saida, /<td><strong>R\$ 30\.000,00<\/strong><\/td>/);
  assert.match(saida, /<td><strong>R\$ 102\.800,00 \/ mês<\/strong><\/td>/);
});

test('nenhum ** literal sobra no HTML, nem de negrito sem par', () => {
  const saida = html(interpretarMarkdown(POST));
  assert.equal(saida.includes('**'), false, saida);
  assert.match(saida, /<p>Texto com negrito aberto e sem fechar\.<\/p>/);
});

test('negrito em subtítulo, item de lista e parágrafo', () => {
  const saida = html(interpretarMarkdown(POST));
  assert.match(saida, /<h3><strong>Onde a receita se perde<\/strong><\/h3>/);
  assert.match(saida, /<li><strong>Padrão de retorno da carteira:<\/strong> mapear quem volta\.<\/li>/);
  assert.match(saida, /<li>Item com hífen e <strong>negrito \(com parênteses\)<\/strong>\.<\/li>/);
  assert.match(saida, /<p><strong>Resposta rápida:<\/strong> O lead sem responsável/);
});

test('link em célula de tabela vira link', () => {
  const saida = html(interpretarMarkdown(POST));
  assert.match(saida, /<td>Conectado aos dados da operação via <a href="\/ia-sobre-crm">IA sobre CRM<\/a><\/td>/);
});

test('tabela: a primeira linha de dados não some e a linha de separação não aparece', () => {
  const tabela = interpretarMarkdown(POST).find((b) => b.tipo === 'tabela');
  assert.ok(tabela && tabela.tipo === 'tabela');
  assert.deepEqual(tabela.cabecalho.map(textoPlano), ['Indicador Operacional', 'Exemplo de Cenário Operacional']);
  assert.equal(tabela.linhas.length, 4);
  assert.deepEqual(tabela.linhas[0].map(textoPlano), ['Volume mensal de leads', '1.500 leads']);
});

test('lista com asterisco é lista, não parágrafo com "* " na frente', () => {
  const blocos = interpretarMarkdown(POST);
  const lista = blocos.find((b) => b.tipo === 'lista');
  assert.ok(lista && lista.tipo === 'lista');
  assert.equal(lista.itens.length, 4);
  assert.equal(textoPlano(lista.itens[1]), 'Exposição acidental de informações privadas.');
  const paragrafos = blocos.filter((b) => b.tipo === 'paragrafo').map((b) => (b.tipo === 'paragrafo' ? textoPlano(b.filhos) : ''));
  assert.equal(paragrafos.some((p) => p.startsWith('*')), false);
});

test('"#" no corpo vira H2: o H1 da página é o título do post', () => {
  assert.deepEqual(interpretarMarkdown('# Título solto'), [
    { tipo: 'titulo', nivel: 2, filhos: [{ tipo: 'texto', texto: 'Título solto' }] },
  ]);
});

test('negrito e link aceitam um dentro do outro', () => {
  assert.equal(htmlInline(interpretarInline('**[pilar](/ia-sobre-crm)** e [**outro**](/x)')), '<strong><a href="/ia-sobre-crm">pilar</a></strong> e <a href="/x"><strong>outro</strong></a>');
  assert.equal(htmlInline(interpretarInline('use `**cru**` assim')), 'use <code>**cru**</code> assim');
});

const FIM_ANTIGO = `Texto do post sobre a operação, com maior aderência do paciente ao protocolo.

Mais um parágrafo do corpo.

Outro parágrafo do corpo.

Fechamento do raciocínio do post.

Quer aumentar a previsibilidade de vendas? [Agende uma conversa de aderência com a equipe da Dexi Digital](https://dexidigital.com.br/contato?cta=blog) e descubra como.

Equipe Dexi Digital`;

test('convite antigo do fim do post sai; o corpo e a assinatura ficam', () => {
  const limpo = semConviteAntigo(FIM_ANTIGO);
  assert.equal(limpo.includes('conversa de aderência'), false);
  assert.equal(limpo.includes('contato?cta=blog'), false);
  assert.ok(limpo.includes('maior aderência do paciente ao protocolo'));
  assert.ok(limpo.includes('Fechamento do raciocínio do post.'));
  assert.ok(limpo.trimEnd().endsWith('Equipe Dexi Digital'));
});

test('convite antigo sem link e em dois parágrafos também sai', () => {
  const conteudo = `Corpo.\n\nSe a sua concessionária quer previsibilidade, convido você para uma conversa de aderência.\n\n[Fale com a equipe da Dexi Digital](https://dexidigital.com.br/contato?cta=blog) e veja como.\n\nEquipe Dexi Digital`;
  assert.equal(semConviteAntigo(conteudo), 'Corpo.\n\nEquipe Dexi Digital');
});

test('régua que só separava o convite não fica pendurada', () => {
  const conteudo = `Corpo.\n\n---\n\nSolicite uma [conversa de aderência](https://dexidigital.com.br/contato?cta=blog).`;
  assert.equal(semConviteAntigo(conteudo), 'Corpo.');
});

test('post sem convite antigo volta idêntico', () => {
  const conteudo = 'Corpo com aderência ao processo.\n\nA conversão cresce com a aderência do time.\n\nEquipe Dexi Digital';
  assert.equal(semConviteAntigo(conteudo), conteudo);
});

test('link de contato antigo que sobrar no meio do texto ganha os parâmetros do CTA único', () => {
  assert.equal(hrefDoPost('https://dexidigital.com.br/contato?cta=blog', 'clinicas'), '/contato?cta=blog-fim-post&seg=clinicas');
  assert.equal(hrefDoPost('/contato?cta=blog', 'geral'), '/contato?cta=blog-fim-post&seg=geral');
  assert.equal(hrefDoPost('/ia-sobre-crm', 'automotivo'), '/ia-sobre-crm');
  assert.equal(hrefDoPost('https://www.fenabrave.org.br/anuario.pdf', 'automotivo'), 'https://www.fenabrave.org.br/anuario.pdf');
});

test('segmento do post: pilar, depois vertical, depois categoria; sem pista é geral', () => {
  assert.equal(segmentoDoPost({ pillarLink: '/tempo-de-resposta-lead', vertical: '', category: '' }), 'automotivo');
  assert.equal(segmentoDoPost({ pillarLink: '/ocupacao-de-agenda' }), 'clinicas');
  assert.equal(segmentoDoPost({ pillarLink: '/lead-de-lancamento' }), 'construtoras');
  // Pilar fora do mapa de temas: decide a vertical.
  assert.equal(segmentoDoPost({ pillarLink: '/crm-imobiliario', vertical: 'Construção e incorporação' }), 'construtoras');
  assert.equal(segmentoDoPost({ category: 'Automotivo' }), 'automotivo');
  assert.equal(segmentoDoPost({ category: 'Clínicas de procedimentos' }), 'clinicas');
  assert.equal(segmentoDoPost({ category: 'Construção e incorporação' }), 'construtoras');
  assert.equal(segmentoDoPost({ category: 'Gestão' }), 'geral');
  assert.equal(segmentoDoPost({}), 'geral');
});

test('"Dexi" sozinho vira "Dexi Digital" no texto, sem tocar em endereço nem repetir', () => {
  assert.equal(comNomeCompleto('A Dexi atua nisso.'), 'A Dexi Digital atua nisso.');
  assert.equal(comNomeCompleto('Fale com a Dexi Digital.'), 'Fale com a Dexi Digital.');
  assert.equal(comNomeCompleto('Produto da Dexi, de Uberlândia'), 'Produto da Dexi Digital, de Uberlândia');
  assert.equal(comNomeCompleto('github.com/Dexi-Digital'), 'github.com/Dexi-Digital');
  assert.equal(comNomeCompleto('Plataforma (Fykos/Dexi)'), 'Plataforma (Fykos/Dexi Digital)');
  assert.equal(comNomeCompleto('contato@dexidigital.com.br'), 'contato@dexidigital.com.br');
  const blocos = interpretarMarkdown('A **Dexi** fez isso. Veja [o site da Dexi](https://github.com/Dexi-Digital).');
  const json = JSON.stringify(blocos);
  assert.ok(!/Dexi(?! Digital)(?!-Digital)/.test(json), json);
  assert.ok(json.includes('https://github.com/Dexi-Digital'));
});
