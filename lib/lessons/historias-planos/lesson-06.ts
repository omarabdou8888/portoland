import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  "id": "historias-planos-2-6",
  "steps": [
    {
      "type": "match",
      "title": "Review: match each phrase to its meaning.",
      "hint": "Pick a Portuguese item, then its English match.",
      "pairs": [
        {
          "pt": "ontem à noite",
          "en": "last night"
        },
        {
          "pt": "fui",
          "en": "I went"
        },
        {
          "pt": "de repente",
          "en": "suddenly"
        },
        {
          "pt": "enquanto",
          "en": "while"
        },
        {
          "pt": "há",
          "en": "ago"
        },
        {
          "pt": "desde",
          "en": "since"
        },
        {
          "pt": "talvez",
          "en": "maybe"
        },
        {
          "pt": "com certeza",
          "en": "definitely"
        }
      ]
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Ontem eu ___ ao mercado.",
      "options": [
        "fui",
        "fazia",
        "vou"
      ],
      "answer": "fui"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Quando eu era criança, eu ___ na rua.",
      "options": [
        "brincava",
        "brinquei",
        "brincar"
      ],
      "answer": "brincava"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Eu ___ em casa quando você ligou.",
      "options": [
        "estava",
        "estive",
        "estou"
      ],
      "answer": "estava"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "De repente, o telefone ___.",
      "options": [
        "tocou",
        "tocava",
        "toca"
      ],
      "answer": "tocou"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "A gente ___ viajar semana que vem.",
      "options": [
        "vai",
        "vamos",
        "vão"
      ],
      "answer": "vai"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Amanhã ___ um dia importante.",
      "options": [
        "será",
        "era",
        "foi"
      ],
      "answer": "será"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Cheguei aqui ___ dois anos.",
      "options": [
        "há",
        "faz",
        "desde"
      ],
      "answer": "há"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Moro aqui ___ 2020.",
      "options": [
        "desde",
        "há",
        "por"
      ],
      "answer": "desde"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Estudei ___ duas horas.",
      "options": [
        "por",
        "desde",
        "há"
      ],
      "answer": "por"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Faz três meses que eu ___ português.",
      "options": [
        "estudo",
        "estudei",
        "vou estudar"
      ],
      "answer": "estudo"
    },
    {
      "type": "choice",
      "title": "Which sentence describes a completed event?",
      "options": [
        "Eu fui ao mercado ontem.",
        "Eu morava perto do mercado.",
        "Eu ia ao mercado todo dia."
      ],
      "answer": "Eu fui ao mercado ontem."
    },
    {
      "type": "choice",
      "title": "In “Enquanto eu estudava, a Ana chegou”, which action is the background?",
      "options": [
        "eu estudava",
        "a Ana chegou",
        "both actions"
      ],
      "answer": "eu estudava"
    },
    {
      "type": "choice",
      "title": "Which is the most natural everyday future?",
      "options": [
        "Vou viajar amanhã.",
        "Viajarei amanhã.",
        "Viajava amanhã."
      ],
      "answer": "Vou viajar amanhã."
    },
    {
      "type": "choice",
      "title": "What does “Faz dois anos que moro aqui” mean?",
      "options": [
        "I have lived here for two years.",
        "I lived here two years ago.",
        "I will live here for two years."
      ],
      "answer": "I have lived here for two years."
    },
    {
      "type": "choice",
      "title": "What does “De vez em quando eu cozinho” mean?",
      "options": [
        "From time to time I cook.",
        "I cook every day.",
        "I never cook."
      ],
      "answer": "From time to time I cook."
    },
    {
      "type": "listen",
      "title": "Listen and choose what you hear.",
      "hint": "Press play as many times as you need.",
      "audio": "Faz três meses que estudo português.",
      "options": [
        "Faz três meses que estudo português.",
        "Faz três meses que estudei português.",
        "Faz dois meses que estudo português.",
        "Desde três meses estudo português."
      ],
      "answer": "Faz três meses que estudo português."
    },
    {
      "type": "wordbank",
      "title": "Build the sentence: “While I was studying, Ana was cooking.”",
      "hint": "Use the imperfect for both background actions.",
      "source": "While I was studying, Ana was cooking.",
      "tokens": [
        "a",
        "cozinhou",
        "eu",
        "cozinhava.",
        "Ana",
        "estudei",
        "Enquanto",
        "estudava,"
      ],
      "answer": "Enquanto eu estudava, a Ana cozinhava."
    },
    {
      "type": "type",
      "title": "Translate into Portuguese: “I've lived here since 2020.”",
      "hint": "Use desde for “since.”",
      "source": "I've lived here since 2020.",
      "placeholder": "Moro aqui ...",
      "accept": [
        "moro aqui desde 2020",
        "eu moro aqui desde 2020"
      ],
      "answer": "Moro aqui desde 2020."
    }
  ]
};
