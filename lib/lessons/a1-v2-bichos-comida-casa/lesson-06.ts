import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "a1-v2-6-casa-e-dia-a-dia",
  steps: [
    {
      type: "context",
      eyebrow: "Contexto",
      title: "Em casa, à noite",
      intro: "Read the dialogue. Notice the words for home, time, money, and the street.",
      lines: [
        {
          speaker: "Ana",
          pt: "Lucas, você está em casa? Que horas são?",
          en: "Lucas, are you at home? What time is it?",
        },
        {
          speaker: "Lucas",
          pt: "São quase oito da noite. Estou em casa, sim.",
          en: "It's almost eight at night. Yes, I'm at home.",
        },
        {
          speaker: "Ana",
          pt: "Preciso de uma ideia para o jantar. Tem frango no mercado?",
          en: "I need an idea for dinner. Is there chicken at the market?",
        },
        {
          speaker: "Lucas",
          pt: "Tem. O mercado da rua fica aberto até tarde. Posso ir lá e voltar logo.",
          en: "There is. The market on the street stays open late. I can go there and be back soon.",
        },
        {
          speaker: "Ana",
          pt: "Ótimo! Leva dinheiro para pagar e confere a conta.",
          en: "Great! Take money to pay and check the bill.",
        },
        {
          speaker: "Lucas",
          pt: "Pode deixar. Vou sair agora e volto em um momento.",
          en: "Will do. I'm leaving now and will be back in a moment.",
        },
      ],
      note: "Observe: a casa, o número, a hora, o mês, a palavra, o papel, o dinheiro, o mercado. These words help you talk about home, time, and everyday errands.",
    },
    {
      type: "vocabBatch",
      title: "A casa e as coisas",
      hint: "A casa means house or home. O jogo is a game.",
      items: [
        { pt: "a casa", en: "house, home", partOfSpeech: ["noun"], gender: "f", ranks: [104] },
        { pt: "a parte", en: "part", partOfSpeech: ["noun"], gender: "f", ranks: [102] },
        { pt: "o lado", en: "side", partOfSpeech: ["noun"], gender: "m", ranks: [141] },
        { pt: "o nome", en: "name", partOfSpeech: ["noun"], gender: "m", ranks: [150] },
        { pt: "o jogo", en: "game", partOfSpeech: ["noun"], gender: "m", ranks: [472] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Tempo e número",
      hint: "Notice the articles: a hora, o mês, uma semana, o número.",
      items: [
        { pt: "a hora", en: "hour, time", partOfSpeech: ["noun"], gender: "f", ranks: [168] },
        { pt: "o mês", en: "month", partOfSpeech: ["noun"], gender: "m", ranks: [262] },
        { pt: "uma semana", en: "a week", partOfSpeech: ["noun"], gender: "f", ranks: [489] },
        { pt: "o número", en: "number", partOfSpeech: ["noun"], gender: "m", ranks: [337] },
        { pt: "o momento", en: "moment", partOfSpeech: ["noun"], gender: "m", ranks: [247] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Palavras e papéis",
      hint: "A conta is a bill or account; o papel is paper or a role.",
      items: [
        { pt: "a palavra", en: "word", partOfSpeech: ["noun"], gender: "f", ranks: [278] },
        { pt: "o papel", en: "paper; role", partOfSpeech: ["noun"], gender: "m", ranks: [327] },
        { pt: "a ordem", en: "order", partOfSpeech: ["noun"], gender: "f", ranks: [491] },
        { pt: "a ideia", en: "idea", partOfSpeech: ["noun"], gender: "f", ranks: [251] },
        { pt: "a conta", en: "bill, account", partOfSpeech: ["noun"], gender: "f", ranks: [316] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Dinheiro e rua",
      hint: "O banco is a bank or a bench; o negócio is a business or deal.",
      items: [
        { pt: "o dinheiro", en: "money", partOfSpeech: ["noun"], gender: "m", ranks: [369] },
        { pt: "o negócio", en: "business, deal", partOfSpeech: ["noun"], gender: "m", ranks: [484] },
        { pt: "o mercado", en: "market", partOfSpeech: ["noun"], gender: "m", ranks: [465] },
        { pt: "a rua", en: "street", partOfSpeech: ["noun"], gender: "f", ranks: [461] },
        { pt: "o banco", en: "bank; bench", partOfSpeech: ["noun"], gender: "m", ranks: [464] },
      ],
    },
    {
      type: "fill",
      title: "Complete the sentence about the week.",
      hint: "This word means “week”.",
      sentence: "Em uma ___, eu vou ao mercado e ao banco.",
      options: ["semana", "hora", "palavra"],
      answer: "semana",
    },
    {
      type: "match",
      title: "Match each everyday word to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        { pt: "a casa", en: "house, home" },
        { pt: "o nome", en: "name" },
        { pt: "a hora", en: "hour, time" },
        { pt: "o dinheiro", en: "money" },
        { pt: "o mercado", en: "market" },
        { pt: "a rua", en: "street" },
      ],
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "Eu preciso de dinheiro para pagar a conta.",
      options: [
        "Eu preciso de dinheiro para pagar a conta.",
        "Eu preciso de papel para escrever a palavra.",
        "Eu preciso de uma ideia para o jogo.",
        "Eu preciso de uma faca para cortar a laranja.",
      ],
      answer: "Eu preciso de dinheiro para pagar a conta.",
    },
    {
      type: "vocabBatch",
      title: "Relembrando",
      hint: "These animal words come from the first lessons of this unit.",
      recycle: true,
      items: [
        { pt: "o gato", en: "cat", partOfSpeech: ["noun"], gender: "m" },
        { pt: "o cão", en: "dog", partOfSpeech: ["noun"], gender: "m" },
        { pt: "o cavalo", en: "horse", partOfSpeech: ["noun"], gender: "m" },
        { pt: "o peixe", en: "fish", partOfSpeech: ["noun"], gender: "m" },
        { pt: "a vaca", en: "cow", partOfSpeech: ["noun"], gender: "f" },
      ],
    },
    {
      type: "wordbank",
      title: "Use it: build the sentence “The market is near my house.”",
      hint: "Start with O mercado and use perto da minha casa at the end.",
      source: "The market is near my house.",
      tokens: ["casa.", "O", "mercado", "fica", "perto", "da", "minha", "rua"],
      answer: "O mercado fica perto da minha casa.",
    },
  ],
};
