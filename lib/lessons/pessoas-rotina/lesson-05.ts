import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "pessoas-rotina-2-5",
  steps: [
    {
      type: "match",
      title: "Review: match each phrase to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        {
          pt: "bonita",
          en: "beautiful (fem.)"
        },
        {
          pt: "novo",
          en: "new (masc.)"
        },
        {
          pt: "eu falo",
          en: "I speak"
        },
        {
          pt: "a gente mora",
          en: "we live"
        },
        {
          pt: "minha amiga",
          en: "my friend (female)"
        },
        {
          pt: "nosso país",
          en: "our country"
        },
        {
          pt: "esse livro",
          en: "this book"
        },
        {
          pt: "aquela cidade",
          en: "that city over there"
        }
      ]
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "A cidade é ___.",
      options: [
        "bonita",
        "bonito",
        "bonitas"
      ],
      answer: "bonita",
      hint: "Cidade is feminine singular."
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
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Eu ___ português.",
      options: [
        "falo",
        "fala",
        "falamos"
      ],
      answer: "falo",
      hint: "The eu ending is -o."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "A gente ___ em casa.",
      options: [
        "mora",
        "moramos",
        "moram"
      ],
      answer: "mora",
      hint: "A gente uses the ela/ele/você form."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Nós ___ em casa.",
      options: [
        "trabalhamos",
        "trabalha",
        "trabalho"
      ],
      answer: "trabalhamos",
      hint: "The nós ending is -amos."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "A Ana ___ português.",
      options: [
        "estuda",
        "estudo",
        "estudam"
      ],
      answer: "estuda",
      hint: "Ana = ela."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Eu gosto ___ café.",
      options: [
        "de",
        "em",
        "para"
      ],
      answer: "de",
      hint: "Gostar needs de."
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
      sentence: "Nossa cidade ___ bonita.",
      options: [
        "é",
        "são",
        "estou"
      ],
      answer: "é",
      hint: "Cidade is singular; use ser."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "A casa ___ é grande.",
      options: [
        "deles",
        "dele",
        "delas"
      ],
      answer: "deles",
      hint: "Their house, for a masculine or mixed group."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "___ livro é novo.",
      options: [
        "Este",
        "Esta",
        "Estes"
      ],
      answer: "Este",
      hint: "Livro is masculine singular."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "___ cidade é bonita.",
      options: [
        "Aquela",
        "Aquele",
        "Aquelas"
      ],
      answer: "Aquela",
      hint: "Cidade is feminine singular."
    },
    {
      type: "choice",
      title: "Which sentence says “We need water”?",
      options: [
        "A gente precisa de água.",
        "A gente gosta de água.",
        "A gente compra água."
      ],
      answer: "A gente precisa de água."
    },
    {
      type: "choice",
      title: "You want to say “my friends” for a mixed or masculine group. Which is correct?",
      options: [
        "meus amigos",
        "minhas amigos",
        "meu amigos"
      ],
      answer: "meus amigos"
    },
    {
      type: "choice",
      title: "Which sentence uses “this book” naturally in everyday Brazilian Portuguese?",
      options: [
        "Esse livro é novo.",
        "Aquele livro é novo.",
        "Essa livro é novo."
      ],
      answer: "Esse livro é novo."
    },
    {
      type: "choice",
      title: "What does “A gente mora em São Paulo.” mean?",
      options: [
        "We live in São Paulo.",
        "They live in São Paulo.",
        "We work in São Paulo."
      ],
      answer: "We live in São Paulo."
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "A gente precisa de água.",
      options: [
        "A gente precisa de água.",
        "A gente gosta de água.",
        "A gente compra água.",
        "A gente precisa de café."
      ],
      answer: "A gente precisa de água."
    },
    {
      type: "wordbank",
      title: "Build the sentence: “My friend is friendly.”",
      hint: "Amiga is feminine.",
      source: "My friend is friendly.",
      tokens: [
        "Minha",
        "Meu",
        "é",
        "amiga",
        "simpática.",
        "simpático"
      ],
      answer: "Minha amiga é simpática."
    },
    {
      type: "type",
      title: "Translate into Portuguese: “Our city is beautiful.”",
      hint: "Cidade is feminine.",
      source: "Our city is beautiful.",
      placeholder: "Nossa cidade ...",
      accept: [
        "nossa cidade e bonita"
      ],
      answer: "Nossa cidade é bonita."
    }
  ]
};
