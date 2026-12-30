import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  "id": "hipoteses-condicoes-2-3",
  "steps": [
    {
      "type": "vocab",
      "pt": "acho que",
      "en": "I think that",
      "example": "Acho que ele vem hoje.",
      "exampleEn": "I think he's coming today."
    },
    {
      "type": "vocab",
      "pt": "duvido que",
      "en": "I doubt that",
      "example": "Duvido que ele venha.",
      "exampleEn": "I doubt he's coming."
    },
    {
      "type": "vocab",
      "pt": "é claro que",
      "en": "of course / it's clear that",
      "example": "É claro que eu vou.",
      "exampleEn": "Of course I'm going."
    },
    {
      "type": "vocab",
      "pt": "é possível que",
      "en": "it's possible that",
      "example": "É possível que chova.",
      "exampleEn": "It's possible that it will rain."
    },
    {
      "type": "vocab",
      "pt": "é provável que",
      "en": "it's likely that",
      "example": "É provável que ele chegue tarde.",
      "exampleEn": "He's likely to arrive late."
    },
    {
      "type": "vocab",
      "pt": "tenho certeza de que",
      "en": "I'm sure that",
      "example": "Tenho certeza de que ele vem.",
      "exampleEn": "I'm sure he's coming."
    },
    {
      "type": "vocab",
      "pt": "é verdade que",
      "en": "it's true that",
      "example": "É verdade que ele é simpático?",
      "exampleEn": "Is it true that he's friendly?"
    },
    {
      "type": "vocab",
      "pt": "parece que",
      "en": "it seems that",
      "example": "Parece que vai chover.",
      "exampleEn": "It seems like it's going to rain."
    },
    {
      "type": "grammar",
      "title": "Indicative ou subjuntivo?",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "The indicative presents something as fact or likely. The subjunctive shows how the speaker feels about it: doubt, possibility, desire, or evaluation. Compare the trigger words and notice the verb change."
        },
        {
          "kind": "ruleBox",
          "items": [
            "Certainty / fact → indicative: Acho que ele vem. · É claro que eu vou. · Tenho certeza de que ele vem. · Parece que vai chover.",
            "Doubt / possibility → subjunctive: Duvido que ele venha. · É possível que chova. · É provável que ele chegue tarde.",
            "Negated opinion often switches to the subjunctive: Acho que é difícil. → Não acho que seja difícil.",
            "Talvez also takes the subjunctive: Talvez ele venha. = Maybe he'll come."
          ]
        },
        {
          "kind": "note",
          "text": "Compare: Acho que ele vem. (I think he's coming — sounds likely.) / Não acho que ele venha. (I don't think he's coming — doubt.) The trigger phrase decides the mood."
        },
        {
          "kind": "examples",
          "items": [
            {
              "pt": "Acho que ele vem hoje.",
              "en": "I think he's coming today.",
              "speak": "Acho que ele vem hoje."
            },
            {
              "pt": "Duvido que ele venha.",
              "en": "I doubt he's coming.",
              "speak": "Duvido que ele venha."
            },
            {
              "pt": "É possível que chova.",
              "en": "It's possible that it will rain.",
              "speak": "É possível que chova."
            },
            {
              "pt": "Tenho certeza de que ele vem.",
              "en": "I'm sure he's coming.",
              "speak": "Tenho certeza de que ele vem."
            },
            {
              "pt": "Parece que vai chover.",
              "en": "It seems like it's going to rain.",
              "speak": "Parece que vai chover."
            }
          ]
        }
      ]
    },
    {
      "type": "choice",
      "title": "Which sentence is correct?",
      "options": [
        "Duvido que ele venha.",
        "Duvido que ele vem.",
        "Duvido que ele veio."
      ],
      "answer": "Duvido que ele venha."
    },
    {
      "type": "choice",
      "title": "Why does “É possível que chova” use the subjunctive?",
      "options": [
        "It expresses possibility, not certainty.",
        "Because it is past tense.",
        "Because chova is informal."
      ],
      "answer": "It expresses possibility, not certainty."
    },
    {
      "type": "choice",
      "title": "Complete: “Tenho certeza de que ele ___.”",
      "hint": "Certainty takes the indicative.",
      "options": [
        "vem",
        "venha",
        "viesse"
      ],
      "answer": "vem"
    },
    {
      "type": "match",
      "title": "Match each Portuguese phrase to its English meaning.",
      "hint": "Pick a Portuguese item, then its English match.",
      "pairs": [
        {
          "pt": "acho que",
          "en": "I think that"
        },
        {
          "pt": "duvido que",
          "en": "I doubt that"
        },
        {
          "pt": "é claro que",
          "en": "of course"
        },
        {
          "pt": "é possível que",
          "en": "it's possible that"
        },
        {
          "pt": "tenho certeza de que",
          "en": "I'm sure that"
        },
        {
          "pt": "parece que",
          "en": "it seems that"
        }
      ]
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "hint": "Probability with é provável que takes the subjunctive.",
      "sentence": "É provável que ele ___ tarde.",
      "options": [
        "chegue",
        "chega",
        "chegou"
      ],
      "answer": "chegue"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "hint": "Certainty takes the indicative.",
      "sentence": "É claro que eu ___.",
      "options": [
        "vou",
        "vá",
        "fosse"
      ],
      "answer": "vou"
    },
    {
      "type": "listen",
      "title": "Listen and choose what you hear.",
      "hint": "Press play as many times as you need.",
      "audio": "É possível que chova amanhã.",
      "options": [
        "É possível que chova amanhã.",
        "É claro que chove amanhã.",
        "É possível que chova hoje.",
        "É provável que chova amanhã."
      ],
      "answer": "É possível que chova amanhã."
    },
    {
      "type": "wordbank",
      "title": "Build the sentence: “I doubt he's coming.”",
      "hint": "Duvido que + present subjunctive.",
      "source": "I doubt he's coming.",
      "tokens": [
        "venha.",
        "veio",
        "que",
        "ele",
        "Duvido",
        "vem"
      ],
      "answer": "Duvido que ele venha."
    },
    {
      "type": "type",
      "title": "Translate into Portuguese: “I think he's coming today.”",
      "hint": "Certainty takes the indicative vem.",
      "source": "I think he's coming today.",
      "placeholder": "Acho que ...",
      "accept": [
        "acho que ele vem hoje",
        "eu acho que ele vem hoje"
      ],
      "answer": "Acho que ele vem hoje."
    }
  ]
};
