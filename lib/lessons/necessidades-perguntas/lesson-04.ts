import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "necessidades-perguntas-3-4",
  steps: [
    {
      type: "vocab",
      ranks: [95],
      pt: "quem",
      en: "who",
      example: "Quem é ela?",
      exampleEn: "Who is she?"
    },
    {
      type: "vocab",
      pt: "o que",
      en: "what",
      example: "O que é isso?",
      exampleEn: "What is that?"
    },
    {
      type: "vocab",
      ranks: [84],
      pt: "onde",
      en: "where",
      example: "Onde você mora?",
      exampleEn: "Where do you live?"
    },
    {
      type: "vocab",
      ranks: [40],
      pt: "quando",
      en: "when",
      example: "Quando você vem?",
      exampleEn: "When are you coming?"
    },
    {
      type: "vocab",
      ranks: [55],
      pt: "como",
      en: "how",
      example: "Como você está?",
      exampleEn: "How are you?"
    },
    {
      type: "vocab",
      pt: "por que",
      en: "why",
      example: "Por que você estuda português?",
      exampleEn: "Why do you study Portuguese?"
    },
    {
      type: "vocab",
      ranks: [97],
      pt: "qual",
      en: "which; what (before a noun)",
      example: "Qual é o seu nome?",
      exampleEn: "What is your name?"
    },
    {
      type: "vocab",
      pt: "quanto",
      en: "how much (masculine)",
      example: "Quanto é o café?",
      exampleEn: "How much is the coffee?"
    },
    {
      type: "grammar",
      title: "Question words: ask for the information you need",
      blocks: [
        {
          kind: "paragraph",
          text: "Question words go at the start of the question, followed by the verb and then the subject. In Brazilian Portuguese, the subject often comes after the verb."
        },
        {
          kind: "ruleBox",
          items: [
            "quem = who · o que = what · onde = where · quando = when",
            "como = how · por que = why · qual = which · quanto / quanta = how much / how many",
            "Onde você mora? · Quando a gente vai? · O que você quer? · Qual é o seu nome?",
            "Use por que (two words) for “why?” in a question. Porque (one word) means “because”."
          ]
        },
        {
          kind: "note",
          text: "Qual is used before a noun when you ask “which” or ask for a name: Qual é o seu nome? = What is your name? Quanto changes to quanta before a feminine noun: Quantas pessoas? = How many people?"
        },
        {
          kind: "examples",
          items: [
            {
              pt: "Onde você mora?",
              en: "Where do you live?",
              speak: "Onde você mora?"
            },
            {
              pt: "O que você quer?",
              en: "What do you want?",
              speak: "O que você quer?"
            },
            {
              pt: "Quando a gente vai?",
              en: "When are we going?",
              speak: "Quando a gente vai?"
            },
            {
              pt: "Quem é a Ana?",
              en: "Who is Ana?",
              speak: "Quem é a Ana?"
            },
            {
              pt: "Por que você quer aprender?",
              en: "Why do you want to learn?",
              speak: "Por que você quer aprender?"
            }
          ]
        }
      ]
    },
    {
      type: "choice",
      title: "Which question word means “where”?",
      options: [
        "onde",
        "quem",
        "quando"
      ],
      answer: "onde"
    },
    {
      type: "choice",
      title: "Complete: “___ é o seu nome?”",
      options: [
        "Qual",
        "Onde",
        "Quem"
      ],
      answer: "Qual"
    },
    {
      type: "choice",
      title: "Which sentence means “Why do you study Portuguese?”",
      options: [
        "Por que você estuda português?",
        "Porque você estuda português.",
        "Quando você estuda português?"
      ],
      answer: "Por que você estuda português?"
    },
    {
      type: "match",
      title: "Match each question word to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        {
          pt: "quem",
          en: "who"
        },
        {
          pt: "o que",
          en: "what"
        },
        {
          pt: "onde",
          en: "where"
        },
        {
          pt: "quando",
          en: "when"
        },
        {
          pt: "como",
          en: "how"
        },
        {
          pt: "por que",
          en: "why"
        }
      ]
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "___ você mora?",
      options: [
        "Onde",
        "Quando",
        "Quem"
      ],
      answer: "Onde"
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "___ é o café?",
      options: [
        "Quanto",
        "Como",
        "Qual"
      ],
      answer: "Quanto",
      hint: "Ask about the price."
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "Quando você vem?",
      options: [
        "Quando você vem?",
        "Onde você vem?",
        "Como você vem?",
        "Quando você vai?"
      ],
      answer: "Quando você vem?"
    },
    {
      type: "wordbank",
      title: "Build the sentence: “Where do you live?”",
      hint: "Start with the question word onde.",
      source: "Where do you live?",
      tokens: [
        "Onde",
        "mora?",
        "você",
        "quando",
        "Quem"
      ],
      answer: "Onde você mora?"
    },
    {
      type: "type",
      title: "Translate into Portuguese: “What is your name?”",
      hint: "Use qual before o seu nome.",
      source: "What is your name?",
      placeholder: "Qual é ...",
      accept: [
        "qual e o seu nome"
      ],
      answer: "Qual é o seu nome?"
    }
  ]
};
