import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  "id": "necessidades-opinioes-4-2",
  "steps": [
    {
      "type": "vocab",
      "pt": "alguém",
      "en": "someone / anyone",
      "example": "Alguém quer café?",
      "exampleEn": "Does anyone want coffee?",
      "ranks": [675]
    },
    {
      "type": "vocab",
      "pt": "ninguém",
      "en": "nobody / no one",
      "example": "Ninguém sabe a resposta.",
      "exampleEn": "Nobody knows the answer.",
      "ranks": [648]
    },
    {
      "type": "vocab",
      "pt": "algo",
      "en": "something / anything",
      "example": "Quero algo doce.",
      "exampleEn": "I want something sweet.",
      "ranks": [661]
    },
    {
      "type": "vocab",
      "pt": "nada",
      "en": "nothing / anything",
      "example": "Não quero nada, obrigado.",
      "exampleEn": "I don't want anything, thank you."
    },
    {
      "type": "vocab",
      "pt": "tudo",
      "en": "everything / all",
      "example": "Tudo bem com você?",
      "exampleEn": "Is everything okay with you?"
    },
    {
      "type": "vocab",
      "pt": "todo mundo",
      "en": "everybody / everyone",
      "example": "Todo mundo gosta de praia.",
      "exampleEn": "Everybody likes the beach."
    },
    {
      "type": "vocab",
      "pt": "cada",
      "en": "each / every",
      "example": "Cada pessoa tem um jeito.",
      "exampleEn": "Each person has their own way."
    },
    {
      "type": "vocab",
      "pt": "qualquer",
      "en": "any / whichever",
      "example": "Qualquer café serve.",
      "exampleEn": "Any coffee will do."
    },
    {
      "type": "grammar",
      "title": "Indefinite pronouns and expressions",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Use indefinite words when you do not name a specific person, thing, or amount. They are very common in opinions and everyday conversation."
        },
        {
          "kind": "ruleBox",
          "items": [
            "People: alguém (someone) · ninguém (nobody) · todo mundo (everybody)",
            "Things: algo (something) · nada (nothing) · tudo (everything)",
            "cada (each / every) · qualquer (any / whichever)",
            "Ninguém and nada can be used after não for emphasis: Não vi nada. = I didn't see anything. Não vi ninguém. = I didn't see anybody."
          ]
        },
        {
          "kind": "note",
          "text": "Nada and ninguém are often used after não for emphasis: Não vi nada. = I didn't see anything. Não vi ninguém. = I didn't see anybody."
        },
        {
          "kind": "examples",
          "items": [
            {
              "pt": "Alguém quer café?",
              "en": "Does anyone want coffee?",
              "speak": "Alguém quer café?"
            },
            {
              "pt": "Ninguém sabe a resposta.",
              "en": "Nobody knows the answer.",
              "speak": "Ninguém sabe a resposta."
            },
            {
              "pt": "Quero algo doce.",
              "en": "I want something sweet.",
              "speak": "Quero algo doce."
            },
            {
              "pt": "Não quero nada, obrigado.",
              "en": "I don't want anything, thank you.",
              "speak": "Não quero nada, obrigado."
            },
            {
              "pt": "Todo mundo gosta de praia.",
              "en": "Everybody likes the beach.",
              "speak": "Todo mundo gosta de praia."
            }
          ]
        }
      ]
    },
    {
      "type": "choice",
      "title": "Complete with “Nobody”: “___ sabe a resposta.”",
      "options": [
        "Ninguém",
        "Alguém",
        "Todo mundo"
      ],
      "answer": "Ninguém"
    },
    {
      "type": "choice",
      "title": "What does “Não quero nada” mean?",
      "options": [
        "I don't want anything.",
        "I want nothing else.",
        "I don't want everything."
      ],
      "answer": "I don't want anything."
    },
    {
      "type": "choice",
      "title": "Which word means “everybody”?",
      "options": [
        "todo mundo",
        "alguém",
        "cada"
      ],
      "answer": "todo mundo"
    },
    {
      "type": "match",
      "title": "Match each Portuguese phrase to its English meaning.",
      "hint": "Pick a Portuguese item, then its English match.",
      "pairs": [
        {
          "pt": "alguém",
          "en": "someone"
        },
        {
          "pt": "ninguém",
          "en": "nobody"
        },
        {
          "pt": "algo",
          "en": "something"
        },
        {
          "pt": "nada",
          "en": "nothing"
        },
        {
          "pt": "tudo",
          "en": "everything"
        },
        {
          "pt": "todo mundo",
          "en": "everybody"
        }
      ]
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "hint": "Does anyone want to go to the cinema?",
      "sentence": "___ quer ir ao cinema?",
      "options": [
        "Alguém",
        "Ninguém",
        "Nada"
      ],
      "answer": "Alguém"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "hint": "Double negative is normal in Portuguese.",
      "sentence": "Não quero ___ agora.",
      "options": [
        "nada",
        "algo",
        "tudo"
      ],
      "answer": "nada"
    },
    {
      "type": "listen",
      "title": "Listen and choose what you hear.",
      "hint": "Press play as many times as you need.",
      "audio": "Ninguém sabe a resposta.",
      "options": [
        "Ninguém sabe a resposta.",
        "Alguém sabe a resposta.",
        "Ninguém sabe a pergunta.",
        "Nada sabe a resposta."
      ],
      "answer": "Ninguém sabe a resposta."
    },
    {
      "type": "wordbank",
      "title": "Build the sentence: “I want something sweet.”",
      "hint": "algo = something.",
      "source": "I want something sweet.",
      "tokens": [
        "algo",
        "nada",
        "Quero",
        "doce.",
        "ninguém"
      ],
      "answer": "Quero algo doce."
    },
    {
      "type": "type",
      "title": "Translate into Portuguese: “Everybody likes the beach.”",
      "hint": "gostar de + praia.",
      "source": "Everybody likes the beach.",
      "placeholder": "Todo mundo ...",
      "accept": [
        "todo mundo gosta de praia",
        "todo mundo gosta da praia"
      ],
      "answer": "Todo mundo gosta de praia."
    }
  ]
};
