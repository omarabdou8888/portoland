import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "necessidades-perguntas-3-3",
  steps: [
    {
      type: "vocab",
      ranks: [328],
      pt: "sim",
      en: "yes",
      example: "Sim, por favor.",
      exampleEn: "Yes, please."
    },
    {
      type: "vocab",
      pt: "não",
      en: "no, not",
      example: "Não, obrigado.",
      exampleEn: "No, thank you."
    },
    {
      type: "vocab",
      ranks: [39],
      pt: "também",
      en: "also, too",
      example: "Eu também.",
      exampleEn: "Me too."
    },
    {
      type: "vocab",
      pt: "não sei",
      en: "I don't know",
      example: "Não sei.",
      exampleEn: "I don't know."
    },
    {
      type: "vocab",
      pt: "não tem problema",
      en: "no problem",
      example: "Não tem problema.",
      exampleEn: "No problem."
    },
    {
      type: "vocab",
      pt: "desculpa",
      en: "sorry",
      example: "Desculpa!",
      exampleEn: "Sorry!"
    },
    {
      type: "vocab",
      pt: "com licença",
      en: "excuse me",
      example: "Com licença.",
      exampleEn: "Excuse me."
    },
    {
      type: "vocab",
      pt: "por favor",
      en: "please",
      example: "Um café, por favor.",
      exampleEn: "A coffee, please."
    },
    {
      type: "grammar",
      title: "Negation and yes/no questions",
      blocks: [
        {
          kind: "paragraph",
          text: "To make a sentence negative, put não before the verb. To ask a yes/no question, keep the words in the same order and let your voice rise at the end."
        },
        {
          kind: "ruleBox",
          items: [
            "Negative: não + verb — Eu não sei. · A gente não tem café. · Ela não está em casa.",
            "Yes/no question: same word order, rising intonation — Você fala português? · Você tem um livro?",
            "Short answers: Sim, eu tenho. · Não, eu não tenho. · Não sei.",
            "Useful polite phrases: Por favor. · Com licença. · Desculpa. · Não tem problema."
          ]
        },
        {
          kind: "note",
          text: "In Brazilian Portuguese, “não” comes right before the verb. You do not need a helper verb like “do” in English: Não quero. = I don't want to."
        },
        {
          kind: "examples",
          items: [
            {
              pt: "Eu não falo espanhol.",
              en: "I don't speak Spanish.",
              speak: "Eu não falo espanhol."
            },
            {
              pt: "A gente não tem café.",
              en: "We don't have coffee.",
              speak: "A gente não tem café."
            },
            {
              pt: "Você fala português?",
              en: "Do you speak Portuguese?",
              speak: "Você fala português?"
            },
            {
              pt: "Você tem um livro?",
              en: "Do you have a book?",
              speak: "Você tem um livro?"
            },
            {
              pt: "Sim, eu tenho.",
              en: "Yes, I do.",
              speak: "Sim, eu tenho."
            }
          ]
        }
      ]
    },
    {
      type: "choice",
      title: "How do you make a statement negative in Portuguese?",
      options: [
        "Put não before the verb.",
        "Put no after the verb.",
        "Add -n't to the verb."
      ],
      answer: "Put não before the verb."
    },
    {
      type: "choice",
      title: "Which sentence means “I don't know”?",
      options: [
        "Não sei.",
        "Não quero.",
        "Sim, sei."
      ],
      answer: "Não sei."
    },
    {
      type: "choice",
      title: "How does a yes/no question usually differ from a statement in spoken Brazilian Portuguese?",
      options: [
        "Mainly by rising intonation.",
        "By moving the verb to the start.",
        "By adding -ne to the verb."
      ],
      answer: "Mainly by rising intonation."
    },
    {
      type: "match",
      title: "Match each phrase to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        {
          pt: "sim",
          en: "yes"
        },
        {
          pt: "não",
          en: "no / not"
        },
        {
          pt: "também",
          en: "also / too"
        },
        {
          pt: "não sei",
          en: "I don't know"
        },
        {
          pt: "por favor",
          en: "please"
        },
        {
          pt: "com licença",
          en: "excuse me"
        }
      ]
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
      hint: "Make the sentence negative."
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
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "Você tem um livro?",
      options: [
        "Você tem um livro?",
        "Você tem um café?",
        "Você tem uma amiga?",
        "Você tem uma mesa?"
      ],
      answer: "Você tem um livro?"
    },
    {
      type: "wordbank",
      title: "Build the sentence: “I don't have coffee.”",
      hint: "Put não before the verb.",
      source: "I don't have coffee.",
      tokens: [
        "tem",
        "café.",
        "tenho",
        "Eu",
        "não",
        "sim"
      ],
      answer: "Eu não tenho café."
    },
    {
      type: "type",
      title: "Translate into Portuguese: “No problem.”",
      hint: "Remember the tilde on não.",
      source: "No problem.",
      placeholder: "Não tem ...",
      accept: [
        "nao tem problema"
      ],
      answer: "Não tem problema."
    }
  ]
};
