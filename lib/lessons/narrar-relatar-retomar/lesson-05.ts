import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  "id": "narrar-relatar-retomar-3-5",
  "steps": [
    {
      "type": "match",
      "title": "Review: match each phrase to its meaning.",
      "hint": "Pick a Portuguese item, then its English match.",
      "pairs": [
        {
          "pt": "com o qual",
          "en": "with which (formal)"
        },
        {
          "pt": "cujo livro",
          "en": "whose book"
        },
        {
          "pt": "comenta-se que",
          "en": "it is said that"
        },
        {
          "pt": "de acordo com",
          "en": "according to"
        },
        {
          "pt": "pediu que eu",
          "en": "asked that I"
        },
        {
          "pt": "sugeriu que",
          "en": "suggested that"
        },
        {
          "pt": "por esse motivo",
          "en": "for that reason"
        },
        {
          "pt": "em outras palavras",
          "en": "in other words"
        }
      ]
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "O lugar ___ cresci é pequeno.",
      "options": [
        "onde",
        "que",
        "cujo"
      ],
      "answer": "onde"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "O filme, ___ qual vi ontem, é ótimo.",
      "options": [
        "o",
        "a",
        "os"
      ],
      "answer": "o"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "___ acordo com o jornal, houve um acidente.",
      "options": [
        "De",
        "Por",
        "Em"
      ],
      "answer": "De"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Espera-se que o preço ___.",
      "options": [
        "caia",
        "cai",
        "caiu"
      ],
      "answer": "caia"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Ela sugeriu que a gente ___ mais cedo.",
      "options": [
        "saísse",
        "sai",
        "saiu"
      ],
      "answer": "saísse"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Chovia; ___ esse motivo, ficamos em casa.",
      "options": [
        "por",
        "em",
        "de"
      ],
      "answer": "por"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "___ isso em vista, vamos rever o plano.",
      "options": [
        "Tendo",
        "Tem",
        "Teve"
      ],
      "answer": "Tendo"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Ele me perguntou ___ eu queria.",
      "options": [
        "o que",
        "que",
        "quem"
      ],
      "answer": "o que"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Os ingressos ___ vendidos online.",
      "options": [
        "são",
        "é",
        "foi"
      ],
      "answer": "são"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "hint": "cujo agrees with livro (masculine singular).",
      "sentence": "O escritor ___ livro li é famoso.",
      "options": [
        "cujo",
        "cuja",
        "que"
      ],
      "answer": "cujo"
    },
    {
      "type": "choice",
      "title": "Which sentence is more formal?",
      "options": [
        "O projeto com o qual trabalho é novo.",
        "O projeto que eu trabalho é novo.",
        "O projeto onde eu trabalho é novo."
      ],
      "answer": "O projeto com o qual trabalho é novo."
    },
    {
      "type": "choice",
      "title": "Which sentence is impersonal?",
      "options": [
        "Comenta-se que vai chover.",
        "O jornal comentou que vai chover.",
        "Eu comentei que vai chover."
      ],
      "answer": "Comenta-se que vai chover."
    },
    {
      "type": "choice",
      "title": "How do you report “Me liga depois” with pedir?",
      "options": [
        "Ele pediu que eu ligasse depois.",
        "Ele pediu que eu ligo depois.",
        "Ele perguntou que eu ligasse depois."
      ],
      "answer": "Ele pediu que eu ligasse depois."
    },
    {
      "type": "choice",
      "title": "What does “em outras palavras” mean?",
      "options": [
        "in other words",
        "on the one hand",
        "for that reason"
      ],
      "answer": "in other words"
    },
    {
      "type": "choice",
      "title": "What does “Ela sugeriu que a gente saísse mais cedo” mean?",
      "options": [
        "She suggested that we leave earlier.",
        "She said we left earlier.",
        "She asked if we were leaving early."
      ],
      "answer": "She suggested that we leave earlier."
    },
    {
      "type": "listen",
      "title": "Listen and choose what you hear.",
      "hint": "Press play as many times as you need.",
      "audio": "De acordo com o jornal, houve um acidente.",
      "options": [
        "De acordo com o jornal, houve um acidente.",
        "De acordo com o jornal, não houve acidente.",
        "De acordo com a empresa, houve um acidente.",
        "Segundo o jornal, vai haver um acidente."
      ],
      "answer": "De acordo com o jornal, houve um acidente."
    },
    {
      "type": "wordbank",
      "title": "Build the sentence: “He is considered an expert.”",
      "hint": "Use ser + participle considerado.",
      "source": "He is considered an expert.",
      "tokens": [
        "Ele",
        "considera",
        "considerado",
        "foi",
        "um",
        "é",
        "especialista."
      ],
      "answer": "Ele é considerado um especialista."
    },
    {
      "type": "type",
      "title": "Translate into Portuguese: “He asked me what I wanted.”",
      "hint": "Use the imperfect queria.",
      "source": "He asked me what I wanted.",
      "placeholder": "Ele me perguntou o que ...",
      "accept": [
        "ele me perguntou o que eu queria",
        "ele perguntou o que eu queria"
      ],
      "answer": "Ele me perguntou o que eu queria."
    }
  ]
};
