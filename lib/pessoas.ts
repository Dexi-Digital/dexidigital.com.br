/**
 * Dados de quem conduz a conversa, num lugar só: nome, cargo, foto e LinkedIn
 * aparecem na home, em /sobre, /contato e /automotivo e precisam ser iguais.
 *
 * Sem imports com alias: roda no Next e no `node --test`.
 */
export const LORRAYNE = {
  nome: 'Lorrayne Paraiso',
  cargo: 'Co-fundadora e CTO da Dexi Digital',
  /** Foto já publicada em /ai-festival (1200 px de largura). */
  foto: '/images/team/lorrayne-perfil-marketing.jpg',
  fotoAlt: 'Lorrayne Paraiso, CTO da Dexi Digital',
  /** O site tinha dois endereços; vale o de /sobre até a Lorrayne dizer o contrário. */
  linkedin: 'https://linkedin.com/in/lorrayneparaiso',
} as const;
