import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "pessoas-rotina-2-3",
  steps: [
    {
      type: "vocab",
      ranks: [91],
      pt: "meu",
      en: "my (masculine)",
      example: "Meu café está bom.",
      exampleEn: "My coffee is good."
    },
    {
      type: "vocab",
      pt: "minha",
      en: "my (feminine)",
      example: "Minha amiga é simpática.",
      exampleEn: "My friend is friendly."
    },
    {
      type: "vocab",
      ranks: [54],
      pt: "seu",
      en: "your / his / her (masculine)",
      example: "Seu livro é novo?",
      exampleEn: "Is your book new?"
    },
    {
      type: "vocab",
      pt: "sua",
      en: "your / his / her (feminine)",
      example: "Sua cidade é bonita?",
      exampleEn: "Is your city beautiful?"
    },
    {
      type: "vocab",
      ranks: [108],
      pt: "nosso",
      en: "our (masculine)",
      example: "Nosso país é grande.",
      exampleEn: "Our country is big."
    },
    {
      type: "vocab",
      pt: "nossa",
      en: "our (feminine)",
      example: "Nossa cidade é bonita.",
      exampleEn: "Our city is beautiful."
    },
    {
      type: "vocab",
      pt: "dele",
      en: "his (after the noun)",
      example: "O livro dele é novo.",
      exampleEn: "His book is new."
    },
    {
      type: "vocab",
      pt: "deles",
      en: "their (after the noun; masculine or mixed group)",
      example: "A casa deles é grande.",
      exampleEn: "Their house is big."
    },
    {
      type: "grammar",
      title: "Possessives: they agree with the thing owned",
      blocks: [
        {
          kind: "paragraph",
          text: "Possessives tell you who something belongs to. They agree with the thing being owned — not with the owner."
        },
        {
          kind: "ruleBox",
          items: [
            "meu livro / minha cidade · meus livros / minhas cidades",
            "seu livro / sua cidade · seus livros / suas cidades",
            "nosso país / nossa cidade · nossos amigos / nossas amigas",
            "dele = his · dela = her · deles = their (masc./mixed) · delas = their (fem.)"
          ]
        },
        {
          kind: "note",
          text: "In Brazil, seu/sua can mean your, his, her, or their. When you want to be clear, use dele/dela/deles/delas after the noun: O livro dele é novo. You will also hear o meu livro, a minha cidade — article + possessive is very common."
        },
        {
          kind: "examples",
          items: [
            {
              pt: "Meu café está bom.",
              en: "My coffee is good.",
              speak: "Meu café está bom."
            },
            {
              pt: "Minha amiga é simpática.",
              en: "My friend is friendly.",
              speak: "Minha amiga é simpática."
            },
            {
              pt: "Nossa cidade é bonita.",
              en: "Our city is beautiful.",
              speak: "Nossa cidade é bonita."
            },
            {
              pt: "O livro dele é novo.",
              en: "His book is new.",
              speak: "O livro dele é novo."
            },
            {
              pt: "A casa deles é grande.",
              en: "Their house is big.",
              speak: "A casa deles é grande."
            }
          ]
        }
      ]
    },
    {
      type: "choice",
      title: "You want to say “my city”. Which is correct?",
      options: [
        "minha cidade",
        "meu cidade",
        "minhas cidade"
      ],
      answer: "minha cidade"
    },
    {
      type: "choice",
      title: "In “O livro dele é novo”, who owns the book?",
      options: [
        "he (his)",
        "she (her)",
        "we (our)"
      ],
      answer: "he (his)"
    },
    {
      type: "choice",
      title: "Which sentence means “Our country is big”?",
      options: [
        "Nosso país é grande.",
        "Nossa país é grande.",
        "Nosso país é pequeno."
      ],
      answer: "Nosso país é grande."
    },
    {
      type: "match",
      title: "Match each possessive phrase to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        {
          pt: "meu café",
          en: "my coffee"
        },
        {
          pt: "minha amiga",
          en: "my friend (female)"
        },
        {
          pt: "nossa cidade",
          en: "our city"
        },
        {
          pt: "seu livro",
          en: "your book"
        },
        {
          pt: "o livro dele",
          en: "his book"
        },
        {
          pt: "a casa deles",
          en: "their house"
        }
      ]
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "___ amiga é simpática.",
      options: [
        "Minha",
        "Meu",
        "Nosso"
      ],
      answer: "Minha",
      hint: "Amiga is feminine."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "A casa ___ é grande.",
      options: [
        "deles",
        "dele",
        "dela"
      ],
      answer: "deles",
      hint: "Their house, for a masculine or mixed group of owners."
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "Nossa cidade é bonita.",
      options: [
        "Nossa cidade é bonita.",
        "Nossa cidade é grande.",
        "Nossa amiga é simpática.",
        "Nossa cidade é pequena."
      ],
      answer: "Nossa cidade é bonita."
    },
    {
      type: "wordbank",
      title: "Build the sentence: “My book is new.”",
      hint: "Livro is masculine.",
      source: "My book is new.",
      tokens: [
        "é",
        "novo.",
        "Meu",
        "nova",
        "Minha",
        "livro"
      ],
      answer: "Meu livro é novo."
    },
    {
      type: "type",
      title: "Translate into Portuguese: “Our country is big.”",
      hint: "País is masculine.",
      source: "Our country is big.",
      placeholder: "Nosso país ...",
      accept: [
        "nosso pais e grande"
      ],
      answer: "Nosso país é grande."
    }
  ]
};
