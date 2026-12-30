import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  "id": "hipoteses-condicoes-2-5",
  "steps": [
    {
      "type": "match",
      "title": "Review: match each phrase to its meaning.",
      "hint": "Pick a Portuguese item, then its English match.",
      "pairs": [
        {
          "pt": "se eu tivesse",
          "en": "if I had"
        },
        {
          "pt": "se pudesse",
          "en": "if I could"
        },
        {
          "pt": "se você quiser",
          "en": "if you want"
        },
        {
          "pt": "assim que chegar",
          "en": "as soon as I arrive"
        },
        {
          "pt": "duvido que",
          "en": "I doubt that"
        },
        {
          "pt": "é possível que",
          "en": "it's possible that"
        },
        {
          "pt": "se der certo",
          "en": "if it works out"
        },
        {
          "pt": "a não ser que",
          "en": "unless"
        }
      ]
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Se eu ___ tempo, eu viajaria.",
      "options": [
        "tivesse",
        "tenho",
        "terei"
      ],
      "answer": "tivesse"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Gostaria que você ___ aqui.",
      "options": [
        "estivesse",
        "está",
        "estava"
      ],
      "answer": "estivesse"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Quando eu ___ tempo, eu te ligo.",
      "options": [
        "tiver",
        "tenho",
        "terei"
      ],
      "answer": "tiver"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Se você ___, a gente almoça junto.",
      "options": [
        "quiser",
        "quer",
        "quisesse"
      ],
      "answer": "quiser"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Se ___ certo, a gente comemora.",
      "options": [
        "der",
        "dá",
        "deu"
      ],
      "answer": "der"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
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
      "sentence": "Duvido que ele ___.",
      "options": [
        "venha",
        "vem",
        "veio"
      ],
      "answer": "venha"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "É claro que eu ___.",
      "options": [
        "vou",
        "vá",
        "fosse"
      ],
      "answer": "vou"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Se chover, a gente ___ em casa.",
      "options": [
        "fica",
        "ficaria",
        "ficava"
      ],
      "answer": "fica"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Se eu pudesse, eu ___ perto do mar.",
      "options": [
        "moraria",
        "moro",
        "morei"
      ],
      "answer": "moraria"
    },
    {
      "type": "choice",
      "title": "Which is the imperfect subjunctive of “fazer”?",
      "options": [
        "fizesse",
        "faria",
        "faça"
      ],
      "answer": "fizesse"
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
      "title": "What does “Se pudesse, eu moraria perto do mar” mean?",
      "options": [
        "If I could, I would live near the sea.",
        "If I can, I will live near the sea.",
        "I lived near the sea."
      ],
      "answer": "If I could, I would live near the sea."
    },
    {
      "type": "choice",
      "title": "What does “a não ser que” mean?",
      "options": [
        "unless",
        "because of",
        "as soon as"
      ],
      "answer": "unless"
    },
    {
      "type": "choice",
      "title": "Which is a hypothetical condition?",
      "options": [
        "Se eu pudesse, eu viajaria.",
        "Se eu puder, eu viajo.",
        "Se eu posso, eu viajo."
      ],
      "answer": "Se eu pudesse, eu viajaria."
    },
    {
      "type": "listen",
      "title": "Listen and choose what you hear.",
      "hint": "Press play as many times as you need.",
      "audio": "Se você quiser, a gente almoça junto.",
      "options": [
        "Se você quiser, a gente almoça junto.",
        "Se você quiser, a gente almoça depois.",
        "Se você quer, a gente almoça junto.",
        "Se você quiser, a gente conversa junto."
      ],
      "answer": "Se você quiser, a gente almoça junto."
    },
    {
      "type": "wordbank",
      "title": "Build the sentence: “If I knew, I would let you know.”",
      "hint": "Use soubesse + avisaria.",
      "source": "If I knew, I would let you know.",
      "tokens": [
        "eu",
        "sei",
        "avisaria.",
        "avisaria",
        "eu",
        "Se",
        "te",
        "soubesse,"
      ],
      "answer": "Se eu soubesse, eu te avisaria."
    },
    {
      "type": "type",
      "title": "Translate into Portuguese: “When I have time, I'll call you.”",
      "hint": "Use the future subjunctive tiver.",
      "source": "When I have time, I'll call you.",
      "placeholder": "Quando eu tiver tempo, ...",
      "accept": [
        "quando eu tiver tempo eu te ligo",
        "quando eu tiver tempo eu ligo"
      ],
      "answer": "Quando eu tiver tempo, eu te ligo."
    }
  ]
};
