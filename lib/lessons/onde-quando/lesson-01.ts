import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "onde-quando-4-1",
  steps: [
    {
      type: "vocab",
      ranks: [4],
      pt: "em",
      en: "in, on, at",
      example: "Eu estou em casa.",
      exampleEn: "I am at home."
    },
    {
      type: "vocab",
      ranks: [2],
      pt: "de",
      en: "of, from",
      example: "Eu sou de São Paulo.",
      exampleEn: "I am from São Paulo."
    },
    {
      type: "vocab",
      pt: "a",
      en: "to, at",
      example: "Eu vou a São Paulo.",
      exampleEn: "I go to São Paulo."
    },
    {
      type: "vocab",
      ranks: [7],
      pt: "para",
      en: "to, for",
      example: "Este café é para você.",
      exampleEn: "This coffee is for you."
    },
    {
      type: "vocab",
      ranks: [8],
      pt: "por",
      en: "for, through, by",
      example: "Eu faço isso por você.",
      exampleEn: "I do this for you."
    },
    {
      type: "vocab",
      pt: "com",
      en: "with",
      example: "Eu falo com a Ana.",
      exampleEn: "I talk with Ana."
    },
    {
      type: "vocab",
      ranks: [86],
      pt: "sem",
      en: "without",
      example: "Um café sem açúcar.",
      exampleEn: "A coffee without sugar."
    },
    {
      type: "vocab",
      pt: "em cima de",
      en: "on top of",
      example: "O livro está em cima da mesa.",
      exampleEn: "The book is on top of the table."
    },
    {
      type: "grammar",
      title: "Core prepositions: em, de, a, para, por, com, sem",
      blocks: [
        {
          kind: "paragraph",
          text: "Prepositions connect words and show relationships like place, origin, destination, and company. Start with these seven; you will use them in almost every sentence."
        },
        {
          kind: "ruleBox",
          items: [
            "em = in, on, at — Eu estou em casa. · O livro está na mesa (later: em + a = na).",
            "de = of, from — Eu sou de São Paulo. · de also links a thing to what it is made of: uma mesa de madeira.",
            "a / para = to — A gente vai para casa. · Para also means “for”: Este café é para você.",
            "por = for, through, by — Eu faço isso por você. · com = with · sem = without."
          ]
        },
        {
          kind: "note",
          text: "Brazilian speech often prefers para over a for destinations: Vou para São Paulo is very common. Use em cima de for “on top of”. Remember: com is with, sem is without."
        },
        {
          kind: "examples",
          items: [
            {
              pt: "Eu sou de São Paulo.",
              en: "I'm from São Paulo.",
              speak: "Eu sou de São Paulo."
            },
            {
              pt: "Eu estou em casa.",
              en: "I'm at home.",
              speak: "Eu estou em casa."
            },
            {
              pt: "A gente vai para casa.",
              en: "We go home.",
              speak: "A gente vai para casa."
            },
            {
              pt: "Este livro é para você.",
              en: "This book is for you.",
              speak: "Este livro é para você."
            },
            {
              pt: "Um café sem açúcar, por favor.",
              en: "A coffee without sugar, please.",
              speak: "Um café sem açúcar, por favor."
            }
          ]
        }
      ]
    },
    {
      type: "choice",
      title: "Which preposition means “with”?",
      options: [
        "com",
        "sem",
        "para"
      ],
      answer: "com"
    },
    {
      type: "choice",
      title: "Complete: “Eu sou ___ São Paulo.” (I'm from São Paulo.)",
      options: [
        "de",
        "em",
        "para"
      ],
      answer: "de"
    },
    {
      type: "choice",
      title: "Which sentence means “This coffee is for you”?",
      options: [
        "Este café é para você.",
        "Este café é com você.",
        "Este café é de você."
      ],
      answer: "Este café é para você."
    },
    {
      type: "match",
      title: "Match each phrase to its meaning.",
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
          pt: "por favor",
          en: "please"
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
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "Um café com leite, por favor.",
      options: [
        "Um café com leite, por favor.",
        "Um café com açúcar, por favor.",
        "Um café sem açúcar, por favor.",
        "Um café sem leite, por favor."
      ],
      answer: "Um café com leite, por favor."
    },
    {
      type: "wordbank",
      title: "Build the sentence: “I'm from São Paulo.”",
      hint: "Use de for origin.",
      source: "I'm from São Paulo.",
      tokens: [
        "sou",
        "Eu",
        "Paulo.",
        "em",
        "São",
        "para",
        "de"
      ],
      answer: "Eu sou de São Paulo."
    },
    {
      type: "type",
      title: "Translate into Portuguese: “I'm at home.”",
      hint: "Use em for location.",
      source: "I'm at home.",
      placeholder: "Eu estou ...",
      accept: [
        "eu estou em casa"
      ],
      answer: "Eu estou em casa."
    }
  ]
};
