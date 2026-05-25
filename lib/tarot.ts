export interface TarotCard {
  id: number;
  name: string;
  nameEn: string;
  arcana: "major" | "minor";
  suit?: "cups" | "wands" | "swords" | "pentacles";
  number: number | string;
  symbol: string;
  keywords: string[];
  meaningUpright: string;
  meaningReversed: string;
  color: string;
}

export const MAJOR_ARCANA: TarotCard[] = [
  {
    id: 0, name: "O Louco", nameEn: "The Fool", arcana: "major", number: 0,
    symbol: "🌟", color: "from-yellow-400 to-amber-600",
    keywords: ["inocência", "espontaneidade", "novos começos", "aventura"],
    meaningUpright: "Novos começos, aventura, inocência e oportunidades únicas. É hora de dar o salto de fé.",
    meaningReversed: "Imprudência, ingenuidade, comportamento arriscado ou medo de novas experiências.",
  },
  {
    id: 1, name: "O Mago", nameEn: "The Magician", arcana: "major", number: 1,
    symbol: "✨", color: "from-red-500 to-orange-600",
    keywords: ["manifestação", "habilidade", "vontade", "poder"],
    meaningUpright: "Manifestação, habilidade e poder pessoal. Você tem todas as ferramentas necessárias.",
    meaningReversed: "Manipulação, habilidades não utilizadas ou enganação.",
  },
  {
    id: 2, name: "A Sacerdotisa", nameEn: "The High Priestess", arcana: "major", number: 2,
    symbol: "🌙", color: "from-blue-600 to-indigo-800",
    keywords: ["intuição", "mistério", "sabedoria interior", "subconsciente"],
    meaningUpright: "Intuição, mistério e sabedoria interior. Confie em sua voz interior.",
    meaningReversed: "Segredos escondidos, desconexão da intuição ou repressão.",
  },
  {
    id: 3, name: "A Imperatriz", nameEn: "The Empress", arcana: "major", number: 3,
    symbol: "🌺", color: "from-green-500 to-emerald-700",
    keywords: ["fertilidade", "abundância", "natureza", "criatividade"],
    meaningUpright: "Fertilidade, abundância, criatividade e conexão com a natureza.",
    meaningReversed: "Dependência, sufocamento criativo ou desconexão da natureza.",
  },
  {
    id: 4, name: "O Imperador", nameEn: "The Emperor", arcana: "major", number: 4,
    symbol: "👑", color: "from-orange-500 to-red-700",
    keywords: ["autoridade", "estrutura", "controle", "paternidade"],
    meaningUpright: "Autoridade, estrutura, estabilidade e liderança sólida.",
    meaningReversed: "Dominação, rigidez excessiva ou abuso de poder.",
  },
  {
    id: 5, name: "O Hierofante", nameEn: "The Hierophant", arcana: "major", number: 5,
    symbol: "⛪", color: "from-purple-600 to-violet-800",
    keywords: ["tradição", "conformidade", "espiritualidade", "instituições"],
    meaningUpright: "Tradição, crenças espirituais e conformidade com convenções.",
    meaningReversed: "Rebeldia, não conformidade ou questionar dogmas.",
  },
  {
    id: 6, name: "Os Amantes", nameEn: "The Lovers", arcana: "major", number: 6,
    symbol: "❤️", color: "from-pink-500 to-rose-700",
    keywords: ["amor", "harmonia", "escolhas", "alinhamento"],
    meaningUpright: "Amor, harmonia, relacionamentos e escolhas importantes de valores.",
    meaningReversed: "Desequilíbrio, conflito de valores ou escolhas mal feitas.",
  },
  {
    id: 7, name: "A Carruagem", nameEn: "The Chariot", arcana: "major", number: 7,
    symbol: "⚡", color: "from-cyan-500 to-blue-700",
    keywords: ["controle", "vontade", "vitória", "determinação"],
    meaningUpright: "Vitória, controle, determinação e superação de obstáculos.",
    meaningReversed: "Falta de direção, agressividade ou falta de controle.",
  },
  {
    id: 8, name: "A Força", nameEn: "Strength", arcana: "major", number: 8,
    symbol: "🦁", color: "from-yellow-500 to-orange-600",
    keywords: ["coragem", "paciência", "controle interior", "força"],
    meaningUpright: "Força interior, coragem, paciência e compaixão.",
    meaningReversed: "Fraqueza, medo ou falta de confiança.",
  },
  {
    id: 9, name: "O Eremita", nameEn: "The Hermit", arcana: "major", number: 9,
    symbol: "🕯️", color: "from-gray-500 to-slate-700",
    keywords: ["introspecção", "solidão", "orientação", "sabedoria"],
    meaningUpright: "Introspecção, busca interior, orientação espiritual e sabedoria.",
    meaningReversed: "Isolamento, solidão extrema ou reclusão.",
  },
  {
    id: 10, name: "Roda da Fortuna", nameEn: "Wheel of Fortune", arcana: "major", number: 10,
    symbol: "🎡", color: "from-amber-500 to-yellow-700",
    keywords: ["destino", "ciclos", "boa sorte", "mudança"],
    meaningUpright: "Destino, boa sorte, ciclos da vida e pontos de virada.",
    meaningReversed: "Azar, resistência à mudança ou ruptura de ciclos.",
  },
  {
    id: 11, name: "A Justiça", nameEn: "Justice", arcana: "major", number: 11,
    symbol: "⚖️", color: "from-blue-500 to-indigo-700",
    keywords: ["justiça", "verdade", "causa e efeito", "lei"],
    meaningUpright: "Justiça, verdade, equilíbrio e karma.",
    meaningReversed: "Injustiça, desonestidade ou falta de responsabilidade.",
  },
  {
    id: 12, name: "O Enforcado", nameEn: "The Hanged Man", arcana: "major", number: 12,
    symbol: "🙃", color: "from-teal-500 to-cyan-700",
    keywords: ["suspensão", "rendição", "nova perspectiva", "sacrifício"],
    meaningUpright: "Pausa, rendição, nova perspectiva e sacrifício voluntário.",
    meaningReversed: "Atrasos, resistência ou martírio.",
  },
  {
    id: 13, name: "A Morte", nameEn: "Death", arcana: "major", number: 13,
    symbol: "🦋", color: "from-slate-600 to-gray-900",
    keywords: ["transformação", "fim", "transição", "mudança"],
    meaningUpright: "Transformação, fim de ciclos, transição e mudança inevitável.",
    meaningReversed: "Resistência à mudança, estagnação ou apego ao passado.",
  },
  {
    id: 14, name: "A Temperança", nameEn: "Temperance", arcana: "major", number: 14,
    symbol: "🌊", color: "from-blue-400 to-teal-600",
    keywords: ["equilíbrio", "moderação", "paciência", "propósito"],
    meaningUpright: "Equilíbrio, moderação, paciência e propósito.",
    meaningReversed: "Desequilíbrio, excessos ou falta de perspectiva.",
  },
  {
    id: 15, name: "O Diabo", nameEn: "The Devil", arcana: "major", number: 15,
    symbol: "🔗", color: "from-red-700 to-black",
    keywords: ["apego", "materialismo", "escravidão", "sombra"],
    meaningUpright: "Apego, materialismo, vícios e confrontar a sombra interior.",
    meaningReversed: "Libertação, independência ou recuperação de vícios.",
  },
  {
    id: 16, name: "A Torre", nameEn: "The Tower", arcana: "major", number: 16,
    symbol: "🌩️", color: "from-gray-700 to-zinc-900",
    keywords: ["caos", "revelação", "destruição", "despertar"],
    meaningUpright: "Mudança súbita, revelação, caos e liberação de falsas crenças.",
    meaningReversed: "Evitar o desastre, medo de mudança ou resistência.",
  },
  {
    id: 17, name: "A Estrela", nameEn: "The Star", arcana: "major", number: 17,
    symbol: "⭐", color: "from-indigo-400 to-blue-600",
    keywords: ["esperança", "inspiração", "serenidade", "renovação"],
    meaningUpright: "Esperança, inspiração, serenidade e renovação espiritual.",
    meaningReversed: "Desesperança, insegurança ou falta de fé.",
  },
  {
    id: 18, name: "A Lua", nameEn: "The Moon", arcana: "major", number: 18,
    symbol: "🌕", color: "from-blue-700 to-indigo-900",
    keywords: ["ilusão", "medo", "subconsciente", "intuição"],
    meaningUpright: "Ilusão, medo, subconsciente e intuição profunda.",
    meaningReversed: "Libertação do medo, confusão ou repressão.",
  },
  {
    id: 19, name: "O Sol", nameEn: "The Sun", arcana: "major", number: 19,
    symbol: "☀️", color: "from-yellow-400 to-orange-500",
    keywords: ["positividade", "alegria", "sucesso", "vitalidade"],
    meaningUpright: "Positividade, alegria, sucesso e abundância.",
    meaningReversed: "Pessimismo, tristeza ou bloqueio à felicidade.",
  },
  {
    id: 20, name: "O Julgamento", nameEn: "Judgement", arcana: "major", number: 20,
    symbol: "📯", color: "from-orange-400 to-red-600",
    keywords: ["reflexão", "reavaliação", "absolvição", "despertar"],
    meaningUpright: "Reflexão, reavaliação, absolvição e despertar espiritual.",
    meaningReversed: "Dúvida, autocrítica severa ou medo do julgamento.",
  },
  {
    id: 21, name: "O Mundo", nameEn: "The World", arcana: "major", number: 21,
    symbol: "🌍", color: "from-emerald-500 to-teal-700",
    keywords: ["completude", "integração", "realização", "totalidade"],
    meaningUpright: "Completude, integração, realização e totalidade.",
    meaningReversed: "Incompletude, falta de encerramento ou estagnação.",
  },
];

const createMinorArcana = (): TarotCard[] => {
  const suits: Array<{
    suit: TarotCard["suit"];
    name: string;
    element: string;
    symbol: string;
    color: string;
  }> = [
    { suit: "cups", name: "Copas", element: "água", symbol: "🏆", color: "from-blue-400 to-cyan-600" },
    { suit: "wands", name: "Paus", element: "fogo", symbol: "🪄", color: "from-orange-400 to-red-600" },
    { suit: "swords", name: "Espadas", element: "ar", symbol: "⚔️", color: "from-gray-400 to-slate-600" },
    { suit: "pentacles", name: "Pentáculos", element: "terra", symbol: "⭐", color: "from-yellow-500 to-green-600" },
  ];

  const ranks = [
    { number: "A", name: "Ás" },
    { number: "2", name: "Dois" },
    { number: "3", name: "Três" },
    { number: "4", name: "Quatro" },
    { number: "5", name: "Cinco" },
    { number: "6", name: "Seis" },
    { number: "7", name: "Sete" },
    { number: "8", name: "Oito" },
    { number: "9", name: "Nove" },
    { number: "10", name: "Dez" },
    { number: "P", name: "Pajem" },
    { number: "Cv", name: "Cavaleiro" },
    { number: "R", name: "Rainha" },
    { number: "K", name: "Rei" },
  ];

  const cards: TarotCard[] = [];
  let idCounter = 22;

  suits.forEach(({ suit, name: suitName, symbol, color }) => {
    ranks.forEach(({ number, name: rankName }) => {
      cards.push({
        id: idCounter++,
        name: `${rankName} de ${suitName}`,
        nameEn: `${rankName} of ${suitName}`,
        arcana: "minor",
        suit,
        number,
        symbol,
        color,
        keywords: ["energia", "ação", "movimento", "potencial"],
        meaningUpright: `O ${rankName} de ${suitName} traz energias de ação, clareza e progresso na área de ${suitName.toLowerCase()}.`,
        meaningReversed: `O ${rankName} de ${suitName} invertido sugere bloqueios ou energia represada relacionada a ${suitName.toLowerCase()}.`,
      });
    });
  });

  return cards;
};

export const ALL_CARDS: TarotCard[] = [...MAJOR_ARCANA, ...createMinorArcana()];

export function drawCards(count: number): (TarotCard & { reversed: boolean })[] {
  const shuffled = [...ALL_CARDS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count).map(card => ({
    ...card,
    reversed: Math.random() > 0.5,
  }));
}

export const SPREAD_POSITIONS = ["Passado", "Presente", "Futuro"] as const;
