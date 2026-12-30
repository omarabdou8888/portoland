import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "a1-v2-3-comida-e-bebida",
  steps: [
    {
      type: "context",
      eyebrow: "Contexto",
      title: "No café da manhã",
      intro: "Read the dialogue. Notice the words for food and drink on the table.",
      lines: [
        {
          speaker: "Ana",
          pt: "Bom dia, Lucas! O que você quer no café da manhã?",
          en: "Good morning, Lucas! What do you want for breakfast?",
        },
        {
          speaker: "Lucas",
          pt: "Bom dia! Quero pão, ovo e uma fruta. E você?",
          en: "Good morning! I want bread, egg, and a fruit. And you?",
        },
        {
          speaker: "Ana",
          pt: "Vou tomar café com leite. Você quer açúcar?",
          en: "I'm going to have coffee with milk. Do you want sugar?",
        },
        {
          speaker: "Lucas",
          pt: "Não, obrigado. E no almoço? Tem carne com arroz?",
          en: "No, thanks. And for lunch? Is there meat with rice?",
        },
        {
          speaker: "Ana",
          pt: "Tem sim. Também temos milho, sal e uma fruta de sobremesa.",
          en: "Yes, there is. We also have corn, salt, and a fruit for dessert.",
        },
      ],
      note: "Observe: o pão, o ovo, o café, o leite, a água, o arroz, a carne. Food words can be masculine or feminine: o pão, a carne, a água.",
    },
    {
      type: "vocabBatch",
      title: "Bebidas",
      hint: "Notice the articles: a água, o café, o leite, o vinho. Chá is used without an article here.",
      items: [
        { pt: "a água", en: "water", partOfSpeech: ["noun"], gender: "f", ranks: [415] },
        { pt: "o café", en: "coffee", partOfSpeech: ["noun"], gender: "m", ranks: [418] },
        { pt: "o leite", en: "milk", partOfSpeech: ["noun"], gender: "m", ranks: [417] },
        { pt: "o vinho", en: "wine", partOfSpeech: ["noun"], gender: "m", ranks: [419] },
        { pt: "chá", en: "tea", partOfSpeech: ["noun"], gender: "m", ranks: [435] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Básicos da cozinha",
      hint: "O pão and o ovo are everyday breakfast words.",
      items: [
        { pt: "o pão", en: "bread", partOfSpeech: ["noun"], gender: "m", ranks: [421] },
        { pt: "o ovo", en: "egg", partOfSpeech: ["noun"], gender: "m", ranks: [420] },
        { pt: "a carne", en: "meat", partOfSpeech: ["noun"], gender: "f", ranks: [416] },
        { pt: "o sal", en: "salt", partOfSpeech: ["noun"], gender: "m", ranks: [423] },
        { pt: "açúcar", en: "sugar", partOfSpeech: ["noun"], gender: "m", ranks: [424] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Grãos e farinhas",
      hint: "These ingredients are common in a Brazilian kitchen.",
      items: [
        { pt: "o arroz", en: "rice", partOfSpeech: ["noun"], gender: "m", ranks: [430] },
        { pt: "o milho", en: "corn", partOfSpeech: ["noun"], gender: "m", ranks: [422] },
        { pt: "o trigo", en: "wheat", partOfSpeech: ["noun"], gender: "m", ranks: [428] },
        { pt: "a farinha", en: "flour", partOfSpeech: ["noun"], gender: "f", ranks: [434] },
        { pt: "o grão", en: "grain, bean", partOfSpeech: ["noun"], gender: "m", ranks: [432] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Na feira e na cozinha",
      hint: "Here, o porco and a galinha are foods: pork and chicken.",
      items: [
        { pt: "óleo", en: "oil", partOfSpeech: ["noun"], gender: "m", ranks: [429] },
        { pt: "a erva", en: "herb", partOfSpeech: ["noun"], gender: "f", ranks: [431] },
        { pt: "o porco", en: "pork", partOfSpeech: ["noun"], gender: "m", ranks: [425] },
        { pt: "a galinha", en: "chicken (meat)", partOfSpeech: ["noun"], gender: "f", ranks: [433] },
        { pt: "fruta", en: "fruit", partOfSpeech: ["noun"], gender: "f", ranks: [427] },
      ],
    },
    {
      type: "fill",
      title: "Complete the breakfast sentence.",
      hint: "This is a common hot drink with milk.",
      sentence: "No café da manhã, eu bebo ___ com leite.",
      options: ["café", "arroz", "sal"],
      answer: "café",
    },
    {
      type: "match",
      title: "Match each food or drink to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        { pt: "o pão", en: "bread" },
        { pt: "o leite", en: "milk" },
        { pt: "o ovo", en: "egg" },
        { pt: "a água", en: "water" },
        { pt: "o arroz", en: "rice" },
        { pt: "o vinho", en: "wine" },
      ],
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "Eu como pão com ovo no café da manhã.",
      options: [
        "Eu como pão com ovo no café da manhã.",
        "Eu como arroz com carne no almoço.",
        "Eu bebo café com leite à noite.",
        "Eu bebo chá com açúcar de manhã.",
      ],
      answer: "Eu como pão com ovo no café da manhã.",
    },
    {
      type: "vocabBatch",
      title: "Relembrando",
      hint: "These words come from the previous lessons.",
      recycle: true,
      items: [
        { pt: "a vaca", en: "cow", partOfSpeech: ["noun"], gender: "f" },
        { pt: "o gato", en: "cat", partOfSpeech: ["noun"], gender: "m" },
        { pt: "o peixe", en: "fish", partOfSpeech: ["noun"], gender: "m" },
        { pt: "o campo", en: "field, countryside", partOfSpeech: ["noun"], gender: "m" },
        { pt: "o rio", en: "river", partOfSpeech: ["noun"], gender: "m" },
      ],
    },
    {
      type: "wordbank",
      title: "Use it: build the sentence “I drink coffee with milk.”",
      hint: "Start with Eu and use com to join café and leite.",
      source: "I drink coffee with milk.",
      tokens: ["leite.", "Eu", "bebo", "café", "com", "chá", "açúcar"],
      answer: "Eu bebo café com leite.",
    },
  ],
};
