import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "a1-v2-1-bichos-e-animais",
  steps: [
    {
      type: "context",
      eyebrow: "Contexto",
      title: "No sítio da vovó",
      intro: "Read the dialogue. Notice the names of the animals around the farm.",
      lines: [
        {
          speaker: "Ana",
          pt: "Lucas, olha que lugar bonito! Você vê muitos animais aqui?",
          en: "Lucas, look what a beautiful place! Do you see many animals here?",
        },
        {
          speaker: "Lucas",
          pt: "Vejo! Tem cavalo, vaca, boi, ovelha e porco no pasto.",
          en: "I do! There are horses, cows, oxen, sheep, and pigs in the pasture.",
        },
        {
          speaker: "Ana",
          pt: "E ali perto da casa? É um gato ou um cão?",
          en: "And there near the house? Is it a cat or a dog?",
        },
        {
          speaker: "Lucas",
          pt: "É um gato. Ele gosta de olhar os pássaros e as aves.",
          en: "It's a cat. He likes watching the birds.",
        },
        {
          speaker: "Ana",
          pt: "E no lago? Tem peixe?",
          en: "And in the lake? Are there fish?",
        },
        {
          speaker: "Lucas",
          pt: "Tem muitos peixes! Mas cuidado: há também uma cobra perto do mato.",
          en: "There are many fish! But be careful: there is also a snake near the bushes.",
        },
        {
          speaker: "Ana",
          pt: "Credo! Vamos ficar longe da cobra e dos insetos.",
          en: "Yikes! Let's stay away from the snake and the insects.",
        },
      ],
      note: "Observe: o peixe, o cavalo, o cão, o gado, a ave, o gato. Many animal names are masculine, but some are feminine: a vaca, a galinha, a cobra.",
    },
    {
      type: "vocabBatch",
      title: "Na fazenda",
      hint: "These animals live on a farm. Boi and touro are both bulls; boi is also used for oxen.",
      items: [
        { pt: "o cavalo", en: "horse", partOfSpeech: ["noun"], gender: "m", ranks: [10] },
        { pt: "o gado", en: "cattle, livestock", partOfSpeech: ["noun"], gender: "m", ranks: [12] },
        { pt: "a vaca", en: "cow", partOfSpeech: ["noun"], gender: "f", ranks: [17] },
        { pt: "o boi", en: "ox, bull", partOfSpeech: ["noun"], gender: "m", ranks: [20] },
        { pt: "o touro", en: "bull", partOfSpeech: ["noun"], gender: "m", ranks: [28] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Bichos de casa e da fazenda",
      hint: "Notice the articles: o cão, o gato, a galinha.",
      items: [
        { pt: "o cão", en: "dog", partOfSpeech: ["noun"], gender: "m", ranks: [11] },
        { pt: "o gato", en: "cat", partOfSpeech: ["noun"], gender: "m", ranks: [14] },
        { pt: "o porco", en: "pig", partOfSpeech: ["noun"], gender: "m", ranks: [16] },
        { pt: "a galinha", en: "hen, chicken", partOfSpeech: ["noun"], gender: "f", ranks: [23] },
        { pt: "o burro", en: "donkey", partOfSpeech: ["noun"], gender: "m", ranks: [27] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Na terra, no ar e na água",
      hint: "A ave is a general word for bird; o pássaro usually means a small songbird.",
      items: [
        { pt: "o peixe", en: "fish", partOfSpeech: ["noun"], gender: "m", ranks: [9] },
        { pt: "a ave", en: "bird", partOfSpeech: ["noun"], gender: "f", ranks: [13] },
        { pt: "o pássaro", en: "bird, songbird", partOfSpeech: ["noun"], gender: "m", ranks: [21] },
        { pt: "a cobra", en: "snake", partOfSpeech: ["noun"], gender: "f", ranks: [26] },
        { pt: "o inseto", en: "insect", partOfSpeech: ["noun"], gender: "m", ranks: [25] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Bichos e histórias",
      hint: "O rato is a mouse or rat; o bicho is a critter, bug, or creature.",
      items: [
        { pt: "o lobo", en: "wolf", partOfSpeech: ["noun"], gender: "m", ranks: [15] },
        { pt: "o rato", en: "mouse, rat", partOfSpeech: ["noun"], gender: "m", ranks: [18] },
        { pt: "o leão", en: "lion", partOfSpeech: ["noun"], gender: "m", ranks: [19] },
        { pt: "o bicho", en: "bug, critter, creature", partOfSpeech: ["noun"], gender: "m", ranks: [22] },
        { pt: "a ovelha", en: "sheep", partOfSpeech: ["noun"], gender: "f", ranks: [24] },
      ],
    },
    {
      type: "fill",
      title: "Complete a frase sobre a fazenda.",
      hint: "This animal gives milk.",
      sentence: "A ___ dá leite e vive na fazenda.",
      options: ["vaca", "cobra", "ovelha"],
      answer: "vaca",
    },
    {
      type: "match",
      title: "Match each animal to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        { pt: "o cavalo", en: "horse" },
        { pt: "o gato", en: "cat" },
        { pt: "o peixe", en: "fish" },
        { pt: "a cobra", en: "snake" },
        { pt: "a ovelha", en: "sheep" },
        { pt: "o inseto", en: "insect" },
      ],
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "O gato olha os pássaros no quintal.",
      options: [
        "O gato olha os pássaros no quintal.",
        "O cão olha os peixes no rio.",
        "O cavalo come capim com a vaca.",
        "A cobra vive perto dos insetos.",
      ],
      answer: "O gato olha os pássaros no quintal.",
    },
    {
      type: "vocabBatch",
      title: "Relembrando",
      hint: "These people words come from the previous A1 vocabulary unit.",
      recycle: true,
      items: [
        { pt: "a família", en: "family", partOfSpeech: ["noun"], gender: "f" },
        { pt: "o pai", en: "father, parents", partOfSpeech: ["noun"], gender: "m" },
        { pt: "a mãe", en: "mother", partOfSpeech: ["noun"], gender: "f" },
        { pt: "o filho", en: "son, child", partOfSpeech: ["noun"], gender: "m" },
        { pt: "a criança", en: "child", partOfSpeech: ["noun"], gender: "f" },
      ],
    },
    {
      type: "wordbank",
      title: "Use it: build the sentence “The cat is a small critter.”",
      hint: "Start with O gato and use bicho pequeno at the end.",
      source: "The cat is a small critter.",
      tokens: ["pequeno.", "O", "gato", "é", "um", "bicho", "grande"],
      answer: "O gato é um bicho pequeno.",
    },
  ],
};
