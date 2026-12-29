import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  "id": "necessidades-opinioes-4-3",
  "steps": [
    {
      "type": "vocab",
      "pt": "muito",
      "en": "a lot / very much",
      "example": "Gosto muito de café.",
      "exampleEn": "I like coffee a lot."
    },
    {
      "type": "vocab",
      "pt": "pouco",
      "en": "little / not much",
      "example": "Estudei pouco hoje.",
      "exampleEn": "I studied little today."
    },
    {
      "type": "vocab",
      "pt": "bastante",
      "en": "quite a lot / plenty",
      "example": "A gente caminhou bastante.",
      "exampleEn": "We walked quite a lot."
    },
    {
      "type": "vocab",
      "pt": "alguns",
      "en": "some (masculine plural)",
      "example": "Comprei alguns livros.",
      "exampleEn": "I bought some books."
    },
    {
      "type": "vocab",
      "pt": "vários",
      "en": "several",
      "example": "Vários amigos vieram.",
      "exampleEn": "Several friends came."
    },
    {
      "type": "vocab",
      "pt": "um pouco de",
      "en": "a little (of)",
      "example": "Quero um pouco de água.",
      "exampleEn": "I want a little water."
    },
    {
      "type": "vocab",
      "pt": "metade",
      "en": "half",
      "example": "Comi metade do bolo.",
      "exampleEn": "I ate half of the cake."
    },
    {
      "type": "vocab",
      "pt": "cheio de",
      "en": "full of",
      "example": "A praça está cheia de gente.",
      "exampleEn": "The square is full of people."
    },
    {
      "type": "grammar",
      "title": "Quantifiers: talking about amounts",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Quantifiers tell you how much or how many. Some change for gender and number, while others stay the same."
        },
        {
          "kind": "ruleBox",
          "items": [
            "muito / muita / muitos / muitas = a lot of · pouco / pouca / poucos / poucas = little / few",
            "bastante = quite a lot (stays the same in everyday speech): bastante gente, bastante café",
            "algum / alguma / alguns / algumas = some · nenhum / nenhuma = none",
            "vários / várias = several · um pouco de = a little · metade de = half of · cheio de = full of"
          ]
        },
        {
          "kind": "note",
          "text": "Use muito before a noun to mean “a lot of” and after a verb to mean “a lot”: Muita gente veio. / Gostei muito."
        },
        {
          "kind": "examples",
          "items": [
            {
              "pt": "Gosto muito de café.",
              "en": "I like coffee a lot.",
              "speak": "Gosto muito de café."
            },
            {
              "pt": "Comprei alguns livros.",
              "en": "I bought some books.",
              "speak": "Comprei alguns livros."
            },
            {
              "pt": "Quero um pouco de água.",
              "en": "I want a little water.",
              "speak": "Quero um pouco de água."
            },
            {
              "pt": "Comi metade do bolo.",
              "en": "I ate half of the cake.",
              "speak": "Comi metade do bolo."
            },
            {
              "pt": "A praça está cheia de gente.",
              "en": "The square is full of people.",
              "speak": "A praça está cheia de gente."
            }
          ]
        }
      ]
    },
    {
      "type": "choice",
      "title": "Complete: “Comprei ___ livros.”",
      "hint": "livros is masculine plural.",
      "options": [
        "alguns",
        "algum",
        "alguma"
      ],
      "answer": "alguns"
    },
    {
      "type": "choice",
      "title": "What does “um pouco de água” mean?",
      "options": [
        "a little water",
        "a lot of water",
        "half the water"
      ],
      "answer": "a little water"
    },
    {
      "type": "choice",
      "title": "Which sentence is correct?",
      "options": [
        "A praça está cheia de gente.",
        "A praça está cheio de gente.",
        "A praça está cheia de gentes."
      ],
      "answer": "A praça está cheia de gente."
    },
    {
      "type": "match",
      "title": "Match each Portuguese phrase to its English meaning.",
      "hint": "Pick a Portuguese item, then its English match.",
      "pairs": [
        {
          "pt": "muito",
          "en": "a lot"
        },
        {
          "pt": "pouco",
          "en": "little"
        },
        {
          "pt": "bastante",
          "en": "quite a lot"
        },
        {
          "pt": "alguns",
          "en": "some"
        },
        {
          "pt": "vários",
          "en": "several"
        },
        {
          "pt": "metade",
          "en": "half"
        }
      ]
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Quero ___ pouco de água.",
      "options": [
        "um",
        "uma",
        "uns"
      ],
      "answer": "um"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "hint": "quite a lot",
      "sentence": "A gente caminhou ___.",
      "options": [
        "bastante",
        "pouco",
        "metade"
      ],
      "answer": "bastante"
    },
    {
      "type": "listen",
      "title": "Listen and choose what you hear.",
      "hint": "Press play as many times as you need.",
      "audio": "Comprei alguns livros na feira.",
      "options": [
        "Comprei alguns livros na feira.",
        "Comprei alguns livros na loja.",
        "Comprei vários livros na feira.",
        "Comprei um livro na feira."
      ],
      "answer": "Comprei alguns livros na feira."
    },
    {
      "type": "wordbank",
      "title": "Build the sentence: “I want a little water.”",
      "hint": "Use um pouco de.",
      "source": "I want a little water.",
      "tokens": [
        "Quero",
        "de",
        "metade",
        "um",
        "água.",
        "muito",
        "pouco"
      ],
      "answer": "Quero um pouco de água."
    },
    {
      "type": "type",
      "title": "Translate into Portuguese: “I ate half of the cake.”",
      "hint": "metade + do/da.",
      "source": "I ate half of the cake.",
      "placeholder": "Comi metade ...",
      "accept": [
        "comi metade do bolo",
        "eu comi metade do bolo"
      ],
      "answer": "Comi metade do bolo."
    }
  ]
};
