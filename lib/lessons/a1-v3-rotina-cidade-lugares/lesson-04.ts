import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "a1-v3-4-cidade-trabalho-sociedade",
  steps: [
    {
      type: "context",
      eyebrow: "Contexto",
      title: "No centro da cidade",
      intro: "Read the dialogue. Notice the words for places in the city, work, and society.",
      lines: [
        {
          speaker: "Ana",
          pt: "Lucas, você conhece o centro? Eu preciso ir ao teatro, mas não sei o caminho.",
          en: "Lucas, do you know downtown? I need to go to the theater, but I don't know the way.",
        },
        {
          speaker: "Lucas",
          pt: "Conheço sim. Fica na frente da igreja, perto da escola. É só seguir por esta via.",
          en: "Yes, I do. It's in front of the church, near the school. Just follow this road.",
        },
        {
          speaker: "Ana",
          pt: "Ótimo. E ali no fundo, o que é aquele prédio?",
          en: "Great. And there in the back, what is that building?",
        },
        {
          speaker: "Lucas",
          pt: "É uma empresa de serviço público. O governo e a prefeitura trabalham com a região.",
          en: "It's a public service company. The government and the city hall work with the region.",
        },
        {
          speaker: "Ana",
          pt: "Entendi. E o jornal? Tem uma reportagem sobre a política e a sociedade hoje?",
          en: "I see. And the newspaper? Is there a report about politics and society today?",
        },
        {
          speaker: "Lucas",
          pt: "Tem. Fala sobre um grupo de pessoas e uma lei nova para o trabalho.",
          en: "Yes. It talks about a group of people and a new law for work.",
        },
        {
          speaker: "Ana",
          pt: "Interessante. Depois do teatro, vou ler o jornal com calma.",
          en: "Interesting. After the theater, I'll read the newspaper calmly.",
        },
      ],
      note: "Observe: a escola, o centro, o teatro, a igreja, o caminho. Places in the city are nouns with articles, so learn them together.",
    },
    {
      type: "vocabBatch",
      title: "Na cidade",
      hint: "Notice the gender of each place: a escola, o centro, o teatro, a igreja.",
      items: [
        { pt: "a escola", en: "school", partOfSpeech: ["noun"], gender: "f", ranks: [320] },
        { pt: "o centro", en: "center, downtown", partOfSpeech: ["noun"], gender: "m", ranks: [377] },
        { pt: "o teatro", en: "theater", partOfSpeech: ["noun"], gender: "m", ranks: [384] },
        { pt: "o local", en: "location, place", partOfSpeech: ["noun"], gender: "m", ranks: [398] },
        { pt: "a igreja", en: "church", partOfSpeech: ["noun"], gender: "f", ranks: [473] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Caminhos e regiões",
      hint: "A via is a road or route; o fundo is the back or bottom of something.",
      items: [
        { pt: "o caminho", en: "path, way", partOfSpeech: ["noun"], gender: "m", ranks: [468] },
        { pt: "a via", en: "road, way", partOfSpeech: ["noun"], gender: "f", ranks: [483] },
        { pt: "a frente", en: "front", partOfSpeech: ["noun"], gender: "f", ranks: [307] },
        { pt: "o fundo", en: "bottom, rear, background", partOfSpeech: ["noun"], gender: "m", ranks: [332] },
        { pt: "a região", en: "region, area", partOfSpeech: ["noun"], gender: "f", ranks: [308] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Trabalho e notícias",
      hint: "Uma empresa is a company; serviço is service or a service.",
      items: [
        { pt: "o trabalho", en: "work", partOfSpeech: ["noun"], gender: "m", ranks: [107] },
        { pt: "o jornal", en: "newspaper", partOfSpeech: ["noun"], gender: "m", ranks: [356] },
        { pt: "uma empresa", en: "a company, business", partOfSpeech: ["noun"], gender: "f", ranks: [486] },
        { pt: "serviço", en: "service", partOfSpeech: ["noun"], gender: "m", ranks: [294] },
        { pt: "o governo", en: "government", partOfSpeech: ["noun"], gender: "m", ranks: [135] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Sociedade",
      hint: "A lei is a law; a política is politics or policy.",
      items: [
        { pt: "o partido", en: "political party", partOfSpeech: ["noun"], gender: "m", ranks: [379] },
        { pt: "a lei", en: "law", partOfSpeech: ["noun"], gender: "f", ranks: [296] },
        { pt: "a política", en: "politics, policy", partOfSpeech: ["noun"], gender: "f", ranks: [253] },
        { pt: "a sociedade", en: "society", partOfSpeech: ["noun"], gender: "f", ranks: [348] },
        { pt: "o grupo", en: "group", partOfSpeech: ["noun"], gender: "m", ranks: [165] },
      ],
    },
    {
      type: "fill",
      title: "Complete a frase sobre o caminho.",
      hint: "You follow this to get somewhere.",
      sentence: "O teatro fica na frente da igreja. É só seguir por esta ___.",
      options: ["via", "lei", "política"],
      answer: "via",
    },
    {
      type: "match",
      title: "Match each place or idea to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        { pt: "o centro", en: "center, downtown" },
        { pt: "o teatro", en: "theater" },
        { pt: "a igreja", en: "church" },
        { pt: "o trabalho", en: "work" },
        { pt: "o jornal", en: "newspaper" },
        { pt: "a sociedade", en: "society" },
      ],
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "O teatro fica no centro, na frente da igreja.",
      options: [
        "O teatro fica no centro, na frente da igreja.",
        "A escola fica no centro, atrás do teatro.",
        "A empresa fica na região, perto do jornal.",
        "O grupo fica no local, ao lado da lei.",
      ],
      answer: "O teatro fica no centro, na frente da igreja.",
    },
    {
      type: "vocabBatch",
      title: "Relembrando",
      hint: "These time and number words come from the previous lesson.",
      recycle: true,
      items: [
        { pt: "o dia", en: "day", partOfSpeech: ["noun"], gender: "m" },
        { pt: "o ano", en: "year", partOfSpeech: ["noun"], gender: "m" },
        { pt: "o tempo", en: "time; weather", partOfSpeech: ["noun"], gender: "m" },
        { pt: "a vez", en: "time, turn", partOfSpeech: ["noun"], gender: "f" },
        { pt: "a época", en: "period, season, time", partOfSpeech: ["noun"], gender: "f" },
      ],
    },
    {
      type: "wordbank",
      title: "Use it: build the sentence “The theater is in front of the church.”",
      hint: "Start with O teatro fica and use na frente da igreja.",
      source: "The theater is in front of the church.",
      tokens: ["igreja.", "O", "teatro", "fica", "na", "frente", "da", "perto", "escola"],
      answer: "O teatro fica na frente da igreja.",
    },
  ],
};
