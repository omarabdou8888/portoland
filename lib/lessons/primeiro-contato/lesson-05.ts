import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "primeiro-contato-1-5",
  steps: [
    {
      type: "match",
      title: "Review: match each phrase to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        {
          pt: "oi",
          en: "hi"
        },
        {
          pt: "bom dia",
          en: "good morning"
        },
        {
          pt: "prazer",
          en: "nice to meet you"
        },
        {
          pt: "eu sou",
          en: "I am (identity)"
        },
        {
          pt: "ela está",
          en: "she is (state)"
        },
        {
          pt: "o livro",
          en: "the book"
        },
        {
          pt: "as cidades",
          en: "the cities"
        },
        {
          pt: "uma amiga",
          en: "a friend (female)"
        }
      ]
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Oi! Eu ___ a Ana.",
      options: [
        "sou",
        "estou",
        "é"
      ],
      answer: "sou",
      hint: "Introducing yourself uses ser."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "A gente ___ em casa.",
      options: [
        "está",
        "é",
        "estamos"
      ],
      answer: "está",
      hint: "Location with a gente."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Ela ___ cansada hoje.",
      options: [
        "está",
        "é",
        "sou"
      ],
      answer: "está",
      hint: "A temporary state uses estar."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Nós ___ do Brasil.",
      options: [
        "somos",
        "estamos",
        "são"
      ],
      answer: "somos",
      hint: "Origin with nós uses ser."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "___ livros são bons.",
      options: [
        "Os",
        "As",
        "O"
      ],
      answer: "Os",
      hint: "Livros is masculine plural."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "A cidade ___ bonita.",
      options: [
        "é",
        "são",
        "estou"
      ],
      answer: "é",
      hint: "A characteristic uses ser."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Eu quero ___ café, por favor.",
      options: [
        "um",
        "uma",
        "umas"
      ],
      answer: "um",
      hint: "Café is masculine singular."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "___ água está boa.",
      options: [
        "A",
        "O",
        "Um"
      ],
      answer: "A",
      hint: "Água is feminine singular."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Umas amigas ___ em casa.",
      options: [
        "estão",
        "está",
        "são"
      ],
      answer: "estão",
      hint: "Amigas is plural; location uses estar."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Você ___ o Lucas?",
      options: [
        "é",
        "está",
        "sou"
      ],
      answer: "é",
      hint: "Identity uses ser."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "A mulher ___ simpática.",
      options: [
        "é",
        "estão",
        "sou"
      ],
      answer: "é",
      hint: "A characteristic uses ser."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "As cidades ___ grandes.",
      options: [
        "são",
        "é",
        "está"
      ],
      answer: "são",
      hint: "Cidades is plural; use the plural form of ser."
    },
    {
      type: "choice",
      title: "Which sentence says “I am fine” as a temporary state?",
      options: [
        "Eu estou bem.",
        "Eu sou bem.",
        "Eu estou do Brasil."
      ],
      answer: "Eu estou bem."
    },
    {
      type: "choice",
      title: "Which sentence is correct for “She is from Brazil”?",
      options: [
        "Ela é do Brasil.",
        "Ela está do Brasil.",
        "Ela é no Brasil."
      ],
      answer: "Ela é do Brasil."
    },
    {
      type: "choice",
      title: "Which article goes with “países”?",
      options: [
        "os",
        "as",
        "umas"
      ],
      answer: "os"
    },
    {
      type: "choice",
      title: "A new friend says “Prazer!” What do they mean?",
      options: [
        "Nice to meet you!",
        "Good night!",
        "See you tomorrow!"
      ],
      answer: "Nice to meet you!"
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "A gente está em casa.",
      options: [
        "A gente está em casa.",
        "A gente é em casa.",
        "Umas amigas estão em casa.",
        "A gente está no trabalho."
      ],
      answer: "A gente está em casa."
    },
    {
      type: "wordbank",
      title: "Build the sentence: “The cities are beautiful.”",
      hint: "Cidades is feminine plural.",
      source: "The cities are beautiful.",
      tokens: [
        "As",
        "bonitos",
        "Os",
        "bonitas.",
        "são",
        "cidades"
      ],
      answer: "As cidades são bonitas."
    },
    {
      type: "type",
      title: "Translate into Portuguese: “I am tired today.”",
      hint: "Use estar for a temporary state. The speaker can also be female.",
      source: "I am tired today.",
      placeholder: "Eu estou ...",
      accept: [
        "eu estou cansado hoje",
        "eu estou cansada hoje"
      ],
      answer: "Eu estou cansado hoje."
    }
  ]
};
