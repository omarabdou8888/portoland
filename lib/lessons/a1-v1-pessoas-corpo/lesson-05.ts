import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "a1-v1-5-descricoes",
  steps: [
    {
      type: "context",
      eyebrow: "Contexto",
      title: "Na universidade",
      intro: "Read the dialogue. Notice how the adjectives describe places and people.",
      lines: [
        {
          speaker: "Ana",
          pt: "Lucas, qual é o melhor lugar para estudar aqui?",
          en: "Lucas, what is the best place to study here?",
        },
        {
          speaker: "Lucas",
          pt: "A biblioteca nova, no último andar. É um espaço público, claro e muito importante.",
          en: "The new library, on the top floor. It is a public, bright, and very important space.",
        },
        {
          speaker: "Ana",
          pt: "E as salas de aula? São diferentes?",
          en: "And the classrooms? Are they different?",
        },
        {
          speaker: "Lucas",
          pt: "São. A minha sala é alta e clara; a sua é baixa e escura.",
          en: "They are. My classroom is high and bright; yours is low and dark.",
        },
        {
          speaker: "Ana",
          pt: "Certo. E o professor de história?",
          en: "Right. And the history professor?",
        },
        {
          speaker: "Lucas",
          pt: "Ele é muito bom. O curso de história é o maior da universidade.",
          en: "He is very good. The history course is the biggest at the university.",
        },
      ],
      note: "Observe: bom, melhor, último, certo, direito, maior, alto, baixo, longo, próximo. Adjectives usually agree with the noun they describe.",
    },
    {
      type: "vocabBatch",
      title: "Básicos e melhores",
      hint: "These adjectives help you compare and choose.",
      items: [
        { pt: "bom", en: "good", partOfSpeech: ["adjective"], ranks: [112] },
        { pt: "melhor", en: "better, best", partOfSpeech: ["adjective"], ranks: [146] },
        { pt: "último", en: "last, final", partOfSpeech: ["adjective"], ranks: [151] },
        { pt: "certo", en: "certain, right, sure", partOfSpeech: ["adjective"], ranks: [154] },
        { pt: "direito", en: "right; law", partOfSpeech: ["adjective", "noun"], gender: "m", ranks: [173] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Tamanho e posição",
      hint: "Use these words to describe size, height, and position.",
      items: [
        { pt: "maior", en: "greater, larger, bigger", partOfSpeech: ["adjective"], ranks: [120] },
        { pt: "alto", en: "tall, high", partOfSpeech: ["adjective"], ranks: [267] },
        { pt: "baixo", en: "low, short", partOfSpeech: ["adjective"], ranks: [309] },
        { pt: "longo", en: "long", partOfSpeech: ["adjective"], ranks: [313] },
        { pt: "próximo", en: "next, close, near", partOfSpeech: ["adjective"], ranks: [298] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Único e importante",
      hint: "These adjectives describe what makes something special.",
      items: [
        { pt: "próprio", en: "own, proper, self", partOfSpeech: ["adjective"], ranks: [114] },
        { pt: "único", en: "unique, only", partOfSpeech: ["adjective"], ranks: [269] },
        { pt: "diferente", en: "different", partOfSpeech: ["adjective"], ranks: [281] },
        { pt: "importante", en: "important", partOfSpeech: ["adjective"], ranks: [286] },
        { pt: "social", en: "social", partOfSpeech: ["adjective"], ranks: [290] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Público e geral",
      hint: "These words appear in news, school, and everyday descriptions.",
      items: [
        { pt: "público", en: "public; audience", partOfSpeech: ["adjective", "noun"], gender: "m", ranks: [176] },
        { pt: "claro", en: "clear, light, bright", partOfSpeech: ["adjective"], ranks: [295] },
        { pt: "nacional", en: "national", partOfSpeech: ["adjective"], ranks: [301] },
        { pt: "geral", en: "general", partOfSpeech: ["adjective"], ranks: [305] },
        { pt: "antigo", en: "ancient, old, former", partOfSpeech: ["adjective"], ranks: [346] },
      ],
    },
    {
      type: "fill",
      title: "Complete a descrição da biblioteca.",
      hint: "A place open to everyone is this kind of space.",
      sentence: "A biblioteca é um espaço ___, aberto a todos.",
      options: ["público", "único", "baixo"],
      answer: "público",
    },
    {
      type: "match",
      title: "Match each adjective to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        { pt: "bom", en: "good" },
        { pt: "alto", en: "tall, high" },
        { pt: "diferente", en: "different" },
        { pt: "importante", en: "important" },
        { pt: "antigo", en: "ancient, old" },
        { pt: "nacional", en: "national" },
      ],
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "O último andar é claro e muito alto.",
      options: [
        "O último andar é claro e muito alto.",
        "O primeiro andar é baixo e escuro.",
        "O espaço público é pequeno e antigo.",
        "O curso de história é o maior da universidade.",
      ],
      answer: "O último andar é claro e muito alto.",
    },
    {
      type: "vocabBatch",
      title: "Relembrando",
      hint: "These body words come from the previous lesson.",
      recycle: true,
      items: [
        { pt: "a cabeça", en: "head", partOfSpeech: ["noun"], gender: "f" },
        { pt: "o rosto", en: "face", partOfSpeech: ["noun"], gender: "m" },
        { pt: "o braço", en: "arm", partOfSpeech: ["noun"], gender: "m" },
        { pt: "a perna", en: "leg", partOfSpeech: ["noun"], gender: "f" },
        { pt: "o joelho", en: "knee", partOfSpeech: ["noun"], gender: "m" },
      ],
    },
    {
      type: "wordbank",
      title: "Use it: build the sentence “The teacher is very good.”",
      hint: "Start with O professor.",
      source: "The teacher is very good.",
      tokens: ["bom.", "O", "professor", "é", "muito", "melhor"],
      answer: "O professor é muito bom.",
    },
  ],
};
