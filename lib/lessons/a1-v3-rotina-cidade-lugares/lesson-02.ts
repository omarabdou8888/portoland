import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "a1-v3-2-mais-verbos-essenciais",
  steps: [
    {
      type: "context",
      eyebrow: "Contexto",
      title: "No café com a turma",
      intro: "Read the dialogue. Notice the verbs for giving, knowing, receiving, and paying.",
      lines: [
        {
          speaker: "Ana",
          pt: "Lucas, você conhece o novo aluno? Ele vai se apresentar hoje.",
          en: "Lucas, do you know the new student? He is going to introduce himself today.",
        },
        {
          speaker: "Lucas",
          pt: "Ainda não. Mas eu posso apresentar você a ele. Ele parece ser muito legal.",
          en: "Not yet. But I can introduce you to him. He seems to be very nice.",
        },
        {
          speaker: "Ana",
          pt: "Ótimo! Você acha que ele vai conseguir falar português?",
          en: "Great! Do you think he will be able to speak Portuguese?",
        },
        {
          speaker: "Lucas",
          pt: "Acho que sim. Ele já sabe ler e está procurando um curso para ter mais confiança.",
          en: "I think so. He already knows how to read and is looking for a course to gain more confidence.",
        },
        {
          speaker: "Ana",
          pt: "Que bom. E o que pode acontecer depois? Ele vai receber um certificado?",
          en: "That's good. And what can happen afterwards? Will he receive a certificate?",
        },
        {
          speaker: "Garçom",
          pt: "Boa tarde! Posso servir alguma coisa? O café da mesa já está pronto.",
          en: "Good afternoon! Can I serve anything? The coffee for the table is ready.",
        },
        {
          speaker: "Lucas",
          pt: "Pode trazer dois cafés, por favor. Eu pago a conta.",
          en: "Can you bring two coffees, please? I'll pay the bill.",
        },
      ],
      note: "Observe: saber is to know a fact or how to do something; conhecer is to know a person or place.",
    },
    {
      type: "vocabBatch",
      title: "Dar, dever e passar",
      hint: "Saber can mean “to know a fact” or “to know how to do something”.",
      items: [
        { pt: "dar", en: "to give", partOfSpeech: ["verb"], ranks: [73] },
        { pt: "dever", en: "should, must; to owe", partOfSpeech: ["verb"], ranks: [80] },
        { pt: "passar", en: "to go through; to spend time", partOfSpeech: ["verb"], ranks: [81] },
        { pt: "saber", en: "to know (a fact or how to)", partOfSpeech: ["verb"], ranks: [82] },
        { pt: "conseguir", en: "to manage to, to be able to", partOfSpeech: ["verb"], ranks: [139] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Levar, deixar e conhecer",
      hint: "Levar is to take something somewhere; deixar is to leave something or let something happen.",
      items: [
        { pt: "levar", en: "to carry, to take away", partOfSpeech: ["verb"], ranks: [109] },
        { pt: "deixar", en: "to leave, to let, to allow", partOfSpeech: ["verb"], ranks: [111] },
        { pt: "conhecer", en: "to know (a person or place)", partOfSpeech: ["verb"], ranks: [157] },
        { pt: "apresentar", en: "to introduce, to present", partOfSpeech: ["verb"], ranks: [250] },
        { pt: "receber", en: "to receive", partOfSpeech: ["verb"], ranks: [252] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Criar, achar e acontecer",
      hint: "Achar is very common in Brazilian Portuguese for “to think” or “to suppose”.",
      items: [
        { pt: "criar", en: "to create", partOfSpeech: ["verb"], ranks: [244] },
        { pt: "tornar", en: "to become, to turn into", partOfSpeech: ["verb"], ranks: [170] },
        { pt: "achar", en: "to find; to think, to suppose", partOfSpeech: ["verb"], ranks: [261] },
        { pt: "acontecer", en: "to happen, to occur", partOfSpeech: ["verb"], ranks: [272] },
        { pt: "procurar", en: "to look for, to seek", partOfSpeech: ["verb"], ranks: [285] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Mostrar, esperar e servir",
      hint: "Esperar can mean “to wait” or “to hope”; pagar is to pay.",
      items: [
        { pt: "mostrar", en: "to show", partOfSpeech: ["verb"], ranks: [288] },
        { pt: "esperar", en: "to wait; to hope, to expect", partOfSpeech: ["verb"], ranks: [334] },
        { pt: "servir", en: "to serve", partOfSpeech: ["verb"], ranks: [340] },
        { pt: "pagar", en: "to pay", partOfSpeech: ["verb"], ranks: [341] },
        { pt: "ler", en: "to read", partOfSpeech: ["verb"], ranks: [367] },
      ],
    },
    {
      type: "fill",
      title: "Complete a frase sobre o café.",
      hint: "This verb means “to pay”.",
      sentence: "Eu ___ a conta do café.",
      options: ["pago", "devo", "mostro"],
      answer: "pago",
    },
    {
      type: "match",
      title: "Match each verb to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        { pt: "dar", en: "to give" },
        { pt: "saber", en: "to know (a fact)" },
        { pt: "conhecer", en: "to know (a person or place)" },
        { pt: "receber", en: "to receive" },
        { pt: "procurar", en: "to look for" },
        { pt: "pagar", en: "to pay" },
      ],
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "Eu conheço o novo aluno e vou apresentá-lo para a turma.",
      options: [
        "Eu conheço o novo aluno e vou apresentá-lo para a turma.",
        "Eu procuro o novo aluno e vou mostrar a escola para ele.",
        "Eu espero o novo aluno e vou ler o jornal com ele.",
        "Eu recebo o novo aluno e vou pagar o café para ele.",
      ],
      answer: "Eu conheço o novo aluno e vou apresentá-lo para a turma.",
    },
    {
      type: "vocabBatch",
      title: "Relembrando",
      hint: "These everyday verbs come from the previous lesson.",
      recycle: true,
      items: [
        { pt: "chegar", en: "to arrive", partOfSpeech: ["verb"] },
        { pt: "sair", en: "to leave", partOfSpeech: ["verb"] },
        { pt: "voltar", en: "to return", partOfSpeech: ["verb"] },
        { pt: "trazer", en: "to bring", partOfSpeech: ["verb"] },
        { pt: "precisar", en: "to need", partOfSpeech: ["verb"] },
      ],
    },
    {
      type: "wordbank",
      title: "Use it: build the sentence “I can pay the bill.”",
      hint: "Use consigo + the infinitive pagar.",
      source: "I can pay the bill.",
      tokens: ["conta.", "Eu", "consigo", "pagar", "a", "devo", "mostrar"],
      answer: "Eu consigo pagar a conta.",
    },
  ],
};
