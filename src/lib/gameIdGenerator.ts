// Listas de palavras engraçadas e pronunciáveis em português
const adjectives = [
  'valente', 'corajoso', 'feliz', 'alegre', 'esperto', 'astuto',
  'veloz', 'lento', 'gordo', 'magro', 'alto', 'baixo',
  'brilhante', 'escuro', 'doce', 'amargo', 'quente', 'frio',
  'macio', 'duro', 'grande', 'pequeno', 'forte', 'fraco',
  'bonito', 'feio', 'novo', 'velho', 'limpo', 'sujo',
  'calmo', 'agitado', 'sábio', 'bobo', 'engraçado', 'sério',
  'saltitante', 'preguiçoso', 'energético', 'sonolento'
];

const nouns = [
  'tartaruga', 'elefante', 'girafa', 'macaco', 'leão', 'tigre',
  'panda', 'coala', 'pinguim', 'flamingo', 'papagaio', 'tucano',
  'jacaré', 'hipopótamo', 'rinoceronte', 'zebra', 'canguru', 'ornitorrinco',
  'golfinho', 'baleia', 'tubarão', 'polvo', 'caranguejo', 'estrela',
  'urso', 'lobo', 'raposa', 'coelho', 'esquilo', 'castor',
  'dragão', 'unicórnio', 'fênix', 'gato', 'cachorro', 'hamster',
  'peixe', 'sapo', 'cobra', 'lagarto'
];

const colors = [
  'vermelho', 'azul', 'verde', 'amarelo', 'laranja', 'roxo',
  'rosa', 'marrom', 'preto', 'branco', 'cinza', 'dourado',
  'prateado', 'turquesa', 'lilás', 'coral', 'salmão', 'bege',
  'vinho', 'jade', 'âmbar', 'índigo'
];

/**
 * Gera um ID único e pronunciável em português
 * Formato: [adjetivo]-[substantivo]-[cor]
 * Exemplo: "tartaruga-valente-amarela"
 */
export function generateGameId(): string {
  const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  const color = colors[Math.floor(Math.random() * colors.length)];

  return `${noun}-${adjective}-${color}`;
}

/**
 * Gera um token aleatório para o host
 */
export function generateHostToken(): string {
  return Math.random().toString(36).substring(2, 15) +
         Math.random().toString(36).substring(2, 15);
}
