import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "pessoas-rotina-2-4",
  steps: [
    {
      type: "vocab",
      ranks: [60],
      pt: "este",
      en: "this (masculine, near me)",
      example: "Este café está bom.",
      exampleEn: "This coffee is good."
    },
    {
      type: "vocab",
      pt: "esta",
      en: "this (feminine, near me)",
      example: "Esta cidade é bonita.",
      exampleEn: "This city is beautiful."
    },
    {
      type: "vocab",
      ranks: [63],
      pt: "esse",
      en: "this / that (masculine, near you)",
      example: "Esse livro é novo.",
      exampleEn: "This book is new."
    },
    {
      type: "vocab",
      pt: "essa",
      en: "this / that (feminine, near you)",
      example: "Essa mesa é pequena.",
      exampleEn: "This table is small."
    },
    {
      type: "vocab",
      ranks: [76],
      pt: "aquele",
      en: "that (masculine, over there)",
      example: "Aquele café é caro.",
      exampleEn: "That coffee over there is expensive."
    },
    {
      type: "vocab",
      pt: "aquela",
      en: "that (feminine, over there)",
      example: "Aquela cidade é bonita.",
      exampleEn: "That city over there is beautiful."
    },
    {
      type: "vocab",
      ranks: [46],
      pt: "isso",
      en: "that / this (unnamed thing)",
      example: "Isso é bom.",
      exampleEn: "That's good."
    },
    {
      type: "vocab",
      ranks: [152],
      pt: "isto",
      en: "this (unnamed thing, more formal)",
      example: "Isto é um livro.",
      exampleEn: "This is a book."
    },
    {
      type: "grammar",
      title: "Demonstratives: this, that, and that over there",
      blocks: [
        {
          kind: "paragraph",
          text: "Demonstratives point to people and things. They agree with the noun in gender and number."
        },
        {
          kind: "ruleBox",
          items: [
            "Near me: este (masc.) / esta (fem.) — este café, esta mesa",
            "Near you / general: esse (masc.) / essa (fem.) — esse livro, essa cidade",
            "Over there: aquele (masc.) / aquela (fem.) — aquele país, aquela loja",
            "Plurals: estes / estas · esses / essas · aqueles / aquelas"
          ]
        },
        {
          kind: "note",
          text: "In everyday Brazilian speech, esse/essa often does the job of both “this” and “that”. Este/esta still appear in writing and more careful speech. For an unnamed thing or idea, use isso: Isso é bom. = That's good."
        },
        {
          kind: "examples",
          items: [
            {
              pt: "Este café está bom.",
              en: "This coffee is good.",
              speak: "Este café está bom."
            },
            {
              pt: "Essa cidade é bonita.",
              en: "This city is beautiful.",
              speak: "Essa cidade é bonita."
            },
            {
              pt: "Aquele país é grande.",
              en: "That country over there is big.",
              speak: "Aquele país é grande."
            },
            {
              pt: "Aquela água está boa.",
              en: "That water over there is good.",
              speak: "Aquela água está boa."
            },
            {
              pt: "Isso é bom.",
              en: "That's good.",
              speak: "Isso é bom."
            }
          ]
        }
      ]
    },
    {
      type: "choice",
      title: "You are holding a book and want to say “this book”. Which is most natural in everyday Brazilian speech?",
      options: [
        "esse livro",
        "aquele livro",
        "aquela livro"
      ],
      answer: "esse livro"
    },
    {
      type: "choice",
      title: "Complete: “___ cidade é bonita.” (that city over there)",
      options: [
        "Aquela",
        "Aquele",
        "Essa"
      ],
      answer: "Aquela"
    },
    {
      type: "choice",
      title: "What does “Isso é bom.” mean?",
      options: [
        "That's good.",
        "That is far.",
        "This is yours."
      ],
      answer: "That's good."
    },
    {
      type: "match",
      title: "Match each demonstrative phrase to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        {
          pt: "este café",
          en: "this coffee (near me)"
        },
        {
          pt: "esse livro",
          en: "this/that book (near you)"
        },
        {
          pt: "aquela cidade",
          en: "that city over there"
        },
        {
          pt: "aquele país",
          en: "that country over there"
        },
        {
          pt: "isso",
          en: "that (unnamed thing)"
        },
        {
          pt: "esta mesa",
          en: "this table (near me)"
        }
      ]
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "___ livro é novo.",
      options: [
        "Este",
        "Esta",
        "Estes"
      ],
      answer: "Este",
      hint: "Livro is masculine singular."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "___ cidade é bonita.",
      options: [
        "Aquela",
        "Aquele",
        "Aquelas"
      ],
      answer: "Aquela",
      hint: "Cidade is feminine singular."
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "Essa cidade é bonita.",
      options: [
        "Essa cidade é bonita.",
        "Essa cidade é grande.",
        "Aquela cidade é bonita.",
        "Esse país é bonito."
      ],
      answer: "Essa cidade é bonita."
    },
    {
      type: "wordbank",
      title: "Build the sentence: “That coffee over there is good.”",
      hint: "Café is masculine singular.",
      source: "That coffee over there is good.",
      tokens: [
        "Aquele",
        "está",
        "café",
        "Aquela",
        "boa",
        "bom."
      ],
      answer: "Aquele café está bom."
    },
    {
      type: "type",
      title: "Translate into Portuguese: “This table is small.”",
      hint: "Mesa is feminine. Essa also works in everyday speech.",
      source: "This table is small.",
      placeholder: "Esta mesa ...",
      accept: [
        "esta mesa e pequena",
        "essa mesa e pequena"
      ],
      answer: "Esta mesa é pequena."
    }
  ]
};
