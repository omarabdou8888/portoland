import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "a1-v2-5-frutas-sabores-e-temperos",
  steps: [
    {
      type: "context",
      eyebrow: "Contexto",
      title: "Na feira",
      intro: "Read the dialogue. Notice the words for fruit, sweets, and seasonings.",
      lines: [
        {
          speaker: "Ana",
          pt: "Olha que uvas bonitas! Vamos levar uvas e bananas?",
          en: "Look how nice the grapes are! Shall we take grapes and bananas?",
        },
        {
          speaker: "Lucas",
          pt: "Vamos. Também preciso de coco, cebola e alho.",
          en: "Let's. I also need coconut, onion, and garlic.",
        },
        {
          speaker: "Ana",
          pt: "Para o almoço, tem queijo, manteiga e bacalhau?",
          en: "For lunch, is there cheese, butter, and codfish?",
        },
        {
          speaker: "Lucas",
          pt: "Tem sim. Aqui também tem suco, azeite e pimenta.",
          en: "Yes, there is. Here there is also juice, olive oil, and pepper.",
        },
        {
          speaker: "Ana",
          pt: "E para o jantar: sopa com couve e um pouco de azeite?",
          en: "And for dinner: soup with collard greens and a little olive oil?",
        },
        {
          speaker: "Lucas",
          pt: "Boa ideia! E de sobremesa, bolo de chocolate?",
          en: "Good idea! And for dessert, chocolate cake?",
        },
        {
          speaker: "Ana",
          pt: "Perfeito! Vamos pagar?",
          en: "Perfect! Shall we pay?",
        },
      ],
      note: "Observe: as uvas, a banana, o coco, o queijo, a manteiga, o bolo, o mel, a sopa, o chocolate. Some food names are plural, like as uvas.",
    },
    {
      type: "vocabBatch",
      title: "Frutas e doces",
      hint: "As uvas is plural; a banana, o coco, o bolo, and o mel are singular.",
      items: [
        { pt: "as uvas", en: "grapes", partOfSpeech: ["noun"], gender: "f", ranks: [445] },
        { pt: "a banana", en: "banana", partOfSpeech: ["noun"], gender: "f", ranks: [449] },
        { pt: "o coco", en: "coconut", partOfSpeech: ["noun"], gender: "m", ranks: [459] },
        { pt: "o bolo", en: "cake", partOfSpeech: ["noun"], gender: "m", ranks: [443] },
        { pt: "o mel", en: "honey", partOfSpeech: ["noun"], gender: "m", ranks: [444] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Na mesa e na sopa",
      hint: "O queijo and a manteiga are common at breakfast; o bacalhau is a fish.",
      items: [
        { pt: "o queijo", en: "cheese", partOfSpeech: ["noun"], gender: "m", ranks: [441] },
        { pt: "a manteiga", en: "butter", partOfSpeech: ["noun"], gender: "f", ranks: [447] },
        { pt: "o cereal", en: "cereal", partOfSpeech: ["noun"], gender: "m", ranks: [451] },
        { pt: "a sopa", en: "soup", partOfSpeech: ["noun"], gender: "f", ranks: [446] },
        { pt: "o bacalhau", en: "codfish", partOfSpeech: ["noun"], gender: "m", ranks: [448] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Temperos e sabores",
      hint: "These seasonings add flavor to Brazilian dishes.",
      items: [
        { pt: "azeite", en: "olive oil", partOfSpeech: ["noun"], gender: "m", ranks: [442] },
        { pt: "a pimenta", en: "pepper", partOfSpeech: ["noun"], gender: "f", ranks: [455] },
        { pt: "a canela", en: "cinnamon", partOfSpeech: ["noun"], gender: "f", ranks: [456] },
        { pt: "a cebola", en: "onion", partOfSpeech: ["noun"], gender: "f", ranks: [457] },
        { pt: "alho", en: "garlic", partOfSpeech: ["noun"], gender: "m", ranks: [458] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Para beliscar e beber",
      hint: "Couve is collard greens, a common leafy green in Brazil.",
      items: [
        { pt: "chocolate", en: "chocolate", partOfSpeech: ["noun"], gender: "m", ranks: [450] },
        { pt: "azeitona", en: "olive", partOfSpeech: ["noun"], gender: "f", ranks: [452] },
        { pt: "couve", en: "collard greens, kale", partOfSpeech: ["noun"], gender: "f", ranks: [453] },
        { pt: "suco", en: "juice", partOfSpeech: ["noun"], gender: "m", ranks: [454] },
        { pt: "álcool", en: "alcohol", partOfSpeech: ["noun"], gender: "m", ranks: [426] },
      ],
    },
    {
      type: "fill",
      title: "Complete the sentence about grapes.",
      hint: "This drink is made from grapes.",
      sentence: "O ___ é feito de uvas.",
      options: ["vinho", "leite", "suco"],
      answer: "vinho",
    },
    {
      type: "match",
      title: "Match each food word to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        { pt: "as uvas", en: "grapes" },
        { pt: "a banana", en: "banana" },
        { pt: "o queijo", en: "cheese" },
        { pt: "a manteiga", en: "butter" },
        { pt: "a cebola", en: "onion" },
        { pt: "alho", en: "garlic" },
      ],
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "Eu gosto de suco de laranja no café da manhã.",
      options: [
        "Eu gosto de suco de laranja no café da manhã.",
        "Eu gosto de sopa de couve no jantar.",
        "Eu gosto de bolo de chocolate de sobremesa.",
        "Eu gosto de pão com queijo no café da manhã.",
      ],
      answer: "Eu gosto de suco de laranja no café da manhã.",
    },
    {
      type: "vocabBatch",
      title: "Relembrando",
      hint: "These breakfast words come from the previous lessons.",
      recycle: true,
      items: [
        { pt: "a água", en: "water", partOfSpeech: ["noun"], gender: "f" },
        { pt: "o café", en: "coffee", partOfSpeech: ["noun"], gender: "m" },
        { pt: "o leite", en: "milk", partOfSpeech: ["noun"], gender: "m" },
        { pt: "o pão", en: "bread", partOfSpeech: ["noun"], gender: "m" },
        { pt: "o ovo", en: "egg", partOfSpeech: ["noun"], gender: "m" },
      ],
    },
    {
      type: "wordbank",
      title: "Use it: build the sentence “The chocolate cake is very good.”",
      hint: "Start with O bolo de chocolate and use muito bom at the end.",
      source: "The chocolate cake is very good.",
      tokens: ["bom.", "O", "bolo", "de", "chocolate", "é", "muito", "doce"],
      answer: "O bolo de chocolate é muito bom.",
    },
  ],
};
