import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "pessoas-rotina-2-1",
  steps: [
    {
      type: "vocab",
      pt: "bonito",
      en: "beautiful, pretty",
      example: "O carro é bonito.",
      exampleEn: "The car is beautiful."
    },
    {
      type: "vocab",
      pt: "simpático",
      en: "friendly, nice",
      example: "O Lucas é simpático.",
      exampleEn: "Lucas is friendly."
    },
    {
      type: "vocab",
      ranks: [47],
      pt: "grande",
      en: "big, large",
      example: "O país é grande.",
      exampleEn: "The country is big."
    },
    {
      type: "vocab",
      ranks: [160],
      pt: "pequeno",
      en: "small",
      example: "O livro é pequeno.",
      exampleEn: "The book is small."
    },
    {
      type: "vocab",
      ranks: [85],
      pt: "novo",
      en: "new",
      example: "O carro é novo.",
      exampleEn: "The car is new."
    },
    {
      type: "vocab",
      ranks: [365],
      pt: "velho",
      en: "old",
      example: "O carro é velho.",
      exampleEn: "The car is old."
    },
    {
      type: "vocab",
      pt: "caro",
      en: "expensive",
      example: "O carro é caro.",
      exampleEn: "The car is expensive."
    },
    {
      type: "vocab",
      pt: "barato",
      en: "cheap",
      example: "O café é barato.",
      exampleEn: "The coffee is cheap."
    },
    {
      type: "grammar",
      title: "Adjectives that agree — and where they go",
      blocks: [
        {
          kind: "paragraph",
          text: "Adjectives describe nouns, and in Portuguese they change to match the noun in gender and number. An adjective that ends in -o usually changes to -a for feminine nouns and adds -s for plurals."
        },
        {
          kind: "ruleBox",
          items: [
            "Masculine singular: o livro novo · Masculine plural: os livros novos",
            "Feminine singular: a cidade bonita · Feminine plural: as cidades bonitas",
            "Adjectives ending in -e stay the same in gender: o país grande, a cidade grande.",
            "Most adjectives come after the noun: um café quente, uma amiga simpática. A few common ones, like bom/boa, often come before it: uma boa amiga."
          ]
        },
        {
          kind: "note",
          text: "Learn the adjective with both forms when you can: bonito / bonita, novo / nova. The noun controls the ending."
        },
        {
          kind: "examples",
          items: [
            {
              pt: "O livro é novo.",
              en: "The book is new.",
              speak: "O livro é novo."
            },
            {
              pt: "A cidade é bonita.",
              en: "The city is beautiful.",
              speak: "A cidade é bonita."
            },
            {
              pt: "Os livros são novos.",
              en: "The books are new.",
              speak: "Os livros são novos."
            },
            {
              pt: "As cidades são bonitas.",
              en: "The cities are beautiful.",
              speak: "As cidades são bonitas."
            },
            {
              pt: "Ela é uma boa amiga.",
              en: "She is a good friend.",
              speak: "Ela é uma boa amiga."
            }
          ]
        }
      ]
    },
    {
      type: "choice",
      title: "Choose the correct sentence for “The city is beautiful.”",
      options: [
        "A cidade é bonita.",
        "A cidade é bonito.",
        "O cidade é bonita."
      ],
      answer: "A cidade é bonita."
    },
    {
      type: "choice",
      title: "What is the feminine form of “simpático”?",
      options: [
        "simpática",
        "simpático",
        "simpáticas"
      ],
      answer: "simpática"
    },
    {
      type: "choice",
      title: "Which sentence has correct agreement?",
      options: [
        "Ela é uma amiga simpática.",
        "Ela é uma amiga simpático.",
        "Ela é um amigo simpática."
      ],
      answer: "Ela é uma amiga simpática."
    },
    {
      type: "match",
      title: "Match each adjective to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        {
          pt: "bonito",
          en: "beautiful (masc.)"
        },
        {
          pt: "bonita",
          en: "beautiful (fem.)"
        },
        {
          pt: "novo",
          en: "new (masc.)"
        },
        {
          pt: "nova",
          en: "new (fem.)"
        },
        {
          pt: "caro",
          en: "expensive (masc.)"
        },
        {
          pt: "barata",
          en: "cheap (fem.)"
        }
      ]
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "A mesa é ___.",
      options: [
        "pequena",
        "pequeno",
        "pequenos"
      ],
      answer: "pequena",
      hint: "Mesa is feminine singular."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Os livros são ___.",
      options: [
        "novos",
        "novas",
        "novo"
      ],
      answer: "novos",
      hint: "Livros is masculine plural."
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "O Lucas é simpático.",
      options: [
        "O Lucas é simpático.",
        "O Lucas está simpático.",
        "A Ana é simpática.",
        "Os amigos são simpáticos."
      ],
      answer: "O Lucas é simpático."
    },
    {
      type: "wordbank",
      title: "Build the sentence: “The cities are beautiful.”",
      hint: "Cidades is feminine plural.",
      source: "The cities are beautiful.",
      tokens: [
        "As",
        "bonito",
        "Os",
        "bonitas.",
        "são",
        "cidades"
      ],
      answer: "As cidades são bonitas."
    },
    {
      type: "type",
      title: "Translate into Portuguese: “The coffee is cheap.”",
      hint: "Café is masculine singular.",
      source: "The coffee is cheap.",
      placeholder: "O café ...",
      accept: [
        "o cafe e barato"
      ],
      answer: "O café é barato."
    }
  ]
};
