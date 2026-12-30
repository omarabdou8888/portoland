export interface UnitTheme {
  emoji: string;
  stamp: string;
  ink: string;
  accent: string;
  soft: string;
  line: string;
}

const green: Omit<UnitTheme, "emoji" | "stamp"> = {
  ink: "#0b6b3a",
  accent: "#13974b",
  soft: "#e8f7ee",
  line: "#b9e2c9",
};
const yellow: Omit<UnitTheme, "emoji" | "stamp"> = {
  ink: "#6f5300",
  accent: "#e4b200",
  soft: "#fff6ca",
  line: "#efdc8a",
};
const blue: Omit<UnitTheme, "emoji" | "stamp"> = {
  ink: "#16368b",
  accent: "#2552c7",
  soft: "#e8eeff",
  line: "#c3d2fb",
};

export const THEMES: Record<string, UnitTheme> = {
  "unit-01-primeiro-contato": { ...green, emoji: "👋", stamp: "Olá!" },
  "unit-02-pessoas-rotina": { ...yellow, emoji: "🌿", stamp: "Gente" },
  "unit-03-necessidades-perguntas": { ...blue, emoji: "🧺", stamp: "Preciso" },
  "unit-04-onde-quando": { ...green, emoji: "🗺️", stamp: "Onde?" },
  "unit-05-dia-a-dia-planos": { ...yellow, emoji: "☀️", stamp: "Rotina" },
  "unit-06-historias-planos": { ...blue, emoji: "📸", stamp: "Histórias" },
  "unit-07-na-rua-compras": { ...green, emoji: "🛍️", stamp: "Na rua" },
  "unit-08-necessidades-opinioes": { ...yellow, emoji: "💬", stamp: "Na minha opinião" },
  "unit-09-planos-desejos-conselhos": { ...blue, emoji: "🧭", stamp: "Quem sabe" },
  "unit-10-hipoteses-condicoes": { ...green, emoji: "🔀", stamp: "Se..." },
  "unit-11-falando-como-brasileiro": { ...yellow, emoji: "🎧", stamp: "Na prática" },
  "unit-12-pessoas-coisas-historias": { ...blue, emoji: "🧩", stamp: "Conecta" },
  "unit-13-opiniao-relato-conexao": { ...green, emoji: "📰", stamp: "Por isso" },
  "unit-14-nuances-subjuntivo": { ...yellow, emoji: "🎭", stamp: "Talvez" },
  "unit-15-hipoteses-argumentos": { ...blue, emoji: "⚖️", stamp: "E se...?" },
  "unit-16-narrar-relatar-retomar": { ...green, emoji: "🧵", stamp: "Retomando" },
  "unit-17-soar-natural": { ...yellow, emoji: "✨", stamp: "Na real" },
  "a1-v1-pessoas-corpo": { ...green, emoji: "🧠", stamp: "Pessoas" },
  "a1-v2-bichos-comida-casa": { ...yellow, emoji: "🐾", stamp: "Bichos" },
  "a1-v3-rotina-cidade-lugares": { ...blue, emoji: "🏙️", stamp: "Cidade" },
  "a1-v4-palavras-que-ligam": { ...green, emoji: "🔗", stamp: "Ligações" },
  "a1-conversa-natural": { ...yellow, emoji: "💬", stamp: "Conversa" },
  "a2-v1-trabalho-estudo-profissoes": { ...yellow, emoji: "💼", stamp: "Trabalho" },
  "a2-v2-casa-cidade-servicos": { ...blue, emoji: "🏘️", stamp: "Cidade" },
  "a2-v3-compras-comida-quantidades": { ...green, emoji: "🛒", stamp: "Compras" },
  "a2-v4-saude-viagem-relacoes": { ...yellow, emoji: "🧳", stamp: "Viagem" },
  "a2-conversa-natural": { ...blue, emoji: "💬", stamp: "Conversa" },
  "b1-v1-trabalho-dinheiro-sociedade": { ...yellow, emoji: "💼", stamp: "Trabalho" },
  "b1-v2-educacao-cultura-midia-esporte": { ...blue, emoji: "🎨", stamp: "Cultura" },
  "b1-v3-saude-ciencia-tecnologia-materiais": { ...green, emoji: "🔬", stamp: "Ciência" },
  "b1-v4-cidade-viagem-meio-ambiente": { ...blue, emoji: "🌎", stamp: "Viagem" },
  "b1-v5-relacoes-emocoes-carater": { ...yellow, emoji: "🤝", stamp: "Relações" },
  "b1-v6-verbos-acao-mudanca-avaliacao": { ...green, emoji: "⚡", stamp: "Verbos" },
  "b1-v7-adjetivos-adverbios-nuance": { ...blue, emoji: "✨", stamp: "Nuance" },
  "b1-v8-conectores-opiniao-discurso": { ...green, emoji: "💬", stamp: "Discurso" },
  "b1-conversa-natural": { ...yellow, emoji: "🗣️", stamp: "Conversa" },
};

const fallback: UnitTheme = { ...blue, emoji: "🇧🇷", stamp: "Português" };

export function getUnitTheme(unitId: string): UnitTheme {
  return THEMES[unitId] ?? fallback;
}

export function themeStyle(theme: UnitTheme): React.CSSProperties {
  return {
    "--unit-ink": theme.ink,
    "--unit-accent": theme.accent,
    "--unit-soft": theme.soft,
    "--unit-line": theme.line,
  } as React.CSSProperties;
}
