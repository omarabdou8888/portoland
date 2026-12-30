import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  "id": "a2-conv-2-na-verdade-nem-acredito",
  "steps": [
    {
      "type": "context",
      "eyebrow": "Conversa natural",
      "title": "O ingresso caro",
      "intro": "Read the dialogue. Notice how reactions and fillers make the conversation sound natural.",
      "lines": [
        {
          "speaker": "Ana",
          "pt": "Cara, você viu o preço do ingresso?",
          "en": "Dude, did you see the ticket price?"
        },
        {
          "speaker": "Lucas",
          "pt": "Nem acredito! Nossa, está muito caro!",
          "en": "I can't believe it! Wow, it's very expensive!"
        },
        {
          "speaker": "Ana",
          "pt": "Na verdade, eu acho que vale a pena. O show é ótimo.",
          "en": "Actually, I think it's worth it. The show is great."
        },
        {
          "speaker": "Lucas",
          "pt": "Que isso! Duzentos reais é muito. Mas... tipo, podemos parcelar, então vamos.",
          "en": "Come on! Two hundred reais is a lot. But... like, we can pay in installments, so let's go."
        },
        {
          "speaker": "Ana",
          "pt": "É. Então vamos comprar hoje, assim não perdemos tempo.",
          "en": "Yeah. So let's buy them today, so we don't waste time."
        }
      ],
      "note": "Register: Cara, Nossa!, Que isso!, and Nem acredito! are informal and common among friends. Na verdade is neutral and often softens a correction. In Brazil, cara is like “dude” or “man”."
    },
    {
      "type": "vocab",
      "pt": "na verdade",
      "en": "actually, in fact",
      "example": "Na verdade, eu prefiro ficar em casa.",
      "exampleEn": "Actually, I prefer to stay home."
    },
    {
      "type": "vocab",
      "pt": "Nem acredito!",
      "en": "I can't believe it!",
      "example": "Nem acredito que você passou!",
      "exampleEn": "I can't believe you passed!"
    },
    {
      "type": "vocab",
      "pt": "Nossa!",
      "en": "Wow! Oh my!",
      "example": "Nossa, que lugar bonito!",
      "exampleEn": "Wow, what a beautiful place!"
    },
    {
      "type": "vocab",
      "pt": "Que isso!",
      "en": "Come on! You're kidding! No way!",
      "example": "Que isso, você não precisa pagar!",
      "exampleEn": "Come on, you don't need to pay!"
    },
    {
      "type": "vocab",
      "pt": "Cara",
      "en": "dude, man (informal)",
      "example": "Cara, isso foi incrível!",
      "exampleEn": "Man, that was incredible!"
    },
    {
      "type": "match",
      "title": "Match each expression to its meaning.",
      "hint": "Pick a Portuguese expression, then its English match.",
      "pairs": [
        {
          "pt": "na verdade",
          "en": "actually, in fact"
        },
        {
          "pt": "Nem acredito!",
          "en": "I can't believe it!"
        },
        {
          "pt": "Nossa!",
          "en": "Wow! Oh my!"
        },
        {
          "pt": "Que isso!",
          "en": "Come on! You're kidding!"
        },
        {
          "pt": "Cara",
          "en": "dude, man (informal)"
        }
      ]
    },
    {
      "type": "fill",
      "title": "Complete the reaction to good news.",
      "hint": "Use the expression that means “I can't believe it”.",
      "sentence": "___ que você passou no teste!",
      "options": [
        "Nem acredito",
        "Na verdade",
        "Cara"
      ],
      "answer": "Nem acredito"
    },
    {
      "type": "choice",
      "title": "Your friend says “Você não precisa pagar.” Which informal reply fits?",
      "hint": "Use the expression that means “Come on!”.",
      "options": [
        "Que isso!",
        "Na verdade, sim.",
        "Nem acredito."
      ],
      "answer": "Que isso!"
    },
    {
      "type": "listen",
      "title": "Listen and choose what you hear.",
      "hint": "Press play as many times as you need.",
      "audio": "Na verdade, eu prefiro ficar em casa.",
      "options": [
        "Na verdade, eu prefiro ficar em casa.",
        "Nem acredito, eu prefiro ficar em casa.",
        "Nossa, eu prefiro ficar em casa.",
        "Cara, eu prefiro ficar em casa."
      ],
      "answer": "Na verdade, eu prefiro ficar em casa."
    },
    {
      "type": "type",
      "title": "Translate into Portuguese: “I can't believe it!”",
      "hint": "Use the reaction with two words and an exclamation mark.",
      "source": "I can't believe it!",
      "placeholder": "Nem ...",
      "answer": "Nem acredito!",
      "accept": [
        "Nem acredito!",
        "Nem acredito"
      ]
    }
  ]
};
