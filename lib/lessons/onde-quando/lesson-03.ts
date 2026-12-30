import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "onde-quando-4-3",
  steps: [
    {
      type: "vocab",
      ranks: [133],
      pt: "hoje",
      en: "today",
      example: "Eu estou em casa hoje.",
      exampleEn: "I am at home today."
    },
    {
      type: "vocab",
      pt: "ontem",
      en: "yesterday",
      example: "Ontem eu falei com a Ana.",
      exampleEn: "Yesterday I talked with Ana."
    },
    {
      type: "vocab",
      pt: "amanhã",
      en: "tomorrow",
      example: "Amanhã eu vou ao trabalho.",
      exampleEn: "Tomorrow I'm going to work."
    },
    {
      type: "vocab",
      ranks: [96],
      pt: "sempre",
      en: "always",
      example: "Eu sempre bebo café.",
      exampleEn: "I always drink coffee."
    },
    {
      type: "vocab",
      ranks: [177],
      pt: "nunca",
      en: "never",
      example: "Eu nunca bebo leite.",
      exampleEn: "I never drink milk."
    },
    {
      type: "vocab",
      pt: "às vezes",
      en: "sometimes",
      example: "Às vezes a gente estuda em casa.",
      exampleEn: "Sometimes we study at home."
    },
    {
      type: "vocab",
      ranks: [70],
      pt: "já",
      en: "already; now",
      example: "Eu já estou em casa.",
      exampleEn: "I'm already at home."
    },
    {
      type: "vocab",
      ranks: [45],
      pt: "ainda",
      en: "still; yet",
      example: "Eu ainda não sei.",
      exampleEn: "I still don't know."
    },
    {
      type: "grammar",
      title: "Time and frequency: how often, and when",
      blocks: [
        {
          kind: "paragraph",
          text: "Adverbs tell you when something happens and how often. In Brazilian Portuguese, frequency words usually go right before the verb."
        },
        {
          kind: "ruleBox",
          items: [
            "Frequency before the verb: Eu sempre bebo café. · Eu nunca bebo leite. · Eu já estou em casa. · Eu ainda não sei.",
            "Time expressions can go at the start or the end: Hoje eu trabalho. = Eu trabalho hoje. · Amanhã eu vou ao trabalho.",
            "Às vezes (sometimes) often starts the sentence: Às vezes a gente estuda em casa.",
            "já = already / now · ainda = still / yet · ainda não = not yet."
          ]
        },
        {
          kind: "note",
          text: "You will hear ontem with past-tense verbs: Ontem eu falei com a Ana. = Yesterday I talked with Ana. Treat falei as a useful chunk for now; the past tense is the focus of A2."
        },
        {
          kind: "examples",
          items: [
            {
              pt: "Hoje eu estou em casa.",
              en: "Today I'm at home.",
              speak: "Hoje eu estou em casa."
            },
            {
              pt: "Amanhã eu vou ao trabalho.",
              en: "Tomorrow I'm going to work.",
              speak: "Amanhã eu vou ao trabalho."
            },
            {
              pt: "Eu sempre bebo café.",
              en: "I always drink coffee.",
              speak: "Eu sempre bebo café."
            },
            {
              pt: "Às vezes a gente estuda em casa.",
              en: "Sometimes we study at home.",
              speak: "Às vezes a gente estuda em casa."
            },
            {
              pt: "Eu ainda não sei.",
              en: "I still don't know.",
              speak: "Eu ainda não sei."
            }
          ]
        }
      ]
    },
    {
      type: "choice",
      title: "Which word means “sometimes”?",
      options: [
        "às vezes",
        "sempre",
        "nunca"
      ],
      answer: "às vezes"
    },
    {
      type: "choice",
      title: "Complete: “Eu ___ bebo café.” (I always drink coffee.)",
      options: [
        "sempre",
        "nunca",
        "ontem"
      ],
      answer: "sempre"
    },
    {
      type: "choice",
      title: "Which sentence means “I still don't know”?",
      options: [
        "Eu ainda não sei.",
        "Eu já sei.",
        "Eu nunca sei."
      ],
      answer: "Eu ainda não sei."
    },
    {
      type: "match",
      title: "Match each time word to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        {
          pt: "hoje",
          en: "today"
        },
        {
          pt: "amanhã",
          en: "tomorrow"
        },
        {
          pt: "sempre",
          en: "always"
        },
        {
          pt: "nunca",
          en: "never"
        },
        {
          pt: "às vezes",
          en: "sometimes"
        },
        {
          pt: "ainda",
          en: "still / yet"
        }
      ]
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Eu ___ bebo café.",
      options: [
        "sempre",
        "nunca",
        "já"
      ],
      answer: "sempre",
      hint: "Always."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "___ eu vou ao trabalho.",
      options: [
        "Amanhã",
        "Ontem",
        "Nunca"
      ],
      answer: "Amanhã",
      hint: "Tomorrow."
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "Às vezes a gente estuda em casa.",
      options: [
        "Às vezes a gente estuda em casa.",
        "A gente estuda em casa hoje.",
        "A gente nunca estuda em casa.",
        "A gente estuda em casa amanhã."
      ],
      answer: "Às vezes a gente estuda em casa."
    },
    {
      type: "wordbank",
      title: "Build the sentence: “I never drink coffee.”",
      hint: "Put nunca before the verb.",
      source: "I never drink coffee.",
      tokens: [
        "bebo",
        "sempre",
        "Eu",
        "nunca",
        "como",
        "café."
      ],
      answer: "Eu nunca bebo café."
    },
    {
      type: "type",
      title: "Translate into Portuguese: “I'm already at home.”",
      hint: "Já goes before the verb.",
      source: "I'm already at home.",
      placeholder: "Eu já ...",
      accept: [
        "eu ja estou em casa"
      ],
      answer: "Eu já estou em casa."
    }
  ]
};
