import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "onde-quando-4-2",
  steps: [
    {
      type: "vocab",
      pt: "do",
      en: "of / from the (masculine)",
      example: "Eu sou do Brasil.",
      exampleEn: "I'm from Brazil."
    },
    {
      type: "vocab",
      pt: "da",
      en: "of / from the (feminine)",
      example: "Eu sou da Bahia.",
      exampleEn: "I'm from Bahia."
    },
    {
      type: "vocab",
      pt: "no",
      en: "in / on / at the (masculine)",
      example: "Eu estou no trabalho.",
      exampleEn: "I'm at work."
    },
    {
      type: "vocab",
      pt: "na",
      en: "in / on / at the (feminine)",
      example: "A gente está na cidade.",
      exampleEn: "We are in the city."
    },
    {
      type: "vocab",
      pt: "ao",
      en: "to the (masculine)",
      example: "Eu vou ao trabalho.",
      exampleEn: "I go to work."
    },
    {
      type: "vocab",
      pt: "à",
      en: "to the (feminine)",
      example: "Eu vou à loja.",
      exampleEn: "I go to the store."
    },
    {
      type: "vocab",
      pt: "pela",
      en: "through / by the (feminine)",
      example: "Eu vou pela cidade.",
      exampleEn: "I go through the city."
    },
    {
      type: "vocab",
      pt: "dos",
      en: "of / from the (masculine plural)",
      example: "Eu gosto dos livros.",
      exampleEn: "I like the books."
    },
    {
      type: "grammar",
      title: "Contractions: preposition + article",
      blocks: [
        {
          kind: "paragraph",
          text: "Portuguese loves to join prepositions with the articles o, a, os, as. These contractions are not optional in normal speech — learn them as single words."
        },
        {
          kind: "ruleBox",
          items: [
            "de + o / a / os / as → do / da / dos / das — do Brasil, da Bahia, dos livros, das cidades",
            "em + o / a / os / as → no / na / nos / nas — no trabalho, na cidade, nos livros, nas cidades",
            "a + o / a / os / as → ao / à / aos / às — ao trabalho, à loja, aos amigos, às vezes",
            "por + o / a / os / as → pelo / pela / pelos / pelas — pelo caminho, pela cidade"
          ]
        },
        {
          kind: "note",
          text: "Watch the accent on à (a + a): Eu vou à loja. Without the accent, a is just the preposition; with it, the feminine article a is hiding inside."
        },
        {
          kind: "examples",
          items: [
            {
              pt: "Eu sou do Brasil.",
              en: "I'm from Brazil.",
              speak: "Eu sou do Brasil."
            },
            {
              pt: "Eu estou no trabalho.",
              en: "I'm at work.",
              speak: "Eu estou no trabalho."
            },
            {
              pt: "A gente está na cidade.",
              en: "We are in the city.",
              speak: "A gente está na cidade."
            },
            {
              pt: "Eu vou ao trabalho.",
              en: "I go to work.",
              speak: "Eu vou ao trabalho."
            },
            {
              pt: "Eu vou à loja.",
              en: "I go to the store.",
              speak: "Eu vou à loja."
            }
          ]
        }
      ]
    },
    {
      type: "choice",
      title: "Which is the correct contraction of “de + o”?",
      options: [
        "do",
        "no",
        "ao"
      ],
      answer: "do"
    },
    {
      type: "choice",
      title: "Complete: “Eu estou ___ trabalho.” (at work)",
      options: [
        "no",
        "na",
        "do"
      ],
      answer: "no",
      hint: "Trabalho is masculine."
    },
    {
      type: "choice",
      title: "Which sentence means “I go to the store” (loja is feminine)?",
      options: [
        "Eu vou à loja.",
        "Eu vou ao loja.",
        "Eu vou no loja."
      ],
      answer: "Eu vou à loja."
    },
    {
      type: "match",
      title: "Match each contraction phrase to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        {
          pt: "do Brasil",
          en: "from Brazil"
        },
        {
          pt: "no trabalho",
          en: "at work"
        },
        {
          pt: "na cidade",
          en: "in the city"
        },
        {
          pt: "ao trabalho",
          en: "to work"
        },
        {
          pt: "à loja",
          en: "to the store"
        },
        {
          pt: "dos livros",
          en: "of the books"
        }
      ]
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
      hint: "Brasil is masculine."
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
      hint: "Cidade is feminine; use em + a."
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "Eu vou ao trabalho.",
      options: [
        "Eu vou ao trabalho.",
        "Eu vou à loja.",
        "Eu estou no trabalho.",
        "Eu vou pela cidade."
      ],
      answer: "Eu vou ao trabalho."
    },
    {
      type: "wordbank",
      title: "Build the sentence: “I'm from Brazil.”",
      hint: "Use de + o = do.",
      source: "I'm from Brazil.",
      tokens: [
        "sou",
        "no",
        "Eu",
        "da",
        "Brasil.",
        "do"
      ],
      answer: "Eu sou do Brasil."
    },
    {
      type: "type",
      title: "Translate into Portuguese: “I'm at work.”",
      hint: "Use em + o = no.",
      source: "I'm at work.",
      placeholder: "Eu estou ...",
      accept: [
        "eu estou no trabalho"
      ],
      answer: "Eu estou no trabalho."
    }
  ]
};
