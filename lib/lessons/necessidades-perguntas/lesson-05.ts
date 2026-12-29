import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "necessidades-perguntas-3-5",
  steps: [
    {
      type: "match",
      title: "Review: match each phrase to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        {
          pt: "comer",
          en: "to eat"
        },
        {
          pt: "beber",
          en: "to drink"
        },
        {
          pt: "ter",
          en: "to have"
        },
        {
          pt: "ir",
          en: "to go"
        },
        {
          pt: "querer",
          en: "to want"
        },
        {
          pt: "onde",
          en: "where"
        },
        {
          pt: "quando",
          en: "when"
        },
        {
          pt: "por que",
          en: "why"
        }
      ]
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Eu ___ café.",
      options: [
        "bebo",
        "bebe",
        "bebemos"
      ],
      answer: "bebo",
      hint: "The eu ending for beber is -o."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "A gente ___ português.",
      options: [
        "aprende",
        "aprendemos",
        "aprendo"
      ],
      answer: "aprende",
      hint: "A gente uses the ela/ele/você form."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Ela ___ café.",
      options: [
        "vende",
        "vendo",
        "vendem"
      ],
      answer: "vende",
      hint: "Ela uses the -e ending for vender."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Eu ___ um livro.",
      options: [
        "tenho",
        "tem",
        "temos"
      ],
      answer: "tenho",
      hint: "Ter is irregular: eu tenho."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "A gente ___ para casa.",
      options: [
        "vai",
        "vou",
        "vamos"
      ],
      answer: "vai",
      hint: "A gente uses the ela/ele/você form of ir."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Eu ___ café.",
      options: [
        "faço",
        "faz",
        "fazemos"
      ],
      answer: "faço",
      hint: "Fazer is irregular: eu faço."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Você ___ ajudar?",
      options: [
        "pode",
        "posso",
        "podemos"
      ],
      answer: "pode",
      hint: "Você uses the same form as ele/ela."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Eu ___ um café.",
      options: [
        "quero",
        "quer",
        "queremos"
      ],
      answer: "quero",
      hint: "Querer is irregular: eu quero."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Eu ___ entendo.",
      options: [
        "não",
        "sim",
        "também"
      ],
      answer: "não",
      hint: "Put não before the verb."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Você tem café? — Sim, eu ___.",
      options: [
        "tenho",
        "tem",
        "temos"
      ],
      answer: "tenho",
      hint: "Answer as eu."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "___ você mora?",
      options: [
        "Onde",
        "Quando",
        "Quem"
      ],
      answer: "Onde",
      hint: "Ask about a place."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "___ é o café?",
      options: [
        "Quanto",
        "Como",
        "Qual"
      ],
      answer: "Quanto",
      hint: "Ask about the price."
    },
    {
      type: "choice",
      title: "Which sentence means “I don't know”?",
      options: [
        "Não sei.",
        "Não quero.",
        "Não tenho."
      ],
      answer: "Não sei."
    },
    {
      type: "choice",
      title: "Which question word means “who”?",
      options: [
        "quem",
        "o que",
        "onde"
      ],
      answer: "quem"
    },
    {
      type: "choice",
      title: "What does “A gente vende café.” mean?",
      options: [
        "We sell coffee.",
        "We drink coffee.",
        "We want coffee."
      ],
      answer: "We sell coffee."
    },
    {
      type: "choice",
      title: "How do you usually make a yes/no question in spoken Brazilian Portuguese?",
      options: [
        "Keep the word order and use rising intonation.",
        "Move the verb before the subject.",
        "Add “não” at the end."
      ],
      answer: "Keep the word order and use rising intonation."
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "Onde você mora?",
      options: [
        "Onde você mora?",
        "Onde você estuda?",
        "Quando você vai?",
        "Como você está?"
      ],
      answer: "Onde você mora?"
    },
    {
      type: "wordbank",
      title: "Build the sentence: “I don't have a book.”",
      hint: "Put não before the verb.",
      source: "I don't have a book.",
      tokens: [
        "tem",
        "um",
        "Eu",
        "um",
        "tenho",
        "livro.",
        "não"
      ],
      answer: "Eu não tenho um livro."
    },
    {
      type: "type",
      title: "Translate into Portuguese: “Where do you live?”",
      hint: "Start with onde.",
      source: "Where do you live?",
      placeholder: "Onde você ...",
      accept: [
        "onde voce mora"
      ],
      answer: "Onde você mora?"
    }
  ]
};
