/**
 * Corpo do post do blog: do markdown guardado no banco até os blocos que a
 * página renderiza (app/blog/[slug]/page.tsx).
 *
 * Por que existe (dez/2026): o renderizador morava dentro da página e só
 * tratava negrito, link e código em parágrafo e item de lista. Célula de
 * tabela e subtítulo iam para o HTML como texto cru, e 34 dos 67 posts
 * mostravam `**texto**` literal nas tabelas. Aqui todo texto passa pelo mesmo
 * `interpretarInline`, e nenhum `**` sobra no resultado.
 *
 * Também saem daqui, na renderização e sem reescrever o banco:
 * - o parágrafo final de convite antigo ("conversa de aderência", link
 *   /contato?cta=blog), que o bloco de CTA da página substitui;
 * - o segmento do CTA do post (automotivo, clínicas, construtoras).
 *
 * Sem imports com alias: roda no Next e no `node --test`.
 */
import { hrefCta, segmentoDoCaminho, type SegmentoCta } from './cta.ts';

// ---------------------------------------------------------------------------
// Texto dentro de um bloco
// ---------------------------------------------------------------------------

export type Inline =
  | { tipo: 'texto'; texto: string }
  | { tipo: 'negrito'; filhos: Inline[] }
  | { tipo: 'link'; href: string; filhos: Inline[] }
  | { tipo: 'codigo'; texto: string };

// Ordem das alternativas: código, link, negrito. Negrito e link aceitam um
// dentro do outro (`**[texto](url)**` e `[**texto**](url)`).
const MARCA_INLINE = /`([^`]+)`|\[([^\]]+)\]\(([^)]+)\)|\*\*(.+?)\*\*/g;

// "Dexi" sozinho, fora de endereço (github.com/Dexi-Digital) e de e-mail. Depois
// de barra também conta ("Fykos/Dexi", numa tabela de post): endereço com
// "Dexi" tem hífen ou ponto em seguida e cai no lookahead.
const DEXI_SEM_DIGITAL = /(?<![\w@.-])Dexi\b(?![\w.-])(?!\s+Digital)/g;

/**
 * O nome da empresa é sempre "Dexi Digital". Os posts antigos guardam "Dexi"
 * sozinho no banco; o texto não é reescrito lá, o nome é completado na hora
 * de mostrar (corpo, título e resumo).
 */
export function comNomeCompleto(valor: string): string {
  return valor.replace(DEXI_SEM_DIGITAL, 'Dexi Digital');
}

/** Texto solto: marcador `**` sem par (negrito que o modelo abriu e não fechou) sai. */
function texto(bruto: string): Inline[] {
  const limpo = comNomeCompleto(bruto.replace(/\*{2,}/g, ''));
  return limpo ? [{ tipo: 'texto', texto: limpo }] : [];
}

export function interpretarInline(bruto: string): Inline[] {
  const saida: Inline[] = [];
  let ultimo = 0;
  for (const achado of bruto.matchAll(MARCA_INLINE)) {
    const inicio = achado.index ?? 0;
    saida.push(...texto(bruto.slice(ultimo, inicio)));
    const [, codigo, rotuloLink, href, negrito] = achado;
    if (codigo !== undefined) {
      saida.push({ tipo: 'codigo', texto: codigo });
    } else if (href !== undefined) {
      saida.push({ tipo: 'link', href: href.trim(), filhos: interpretarInline(rotuloLink) });
    } else {
      const filhos = interpretarInline(negrito.trim());
      if (filhos.length > 0) saida.push({ tipo: 'negrito', filhos });
    }
    ultimo = inicio + achado[0].length;
  }
  saida.push(...texto(bruto.slice(ultimo)));
  return saida;
}

/** O texto que o leitor vê, sem marcação. */
export function textoPlano(filhos: Inline[]): string {
  return filhos.map((f) => ('filhos' in f ? textoPlano(f.filhos) : f.texto)).join('');
}

// ---------------------------------------------------------------------------
// Blocos
// ---------------------------------------------------------------------------

export type Bloco =
  | { tipo: 'titulo'; nivel: 2 | 3 | 4; filhos: Inline[] }
  | { tipo: 'paragrafo'; filhos: Inline[] }
  | { tipo: 'lista'; itens: Inline[][] }
  | { tipo: 'tarefa'; marcada: boolean; filhos: Inline[] }
  | { tipo: 'tabela'; cabecalho: Inline[][]; linhas: Inline[][][] }
  | { tipo: 'regua' };

const TITULO = /^(#{1,6})\s+(.+?)\s*#*$/;
const TAREFA = /^[-*+]\s+\[( |x|X)\]\s+(.*)$/;
// Marcador de lista: "-", "*" ou "+" seguido de espaço, ou "1." / "1)".
const ITEM = /^(?:[-*+]|\d+[.)])\s+(.*)$/;
const REGUA = /^(?:-{3,}|\*{3,}|_{3,})$/;
const SEPARADOR_DE_TABELA = /^:?-+:?$/;

export function interpretarMarkdown(conteudo: string): Bloco[] {
  const blocos: Bloco[] = [];
  let lista: Inline[][] = [];
  let tabela: string[][] = [];

  const fecharLista = () => {
    if (lista.length > 0) blocos.push({ tipo: 'lista', itens: lista });
    lista = [];
  };
  const fecharTabela = () => {
    if (tabela.length > 0) {
      const [cabecalho, ...linhas] = tabela.map((linha) => linha.map(interpretarInline));
      blocos.push({ tipo: 'tabela', cabecalho, linhas });
    }
    tabela = [];
  };
  const fechar = () => {
    fecharLista();
    fecharTabela();
  };

  for (const linhaBruta of conteudo.split('\n')) {
    const linha = linhaBruta.trim();

    if (!linha) {
      fechar();
      continue;
    }

    if (linha.length > 1 && linha.startsWith('|') && linha.endsWith('|')) {
      fecharLista();
      const celulas = linha.slice(1, -1).split('|').map((c) => c.trim());
      // A linha de separação (|---|---|) só marca o cabeçalho: não é dado.
      if (!celulas.every((c) => SEPARADOR_DE_TABELA.test(c))) tabela.push(celulas);
      continue;
    }
    fecharTabela();

    if (REGUA.test(linha)) {
      fecharLista();
      blocos.push({ tipo: 'regua' });
      continue;
    }

    const titulo = linha.match(TITULO);
    if (titulo) {
      fecharLista();
      // O H1 da página é o título do post: "#" e "##" no corpo viram H2.
      const nivel = Math.min(Math.max(titulo[1].length, 2), 4) as 2 | 3 | 4;
      blocos.push({ tipo: 'titulo', nivel, filhos: interpretarInline(titulo[2]) });
      continue;
    }

    const tarefa = linha.match(TAREFA);
    if (tarefa) {
      fecharLista();
      blocos.push({ tipo: 'tarefa', marcada: tarefa[1] !== ' ', filhos: interpretarInline(tarefa[2]) });
      continue;
    }

    const item = linha.match(ITEM);
    if (item) {
      lista.push(interpretarInline(item[1]));
      continue;
    }

    fecharLista();
    blocos.push({ tipo: 'paragrafo', filhos: interpretarInline(linha) });
  }

  fechar();
  return blocos;
}

// ---------------------------------------------------------------------------
// Convite antigo no fim do post
// ---------------------------------------------------------------------------

// Link que o gerador punha no convite final até dez/2026.
const LINK_CONTATO_ANTIGO = /^(?:https?:\/\/(?:www\.)?dexidigital\.com\.br)?\/contato\/?\?cta=blog$/i;
const LINK_CONTATO_ANTIGO_NO_TEXTO = /\]\(\s*(?:https?:\/\/(?:www\.)?dexidigital\.com\.br)?\/contato\/?\?cta=blog\s*\)/i;
// Verbo de convite seguido de "aderência", ou o nome do convite antigo. "Aderência"
// sozinha (ex.: "aderência ao protocolo") é vocabulário do post e fica.
const CONVITE_DE_ADERENCIA =
  /(?:agend[ea]|solicit[ea]|convid\w+|converse|fale|fa[çc]a|entre em contato|acesse)\b[^\n]*ader[êe]ncia|conversa\s+(?:\S+\s+)?de\s+ader[êe]ncia|(?:avalia[çc][ãa]o|an[áa]lise)\s+de\s+ader[êe]ncia/i;
/** Só olha os últimos blocos: "aderência" no meio do texto é vocabulário do post, não convite. */
const BLOCOS_FINAIS = 4;

function ehParagrafo(linha: string): boolean {
  return !(/^#{1,6}\s/.test(linha) || linha.startsWith('|') || ITEM.test(linha) || REGUA.test(linha));
}

/**
 * Tira o parágrafo de convite que os posts antigos trazem no fim ("Agende uma
 * conversa de aderência com a Dexi Digital...", com link /contato?cta=blog).
 * A página mostra o bloco do CTA único logo depois do texto, então o convite
 * antigo seria um segundo chamado, com o termo que saiu do site. O banco fica
 * como está: a limpeza é só na renderização.
 */
export function semConviteAntigo(conteudo: string): string {
  const linhas = conteudo.split('\n');
  const comTexto = linhas.map((linha, i) => (linha.trim() ? i : -1)).filter((i) => i !== -1);
  const remover = new Set<number>();

  for (const i of comTexto.slice(-BLOCOS_FINAIS)) {
    const linha = linhas[i].trim();
    if (!ehParagrafo(linha)) continue;
    if (LINK_CONTATO_ANTIGO_NO_TEXTO.test(linha) || CONVITE_DE_ADERENCIA.test(linha)) remover.add(i);
  }
  if (remover.size === 0) return conteudo;

  // Sai a linha do convite e a linha em branco que vinha depois dela.
  const resto = linhas.filter((linha, i) => !remover.has(i) && !(remover.has(i - 1) && !linha.trim()));
  // Régua que só separava o convite do texto não fica pendurada no fim.
  while (resto.length > 0 && (!resto[resto.length - 1].trim() || REGUA.test(resto[resto.length - 1].trim()))) {
    resto.pop();
  }
  return resto.join('\n');
}

/**
 * Destino de um link do corpo do post. O link de contato antigo que sobrar no
 * meio do texto passa a levar os parâmetros do CTA único; os outros não mudam.
 */
export function hrefDoPost(href: string, seg: SegmentoCta): string {
  return LINK_CONTATO_ANTIGO.test(href.trim()) ? hrefCta('blog-fim-post', seg) : href;
}

// ---------------------------------------------------------------------------
// Segmento do CTA
// ---------------------------------------------------------------------------

function semAcento(valor: string): string {
  return valor.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

function segmentoDoRotulo(rotulo: string | null | undefined): SegmentoCta {
  const r = semAcento(rotulo ?? '');
  if (/clinic|saude|estetic|pacient/.test(r)) return 'clinicas';
  if (/constru|incorpora|imobili/.test(r)) return 'construtoras';
  if (/automotiv|concession|seminovo|veicul/.test(r)) return 'automotivo';
  return 'geral';
}

/**
 * Segmento do CTA do post. Vem, nesta ordem: do pilar do post (o mesmo mapa
 * das páginas de tema em lib/cta.ts), da vertical e da categoria. Post sem
 * nenhuma das três pistas fica com o CTA geral.
 */
export function segmentoDoPost(post: {
  pillarLink?: string | null;
  vertical?: string | null;
  category?: string | null;
}): SegmentoCta {
  const doPilar = post.pillarLink ? segmentoDoCaminho(post.pillarLink) : 'geral';
  if (doPilar !== 'geral') return doPilar;
  const daVertical = segmentoDoRotulo(post.vertical);
  if (daVertical !== 'geral') return daVertical;
  return segmentoDoRotulo(post.category);
}
