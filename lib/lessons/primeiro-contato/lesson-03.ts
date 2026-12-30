import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "primeiro-contato-1-3",
  steps: [
    {
      type: "vocab",
      ranks: [260],
      pt: "o livro",
      en: "the book",
      example: "O livro é bom.",
      exampleEn: "The book is good."
    },
    {
      type: "vocab",
      pt: "a mesa",
      en: "the table",
      example: "A mesa é grande.",
      exampleEn: "The table is big."
    },
    {
      type: "vocab",
      ranks: [125],
      pt: "o país",
      en: "the country",
      example: "O Brasil é um país grande.",
      exampleEn: "Brazil is a big country."
    },
    {
      type: "vocab",
      ranks: [131],
      pt: "a cidade",
      en: "the city",
      example: "O Rio é uma cidade bonita.",
      exampleEn: "Rio is a beautiful city."
    },
    {
      type: "vocab",
      ranks: [101],
      pt: "o homem",
      en: "the man",
      example: "O homem é simpático.",
      exampleEn: "The man is friendly."
    },
    {
      type: "vocab",
      ranks: [156],
      pt: "a mulher",
      en: "the woman",
      example: "A mulher é simpática.",
      exampleEn: "The woman is friendly."
    },
    {
      type: "vocab",
      pt: "os livros",
      en: "the books",
      example: "Os livros são bons.",
      exampleEn: "The books are good."
    },
    {
      type: "vocab",
      pt: "as cidades",
      en: "the cities",
      example: "As cidades são grandes.",
      exampleEn: "The cities are big."
    },
    {
      type: "grammar",
      title: "Gender and number: words change to match",
      blocks: [
        {
          kind: "paragraph",
          text: "Every Portuguese noun is masculine or feminine, even for objects. Articles and adjectives change to match the noun in gender and number."
        },
        {
          kind: "ruleBox",
          items: [
            "Masculine nouns usually take o (singular) and os (plural); feminine nouns usually take a and as.",
            "Plurals often add -s: o livro → os livros, a cidade → as cidades.",
            "Nouns ending in -r or -z often add -es: a mulher → as mulheres, o país → os países.",
            "Adjectives agree too: o livro novo → os livros novos · a cidade bonita → as cidades bonitas."
          ]
        },
        {
          kind: "note",
          text: "Some nouns are irregular: o homem → os homens, a mulher → as mulheres. Learn the article together with the noun."
        },
        {
          kind: "examples",
          items: [
            {
              pt: "O país é grande.",
              en: "The country is big.",
              speak: "O país é grande."
            },
            {
              pt: "A cidade é bonita.",
              en: "The city is beautiful.",
              speak: "A cidade é bonita."
            },
            {
              pt: "Os países são grandes.",
              en: "The countries are big.",
              speak: "Os países são grandes."
            },
            {
              pt: "As cidades são bonitas.",
              en: "The cities are beautiful.",
              speak: "As cidades são bonitas."
            },
            {
              pt: "As mulheres são simpáticas.",
              en: "The women are friendly.",
              speak: "As mulheres são simpáticas."
            }
          ]
        }
      ]
    },
    {
      type: "choice",
      title: "Which article goes with “cidade”?",
      options: [
        "a",
        "o",
        "os"
      ],
      answer: "a"
    },
    {
      type: "choice",
      title: "What is the plural of “o país”?",
      options: [
        "os países",
        "os paísos",
        "os paises"
      ],
      answer: "os países"
    },
    {
      type: "choice",
      title: "Choose the correct sentence.",
      options: [
        "As cidades são bonitas.",
        "As cidades são bonitos.",
        "A cidades são bonitas."
      ],
      answer: "As cidades são bonitas."
    },
    {
      type: "match",
      title: "Match each noun phrase to its English meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        {
          pt: "o livro",
          en: "the book"
        },
        {
          pt: "a cidade",
          en: "the city"
        },
        {
          pt: "os países",
          en: "the countries"
        },
        {
          pt: "as mulheres",
          en: "the women"
        },
        {
          pt: "o homem",
          en: "the man"
        },
        {
          pt: "a mesa",
          en: "the table"
        }
      ]
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "___ livros são bons.",
      options: [
        "Os",
        "As",
        "O"
      ],
      answer: "Os",
      hint: "Livros is masculine plural."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "As cidades ___ bonitas.",
      options: [
        "são",
        "é",
        "está"
      ],
      answer: "são",
      hint: "Cidades is plural."
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "As cidades são grandes.",
      options: [
        "As cidades são grandes.",
        "A cidade é grande.",
        "Os países são grandes.",
        "As cidades são bonitas."
      ],
      answer: "As cidades são grandes."
    },
    {
      type: "wordbank",
      title: "Build the sentence: “The books are good.”",
      hint: "Livros is masculine plural.",
      source: "The books are good.",
      tokens: [
        "As",
        "bons.",
        "bom",
        "são",
        "livros",
        "Os"
      ],
      answer: "Os livros são bons."
    },
    {
      type: "type",
      title: "Translate into Portuguese: “The woman is friendly.”",
      hint: "Both the article and the adjective match mulher.",
      source: "The woman is friendly.",
      placeholder: "A mulher ...",
      accept: [
        "a mulher e simpatica"
      ],
      answer: "A mulher é simpática."
    }
  ]
};
