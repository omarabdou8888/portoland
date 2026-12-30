import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "a1-v3-3-tempo-numeros-quantidade",
  steps: [
    {
      type: "context",
      eyebrow: "Contexto",
      title: "Planejando o ano",
      intro: "Read the dialogue. Notice the words for time, numbers, and quantity.",
      lines: [
        {
          speaker: "Ana",
          pt: "Lucas, quantas vezes você viaja por ano?",
          en: "Lucas, how many times a year do you travel?",
        },
        {
          speaker: "Lucas",
          pt: "Eu viajo duas ou três vezes por ano. Quase sempre no fim do ano.",
          en: "I travel two or three times a year. Almost always at the end of the year.",
        },
        {
          speaker: "Ana",
          pt: "Que legal! E neste ano, você tem tempo para viajar em outra época?",
          en: "How cool! And this year, do you have time to travel at another time of year?",
        },
        {
          speaker: "Lucas",
          pt: "Tenho bastante tempo em maio. São cinco dias de férias. E você?",
          en: "I have plenty of time in May. It's five days of vacation. And you?",
        },
        {
          speaker: "Ana",
          pt: "Eu quero conhecer o futuro museu da cidade. Vários amigos meus já foram.",
          en: "I want to see the city's future museum. Several friends of mine have already gone.",
        },
        {
          speaker: "Lucas",
          pt: "Então vamos! No século passado, a cidade era pequena, mas agora está crescendo rápido.",
          en: "Then let's go! In the last century, the city was small, but now it is growing fast.",
        },
      ],
      note: "Observe: o ano, o dia, o tempo, a época, o futuro. Use “por ano”, “no fim do ano”, and “neste ano” to talk about time.",
    },
    {
      type: "vocabBatch",
      title: "O dia a dia e o tempo",
      hint: "A vez means “a time” or “a turn”; a época is a period or season.",
      items: [
        { pt: "a vez", en: "time, turn", partOfSpeech: ["noun"], gender: "f", ranks: [48] },
        { pt: "o dia", en: "day", partOfSpeech: ["noun"], gender: "m", ranks: [74] },
        { pt: "o tempo", en: "time; weather", partOfSpeech: ["noun"], gender: "m", ranks: [88] },
        { pt: "a época", en: "period, season, time", partOfSpeech: ["noun"], gender: "f", ranks: [363] },
        { pt: "o século", en: "century", partOfSpeech: ["noun"], gender: "m", ranks: [373] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Ano, futuro e medida",
      hint: "A volta is a return or a turn; a altura can mean height or a point in time.",
      items: [
        { pt: "o ano", en: "year", partOfSpeech: ["noun"], gender: "m", ranks: [72] },
        { pt: "o futuro", en: "future", partOfSpeech: ["noun"], gender: "m", ranks: [394] },
        { pt: "a volta", en: "return, turn", partOfSpeech: ["noun"], gender: "f", ranks: [329] },
        { pt: "a altura", en: "height; point in time", partOfSpeech: ["noun"], gender: "f", ranks: [331] },
        { pt: "a medida", en: "measure, measurement", partOfSpeech: ["noun"], gender: "f", ranks: [375] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Números",
      hint: "Practice the numbers aloud: dois, três, quatro, cinco, seis.",
      items: [
        { pt: "dois", en: "two", partOfSpeech: ["number"], ranks: [44] },
        { pt: "três", en: "three", partOfSpeech: ["number"], ranks: [115] },
        { pt: "quatro", en: "four", partOfSpeech: ["number"], ranks: [263] },
        { pt: "cinco", en: "five", partOfSpeech: ["number"], ranks: [325] },
        { pt: "seis", en: "six", partOfSpeech: ["number"], ranks: [485] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Quantidade e tempo",
      hint: "Quase means “almost”; bastante means “enough” or “quite a lot”.",
      items: [
        { pt: "mil", en: "thousand", partOfSpeech: ["number"], ranks: [254] },
        { pt: "tarde", en: "late; afternoon", partOfSpeech: ["adverb", "noun"], ranks: [336] },
        { pt: "quase", en: "almost", partOfSpeech: ["adverb"], ranks: [249] },
        { pt: "bastante", en: "enough; quite a lot", partOfSpeech: ["adverb", "adjective"], ranks: [476] },
        { pt: "vários", en: "various, several, many", partOfSpeech: ["adjective", "pronoun"], ranks: [255] },
      ],
    },
    {
      type: "fill",
      title: "Complete a frase sobre o ano.",
      hint: "Two comes after one.",
      sentence: "Eu viajo ___ vezes por ano: em maio e em dezembro.",
      options: ["duas", "três", "cinco"],
      answer: "duas",
    },
    {
      type: "match",
      title: "Match each word to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        { pt: "o ano", en: "year" },
        { pt: "o dia", en: "day" },
        { pt: "o tempo", en: "time; weather" },
        { pt: "o futuro", en: "future" },
        { pt: "quase", en: "almost" },
        { pt: "bastante", en: "enough; quite a lot" },
      ],
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "Eu tenho cinco dias de férias e quero viajar em maio.",
      options: [
        "Eu tenho cinco dias de férias e quero viajar em maio.",
        "Eu tenho três dias de férias e quero viajar em julho.",
        "Eu tenho dois dias de férias e quero voltar em dezembro.",
        "Eu tenho seis dias de férias e quero ficar em casa.",
      ],
      answer: "Eu tenho cinco dias de férias e quero viajar em maio.",
    },
    {
      type: "vocabBatch",
      title: "Relembrando",
      hint: "These verbs come from the previous lessons.",
      recycle: true,
      items: [
        { pt: "começar", en: "to begin, to start", partOfSpeech: ["verb"] },
        { pt: "acabar", en: "to finish, to end", partOfSpeech: ["verb"] },
        { pt: "continuar", en: "to continue", partOfSpeech: ["verb"] },
        { pt: "pensar", en: "to think", partOfSpeech: ["verb"] },
        { pt: "conhecer", en: "to know (a person or place)", partOfSpeech: ["verb"] },
      ],
    },
    {
      type: "wordbank",
      title: "Use it: build the sentence “I have five days of vacation.”",
      hint: "Start with Eu tenho and use de férias at the end.",
      source: "I have five days of vacation.",
      tokens: ["férias.", "Eu", "tenho", "cinco", "dias", "de", "três", "quase"],
      answer: "Eu tenho cinco dias de férias.",
    },
  ],
};
