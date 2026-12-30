import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "a1-v1-2-rosto-e-cabeca",
  steps: [
    {
      type: "context",
      eyebrow: "Contexto",
      title: "No espelho",
      intro: "Read the dialogue. Notice the words for parts of the face.",
      lines: [
        {
          speaker: "Ana",
          pt: "Lucas, olha para o espelho. O que você vê?",
          en: "Lucas, look at the mirror. What do you see?",
        },
        {
          speaker: "Lucas",
          pt: "Vejo o meu rosto: a testa, o nariz, a boca e o queixo.",
          en: "I see my face: the forehead, the nose, the mouth, and the chin.",
        },
        {
          speaker: "Ana",
          pt: "E os olhos? E o cabelo?",
          en: "And the eyes? And the hair?",
        },
        {
          speaker: "Lucas",
          pt: "Os meus olhos são escuros. O cabelo é curto.",
          en: "My eyes are dark. The hair is short.",
        },
        {
          speaker: "Ana",
          pt: "E a orelha? Você tem uma orelha vermelha!",
          en: "And the ear? You have a red ear!",
        },
      ],
      note: "Observe: a cabeça, o rosto, a face, a testa, o cabelo. Rosto and face are close, but rosto is the everyday word for a person's face.",
    },
    {
      type: "vocabBatch",
      title: "Na cabeça",
      hint: "Start with the whole head, then move to the details.",
      items: [
        { pt: "a cabeça", en: "head", partOfSpeech: ["noun"], gender: "f", ranks: [187] },
        { pt: "o rosto", en: "face", partOfSpeech: ["noun"], gender: "m", ranks: [201] },
        { pt: "a face", en: "face, surface", partOfSpeech: ["noun"], gender: "f", ranks: [191] },
        { pt: "a testa", en: "forehead", partOfSpeech: ["noun"], gender: "f", ranks: [225] },
        { pt: "o cabelo", en: "hair", partOfSpeech: ["noun"], gender: "m", ranks: [199] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Olhos, nariz e boca",
      hint: "These are the parts you use to see, smell, hear, and speak.",
      items: [
        { pt: "o olho", en: "eye", partOfSpeech: ["noun"], gender: "m", ranks: [498] },
        { pt: "o nariz", en: "nose", partOfSpeech: ["noun"], gender: "m", ranks: [210] },
        { pt: "a orelha", en: "ear", partOfSpeech: ["noun"], gender: "f", ranks: [208] },
        { pt: "a boca", en: "mouth", partOfSpeech: ["noun"], gender: "f", ranks: [193] },
        { pt: "o lábio", en: "lip", partOfSpeech: ["noun"], gender: "m", ranks: [224] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Dentes e expressão",
      hint: "Notice the articles: o dente, a língua, o bigode, a barba, a garganta.",
      items: [
        { pt: "o dente", en: "tooth", partOfSpeech: ["noun"], gender: "m", ranks: [198] },
        { pt: "a língua", en: "tongue; language", partOfSpeech: ["noun"], gender: "f", ranks: [189] },
        { pt: "o bigode", en: "moustache", partOfSpeech: ["noun"], gender: "m", ranks: [232] },
        { pt: "a barba", en: "beard", partOfSpeech: ["noun"], gender: "f", ranks: [215] },
        { pt: "a garganta", en: "throat", partOfSpeech: ["noun"], gender: "f", ranks: [220] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Mente, pele e pescoço",
      hint: "Some parts are inside the head; others are on the surface.",
      items: [
        { pt: "o cérebro", en: "brain", partOfSpeech: ["noun"], gender: "m", ranks: [204] },
        { pt: "a mente", en: "mind", partOfSpeech: ["noun"], gender: "f", ranks: [202] },
        { pt: "o pescoço", en: "neck", partOfSpeech: ["noun"], gender: "m", ranks: [205] },
        { pt: "a pele", en: "skin", partOfSpeech: ["noun"], gender: "f", ranks: [196] },
        { pt: "o queixo", en: "chin", partOfSpeech: ["noun"], gender: "m", ranks: [236] },
      ],
    },
    {
      type: "fill",
      title: "Complete a descrição do rosto.",
      hint: "We use the eyes, the nose, and the mouth on the face.",
      sentence: "A ___ fica no centro do rosto, entre a testa e o queixo.",
      options: ["face", "orelha", "garganta"],
      answer: "face",
    },
    {
      type: "match",
      title: "Match each part of the face to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        { pt: "a cabeça", en: "head" },
        { pt: "o olho", en: "eye" },
        { pt: "o nariz", en: "nose" },
        { pt: "a boca", en: "mouth" },
        { pt: "o dente", en: "tooth" },
        { pt: "a orelha", en: "ear" },
      ],
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "O nariz e a boca estão no rosto.",
      options: [
        "O nariz e a boca estão no rosto.",
        "O olho e a orelha estão na cabeça.",
        "A testa e o queixo estão na face.",
        "O cabelo e a barba estão no rosto.",
      ],
      answer: "O nariz e a boca estão no rosto.",
    },
    {
      type: "vocabBatch",
      title: "Relembrando",
      hint: "These people words come from the previous lesson.",
      recycle: true,
      items: [
        { pt: "a pessoa", en: "person", partOfSpeech: ["noun"], gender: "f" },
        { pt: "a família", en: "family", partOfSpeech: ["noun"], gender: "f" },
        { pt: "o pai", en: "father, parents", partOfSpeech: ["noun"], gender: "m" },
        { pt: "o professor", en: "teacher", partOfSpeech: ["noun"], gender: "m" },
      ],
    },
    {
      type: "wordbank",
      title: "Use it: build the sentence “My nose is big.”",
      hint: "Start with O meu nariz.",
      source: "My nose is big.",
      tokens: ["grande.", "O", "meu", "nariz", "é", "pequeno"],
      answer: "O meu nariz é grande.",
    },
  ],
};
