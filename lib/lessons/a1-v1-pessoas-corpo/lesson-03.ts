import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "a1-v1-3-corpo-e-orgaos",
  steps: [
    {
      type: "context",
      eyebrow: "Contexto",
      title: "No consultório",
      intro: "Read the dialogue. Notice the words for the body and its organs.",
      lines: [
        {
          speaker: "Doutora",
          pt: "Vamos falar do corpo. O que você sente?",
          en: "Let's talk about the body. What do you feel?",
        },
        {
          speaker: "Lucas",
          pt: "Sinto dor no peito e no ombro. Também no braço e na mão.",
          en: "I feel pain in my chest and shoulder. Also in my arm and hand.",
        },
        {
          speaker: "Doutora",
          pt: "Entendo. E o coração? E o sangue?",
          en: "I see. And your heart? And your blood?",
        },
        {
          speaker: "Lucas",
          pt: "O coração bate rápido. O médico disse que o sangue está bom.",
          en: "My heart is beating fast. The doctor said my blood is fine.",
        },
        {
          speaker: "Doutora",
          pt: "Vamos examinar o estômago, o pulmão e o fígado também.",
          en: "Let's examine the stomach, the lung, and the liver too.",
        },
      ],
      note: "Observe: o peito, o ombro, o braço, a mão, o dedo. Many body parts are masculine, but some are feminine, like a mão and a perna.",
    },
    {
      type: "vocabBatch",
      title: "Tronco e braços",
      hint: "Start with the upper body and the arm.",
      items: [
        { pt: "o corpo", en: "body", partOfSpeech: ["noun"], gender: "m", ranks: [321] },
        { pt: "o peito", en: "chest, breast", partOfSpeech: ["noun"], gender: "m", ranks: [206] },
        { pt: "o ombro", en: "shoulder", partOfSpeech: ["noun"], gender: "m", ranks: [207] },
        { pt: "o braço", en: "arm", partOfSpeech: ["noun"], gender: "m", ranks: [195] },
        { pt: "a mão", en: "hand", partOfSpeech: ["noun"], gender: "f", ranks: [186] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Mãos, pernas e pés",
      hint: "Notice the gender of each word.",
      items: [
        { pt: "o dedo", en: "finger", partOfSpeech: ["noun"], gender: "m", ranks: [197] },
        { pt: "a perna", en: "leg", partOfSpeech: ["noun"], gender: "f", ranks: [194] },
        { pt: "o joelho", en: "knee", partOfSpeech: ["noun"], gender: "m", ranks: [211] },
        { pt: "o pé", en: "foot", partOfSpeech: ["noun"], gender: "m", ranks: [188] },
        { pt: "a unha", en: "fingernail", partOfSpeech: ["noun"], gender: "f", ranks: [217] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Órgãos vitais",
      hint: "These organs keep the body working.",
      items: [
        { pt: "o coração", en: "heart", partOfSpeech: ["noun"], gender: "m", ranks: [192] },
        { pt: "o pulmão", en: "lung", partOfSpeech: ["noun"], gender: "m", ranks: [213] },
        { pt: "o estômago", en: "stomach", partOfSpeech: ["noun"], gender: "m", ranks: [214] },
        { pt: "o fígado", en: "liver", partOfSpeech: ["noun"], gender: "m", ranks: [221] },
        { pt: "o sangue", en: "blood", partOfSpeech: ["noun"], gender: "m", ranks: [190] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Estrutura do corpo",
      hint: "Bones, muscles, and arteries support the body.",
      items: [
        { pt: "o osso", en: "bone", partOfSpeech: ["noun"], gender: "m", ranks: [200] },
        { pt: "o esqueleto", en: "skeleton", partOfSpeech: ["noun"], gender: "m", ranks: [228] },
        { pt: "o músculo", en: "muscle", partOfSpeech: ["noun"], gender: "m", ranks: [209] },
        { pt: "a artéria", en: "artery", partOfSpeech: ["noun"], gender: "f", ranks: [226] },
        { pt: "a cintura", en: "waist", partOfSpeech: ["noun"], gender: "f", ranks: [219] },
      ],
    },
    {
      type: "fill",
      title: "Complete a frase sobre o coração.",
      hint: "This organ pumps blood through the body.",
      sentence: "O ___ bate no peito e bombeia o sangue.",
      options: ["coração", "fígado", "estômago"],
      answer: "coração",
    },
    {
      type: "match",
      title: "Match each body word to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        { pt: "o corpo", en: "body" },
        { pt: "o braço", en: "arm" },
        { pt: "a mão", en: "hand" },
        { pt: "a perna", en: "leg" },
        { pt: "o pé", en: "foot" },
        { pt: "o coração", en: "heart" },
      ],
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "O sangue passa pelo coração e pelas artérias.",
      options: [
        "O sangue passa pelo coração e pelas artérias.",
        "O coração passa pelo sangue e pelas artérias.",
        "O estômago fica no peito, perto do coração.",
        "A artéria passa pelo pulmão e pelo fígado.",
      ],
      answer: "O sangue passa pelo coração e pelas artérias.",
    },
    {
      type: "vocabBatch",
      title: "Relembrando",
      hint: "These face words come from the previous lesson.",
      recycle: true,
      items: [
        { pt: "a cabeça", en: "head", partOfSpeech: ["noun"], gender: "f" },
        { pt: "o rosto", en: "face", partOfSpeech: ["noun"], gender: "m" },
        { pt: "o olho", en: "eye", partOfSpeech: ["noun"], gender: "m" },
        { pt: "a boca", en: "mouth", partOfSpeech: ["noun"], gender: "f" },
      ],
    },
    {
      type: "wordbank",
      title: "Use it: build the sentence “My arm and my hand are here.”",
      hint: "Start with O meu braço and connect the two parts with e.",
      source: "My arm and my hand are here.",
      tokens: ["aqui.", "O", "meu", "braço", "e", "a", "minha", "mão", "estão", "ali"],
      answer: "O meu braço e a minha mão estão aqui.",
    },
  ],
};
