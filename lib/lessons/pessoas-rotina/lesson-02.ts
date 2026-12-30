import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "pessoas-rotina-2-2",
  steps: [
    {
      type: "vocab",
      ranks: [124],
      pt: "falar",
      en: "to speak, to talk",
      example: "Eu falo português.",
      exampleEn: "I speak Portuguese."
    },
    {
      type: "vocab",
      pt: "morar",
      en: "to live",
      example: "A gente mora em São Paulo.",
      exampleEn: "We live in São Paulo."
    },
    {
      type: "vocab",
      ranks: [243],
      pt: "trabalhar",
      en: "to work",
      example: "Eu trabalho em casa.",
      exampleEn: "I work at home."
    },
    {
      type: "vocab",
      ranks: [470],
      pt: "estudar",
      en: "to study",
      example: "A Ana estuda português.",
      exampleEn: "Ana studies Portuguese."
    },
    {
      type: "vocab",
      pt: "gostar de",
      en: "to like",
      example: "Eu gosto de café.",
      exampleEn: "I like coffee."
    },
    {
      type: "vocab",
      pt: "precisar de",
      en: "to need",
      example: "A gente precisa de água.",
      exampleEn: "We need water."
    },
    {
      type: "vocab",
      pt: "comprar",
      en: "to buy",
      example: "Eu compro um café.",
      exampleEn: "I buy a coffee."
    },
    {
      type: "vocab",
      ranks: [268],
      pt: "usar",
      en: "to use",
      example: "A gente usa o livro.",
      exampleEn: "We use the book."
    },
    {
      type: "grammar",
      title: "Regular -ar verbs in the present",
      blocks: [
        {
          kind: "paragraph",
          text: "Regular -ar verbs follow the same pattern. Take off -ar and add the ending that matches who does the action."
        },
        {
          kind: "ruleBox",
          items: [
            "falar: eu falo · você / ele / ela / a gente fala · nós falamos · vocês / eles / elas falam",
            "trabalhar: eu trabalho · você / ele / ela / a gente trabalha · nós trabalhamos · vocês / eles / elas trabalham",
            "A gente uses the same ending as ele, ela, and você: A gente mora aqui. Not “A gente moramos”.",
            "Gostar and precisar usually keep de after the verb: Eu gosto de café. A gente precisa de água."
          ]
        },
        {
          kind: "note",
          text: "Because the ending often shows who is speaking, the pronoun can be left out: Trabalho em casa. = I work at home."
        },
        {
          kind: "examples",
          items: [
            {
              pt: "Eu falo português.",
              en: "I speak Portuguese.",
              speak: "Eu falo português."
            },
            {
              pt: "Você mora aqui?",
              en: "Do you live here?",
              speak: "Você mora aqui?"
            },
            {
              pt: "A gente estuda português.",
              en: "We study Portuguese.",
              speak: "A gente estuda português."
            },
            {
              pt: "Eles compram café.",
              en: "They buy coffee.",
              speak: "Eles compram café."
            },
            {
              pt: "Eu gosto de café.",
              en: "I like coffee.",
              speak: "Eu gosto de café."
            }
          ]
        }
      ]
    },
    {
      type: "choice",
      title: "Complete: “Eu ___ português.”",
      options: [
        "falo",
        "fala",
        "falamos"
      ],
      answer: "falo"
    },
    {
      type: "choice",
      title: "Which sentence is correct?",
      options: [
        "A gente mora em casa.",
        "A gente moramos em casa.",
        "A gente moram em casa."
      ],
      answer: "A gente mora em casa."
    },
    {
      type: "choice",
      title: "What does “A gente precisa de água.” mean?",
      options: [
        "We need water.",
        "We buy water.",
        "We like water."
      ],
      answer: "We need water."
    },
    {
      type: "match",
      title: "Match each verb form to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        {
          pt: "eu falo",
          en: "I speak"
        },
        {
          pt: "você fala",
          en: "you speak"
        },
        {
          pt: "a gente mora",
          en: "we live"
        },
        {
          pt: "nós trabalhamos",
          en: "we work"
        },
        {
          pt: "eles estudam",
          en: "they study"
        },
        {
          pt: "ela compra",
          en: "she buys"
        }
      ]
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "A Ana ___ português.",
      options: [
        "estuda",
        "estudo",
        "estudam"
      ],
      answer: "estuda",
      hint: "Ana = ela."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Nós ___ em casa.",
      options: [
        "trabalhamos",
        "trabalha",
        "trabalho"
      ],
      answer: "trabalhamos",
      hint: "The nós ending is -amos."
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "A gente estuda português.",
      options: [
        "A gente estuda português.",
        "A gente estuda espanhol.",
        "A gente estuda em casa.",
        "Nós estudamos português."
      ],
      answer: "A gente estuda português."
    },
    {
      type: "wordbank",
      title: "Build the sentence: “I like coffee.”",
      hint: "Gostar needs de before the thing you like.",
      source: "I like coffee.",
      tokens: [
        "café.",
        "Eu",
        "gosto",
        "preciso",
        "gosta",
        "de"
      ],
      answer: "Eu gosto de café."
    },
    {
      type: "type",
      title: "Translate into Portuguese: “We study Portuguese.”",
      hint: "Use a gente + the ela/ele/você verb form. Nós also works.",
      source: "We study Portuguese.",
      placeholder: "A gente ...",
      accept: [
        "a gente estuda portugues",
        "nos estudamos portugues"
      ],
      answer: "A gente estuda português."
    }
  ]
};
