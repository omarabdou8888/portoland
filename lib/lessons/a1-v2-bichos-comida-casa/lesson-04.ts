import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "a1-v2-4-na-cozinha-e-a-mesa",
  steps: [
    {
      type: "context",
      eyebrow: "Contexto",
      title: "Na hora do almoço",
      intro: "Read the dialogue. Notice the words for meals, tableware, and kitchen basics.",
      lines: [
        {
          speaker: "Ana",
          pt: "Lucas, o almoço está pronto! Você me ajuda a pôr a mesa?",
          en: "Lucas, lunch is ready! Can you help me set the table?",
        },
        {
          speaker: "Lucas",
          pt: "Claro! Onde estão os pratos, os copos e as garrafas?",
          en: "Sure! Where are the plates, the glasses, and the bottles?",
        },
        {
          speaker: "Ana",
          pt: "Estão ali. Traga também a faca e um prato para o frango.",
          en: "They are over there. Bring the knife and a plate for the chicken too.",
        },
        {
          speaker: "Lucas",
          pt: "Hum, o frango está ótimo! Tem batata e laranja?",
          en: "Mmm, the chicken looks great! Is there potato and orange?",
        },
        {
          speaker: "Ana",
          pt: "Tem batata, feijão e laranja. E depois tem doce.",
          en: "There is potato, beans, and orange. And afterwards there is dessert.",
        },
        {
          speaker: "Lucas",
          pt: "Que fome! Vamos almoçar!",
          en: "I'm so hungry! Let's have lunch!",
        },
      ],
      note: "Observe: o prato, o copo, a garrafa, a faca, a louça, o almoço, o jantar. Use these words for meals, tableware, and kitchen basics.",
    },
    {
      type: "vocabBatch",
      title: "A mesa",
      hint: "Notice the gender of each word: o prato, o copo, a garrafa, a faca, a louça.",
      items: [
        { pt: "o prato", en: "plate", partOfSpeech: ["noun"], gender: "m", ranks: [404] },
        { pt: "o copo", en: "glass, cup", partOfSpeech: ["noun"], gender: "m", ranks: [409] },
        { pt: "a garrafa", en: "bottle", partOfSpeech: ["noun"], gender: "f", ranks: [408] },
        { pt: "a faca", en: "knife", partOfSpeech: ["noun"], gender: "f", ranks: [410] },
        { pt: "a louça", en: "dishes, china", partOfSpeech: ["noun"], gender: "f", ranks: [412] },
      ],
    },
    {
      type: "vocabBatch",
      title: "A refeição",
      hint: "Jantar is a verb: to eat dinner or to have dinner.",
      items: [
        { pt: "o almoço", en: "lunch", partOfSpeech: ["noun"], gender: "m", ranks: [407] },
        { pt: "jantar", en: "to eat dinner, to have dinner", partOfSpeech: ["verb"], ranks: [414] },
        { pt: "a ceia", en: "supper, late dinner", partOfSpeech: ["noun"], gender: "f", ranks: [411] },
        { pt: "a fome", en: "hunger", partOfSpeech: ["noun"], gender: "f", ranks: [401] },
        { pt: "o alimento", en: "food, nourishment", partOfSpeech: ["noun"], gender: "m", ranks: [403] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Na cozinha",
      hint: "Doce can be an adjective (sweet) or a noun (sweets, candy).",
      items: [
        { pt: "a receita", en: "recipe", partOfSpeech: ["noun"], gender: "f", ranks: [402] },
        { pt: "o ingrediente", en: "ingredient", partOfSpeech: ["noun"], gender: "m", ranks: [413] },
        { pt: "a bebida", en: "drink", partOfSpeech: ["noun"], gender: "f", ranks: [405] },
        { pt: "o bocado", en: "mouthful, bite", partOfSpeech: ["noun"], gender: "m", ranks: [406] },
        { pt: "doce", en: "sweet; sweets, candy", partOfSpeech: ["adjective", "noun"], gender: "m", ranks: [400] },
      ],
    },
    {
      type: "vocabBatch",
      title: "No prato",
      hint: "Frango is chicken as food; feijão is beans.",
      items: [
        { pt: "a batata", en: "potato", partOfSpeech: ["noun"], gender: "f", ranks: [436] },
        { pt: "feijão", en: "beans", partOfSpeech: ["noun"], gender: "m", ranks: [437] },
        { pt: "a laranja", en: "orange", partOfSpeech: ["noun"], gender: "f", ranks: [438] },
        { pt: "a cerveja", en: "beer", partOfSpeech: ["noun"], gender: "f", ranks: [439] },
        { pt: "o frango", en: "chicken", partOfSpeech: ["noun"], gender: "m", ranks: [440] },
      ],
    },
    {
      type: "fill",
      title: "Complete the sentence about the table.",
      hint: "You drink water from this.",
      sentence: "Eu bebo água no ___.",
      options: ["copo", "prato", "faca"],
      answer: "copo",
    },
    {
      type: "match",
      title: "Match each word to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        { pt: "o prato", en: "plate" },
        { pt: "o copo", en: "glass, cup" },
        { pt: "a faca", en: "knife" },
        { pt: "a garrafa", en: "bottle" },
        { pt: "o almoço", en: "lunch" },
        { pt: "jantar", en: "to eat dinner" },
      ],
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "O frango está no prato, ao lado do feijão.",
      options: [
        "O frango está no prato, ao lado do feijão.",
        "A batata está no prato, ao lado da laranja.",
        "O copo está na mesa, ao lado da garrafa.",
        "O doce está no prato, ao lado do bolo.",
      ],
      answer: "O frango está no prato, ao lado do feijão.",
    },
    {
      type: "vocabBatch",
      title: "Relembrando",
      hint: "These food words come from the previous lesson.",
      recycle: true,
      items: [
        { pt: "o pão", en: "bread", partOfSpeech: ["noun"], gender: "m" },
        { pt: "o ovo", en: "egg", partOfSpeech: ["noun"], gender: "m" },
        { pt: "o café", en: "coffee", partOfSpeech: ["noun"], gender: "m" },
        { pt: "a carne", en: "meat", partOfSpeech: ["noun"], gender: "f" },
        { pt: "o arroz", en: "rice", partOfSpeech: ["noun"], gender: "m" },
      ],
    },
    {
      type: "wordbank",
      title: "Use it: build the sentence “The bottle and the glass are here.”",
      hint: "Start with A garrafa and connect the two items with e.",
      source: "The bottle and the glass are here.",
      tokens: ["aqui.", "A", "garrafa", "e", "o", "copo", "estão", "na"],
      answer: "A garrafa e o copo estão aqui.",
    },
  ],
};
