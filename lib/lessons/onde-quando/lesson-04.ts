import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "onde-quando-4-4",
  steps: [
    {
      type: "match",
      title: "Review: match each phrase to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        {
          pt: "em casa",
          en: "at home"
        },
        {
          pt: "de São Paulo",
          en: "from São Paulo"
        },
        {
          pt: "para você",
          en: "for you"
        },
        {
          pt: "com leite",
          en: "with milk"
        },
        {
          pt: "sem açúcar",
          en: "without sugar"
        },
        {
          pt: "do Brasil",
          en: "from Brazil"
        },
        {
          pt: "no trabalho",
          en: "at work"
        },
        {
          pt: "às vezes",
          en: "sometimes"
        }
      ]
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Um café ___ açúcar, por favor.",
      options: [
        "sem",
        "com",
        "para"
      ],
      answer: "sem",
      hint: "Without sugar."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Este livro é ___ você.",
      options: [
        "para",
        "em",
        "de"
      ],
      answer: "para",
      hint: "For you."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Eu sou ___ Brasil.",
      options: [
        "do",
        "da",
        "no"
      ],
      answer: "do",
      hint: "Use de + o."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "A gente está ___ cidade.",
      options: [
        "na",
        "no",
        "da"
      ],
      answer: "na",
      hint: "Use em + a."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Eu vou ___ trabalho.",
      options: [
        "ao",
        "à",
        "do"
      ],
      answer: "ao",
      hint: "Use a + o."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Eu vou ___ loja.",
      options: [
        "à",
        "ao",
        "no"
      ],
      answer: "à",
      hint: "Use a + a."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Eu gosto ___ livros.",
      options: [
        "dos",
        "das",
        "no"
      ],
      answer: "dos",
      hint: "Use de + os."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Eu ___ bebo café.",
      options: [
        "sempre",
        "nunca",
        "ontem"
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
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Eu ___ não sei.",
      options: [
        "ainda",
        "já",
        "nunca"
      ],
      answer: "ainda",
      hint: "Still / yet."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Eu estou ___ casa.",
      options: [
        "em",
        "de",
        "para"
      ],
      answer: "em",
      hint: "At home."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "A gente vai ___ casa.",
      options: [
        "para",
        "em",
        "de"
      ],
      answer: "para",
      hint: "Destination: to / for."
    },
    {
      type: "choice",
      title: "Which contraction means “in / at the” with a feminine noun?",
      options: [
        "na",
        "no",
        "da"
      ],
      answer: "na"
    },
    {
      type: "choice",
      title: "Which word means “never”?",
      options: [
        "nunca",
        "sempre",
        "ainda"
      ],
      answer: "nunca"
    },
    {
      type: "choice",
      title: "What does “Eu já estou em casa.” mean?",
      options: [
        "I'm already at home.",
        "I'm still at home.",
        "I never go home."
      ],
      answer: "I'm already at home."
    },
    {
      type: "choice",
      title: "Which sentence is correct for “I'm from Brazil”?",
      options: [
        "Eu sou do Brasil.",
        "Eu sou no Brasil.",
        "Eu sou ao Brasil."
      ],
      answer: "Eu sou do Brasil."
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "Amanhã eu vou ao trabalho.",
      options: [
        "Amanhã eu vou ao trabalho.",
        "Hoje eu estou no trabalho.",
        "Amanhã eu vou à loja.",
        "Ontem eu falei com a Ana."
      ],
      answer: "Amanhã eu vou ao trabalho."
    },
    {
      type: "wordbank",
      title: "Build the sentence: “I work at the store.”",
      hint: "Use em + a = na.",
      source: "I work at the store.",
      tokens: [
        "na",
        "loja.",
        "Eu",
        "no",
        "sou",
        "trabalho"
      ],
      answer: "Eu trabalho na loja."
    },
    {
      type: "type",
      title: "Translate into Portuguese: “I'm from Brazil.”",
      hint: "Use de + o = do.",
      source: "I'm from Brazil.",
      placeholder: "Eu sou ...",
      accept: [
        "eu sou do brasil"
      ],
      answer: "Eu sou do Brasil."
    }
  ]
};
