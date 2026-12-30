import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  "id": "b1-conv-3-construcoes-e-colocacoes",
  "steps": [
    {
      "type": "context",
      "eyebrow": "Conversa natural",
      "title": "O projeto do curso",
      "intro": "Read the dialogue. Notice how the fixed chunks carry meaning beyond their individual words.",
      "lines": [
        {
          "speaker": "Ana",
          "pt": "Você vai levar a sério esse projeto do curso?",
          "en": "Are you going to take that course project seriously?"
        },
        {
          "speaker": "Lucas",
          "pt": "Vou. Quero fazer questão de entregar tudo no prazo.",
          "en": "I am. I want to make a point of delivering everything on time."
        },
        {
          "speaker": "Ana",
          "pt": "E você consegue dar conta de todas as matérias?",
          "en": "And can you keep up with all the subjects?"
        },
        {
          "speaker": "Lucas",
          "pt": "Acho que sim. Vai valer a pena no final.",
          "en": "I think so. It will be worth it in the end."
        },
        {
          "speaker": "Ana",
          "pt": "Espero que sim. Mas cai na real: o prazo é curto.",
          "en": "I hope so. But face it: the deadline is short."
        },
        {
          "speaker": "Lucas",
          "pt": "Verdade. Vou começar hoje mesmo.",
          "en": "True. I'll start today."
        }
      ],
      "note": "Register: levar a sério, fazer questão de, dar conta de and valer a pena are neutral and very common. Cair na real is informal — use it with friends and colleagues you are close to."
    },
    {
      "type": "vocab",
      "pt": "levar a sério",
      "en": "to take seriously",
      "example": "Você precisa levar seus estudos a sério.",
      "exampleEn": "You need to take your studies seriously."
    },
    {
      "type": "vocab",
      "pt": "fazer questão de",
      "en": "to insist on, make a point of",
      "example": "Ela fez questão de pagar a conta.",
      "exampleEn": "She insisted on paying the bill."
    },
    {
      "type": "vocab",
      "pt": "dar conta de",
      "en": "to manage, keep up with",
      "example": "Não consigo dar conta de tanto trabalho.",
      "exampleEn": "I can't keep up with so much work."
    },
    {
      "type": "vocab",
      "pt": "valer a pena",
      "en": "to be worth it",
      "example": "Vale a pena visitar a cidade antiga.",
      "exampleEn": "It's worth visiting the old town."
    },
    {
      "type": "vocab",
      "pt": "cair na real",
      "en": "to face reality, realize (informal)",
      "example": "Cai na real: o prazo termina amanhã.",
      "exampleEn": "Face it: the deadline ends tomorrow."
    },
    {
      "type": "match",
      "title": "Match each chunk to its meaning.",
      "hint": "Pick a Portuguese chunk, then its English match.",
      "pairs": [
        {
          "pt": "levar a sério",
          "en": "to take seriously"
        },
        {
          "pt": "fazer questão de",
          "en": "to insist on, make a point of"
        },
        {
          "pt": "dar conta de",
          "en": "to manage, keep up with"
        },
        {
          "pt": "valer a pena",
          "en": "to be worth it"
        },
        {
          "pt": "cair na real",
          "en": "to face reality, realize (informal)"
        }
      ]
    },
    {
      "type": "fill",
      "title": "Complete a frase.",
      "hint": "Use the chunk that means “to be worth it”.",
      "sentence": "O curso é difícil, mas vai ___ a pena no final.",
      "options": [
        "valer",
        "levar",
        "cair"
      ],
      "answer": "valer"
    },
    {
      "type": "choice",
      "title": "Which sentence means “She insisted on paying the bill”?",
      "hint": "Look for the chunk fazer questão de.",
      "options": [
        "Ela fez questão de pagar a conta.",
        "Ela deu conta de pagar a conta.",
        "Ela caiu na real e pagou a conta."
      ],
      "answer": "Ela fez questão de pagar a conta."
    },
    {
      "type": "listen",
      "title": "Listen and choose what you hear.",
      "hint": "Press play as many times as you need.",
      "audio": "Não consigo dar conta de tanto trabalho.",
      "options": [
        "Não consigo dar conta de tanto trabalho.",
        "Não consigo levar a sério de tanto trabalho.",
        "Não consigo fazer questão de tanto trabalho.",
        "Não consigo valer a pena de tanto trabalho."
      ],
      "answer": "Não consigo dar conta de tanto trabalho."
    },
    {
      "type": "type",
      "title": "Translate into Portuguese: “It's worth visiting the old town.”",
      "hint": "Start with Vale a pena ...",
      "source": "It's worth visiting the old town.",
      "placeholder": "Vale a pena ...",
      "answer": "Vale a pena visitar a cidade antiga.",
      "accept": [
        "Vale a pena visitar a cidade antiga.",
        "Vale a pena visitar a cidade antiga"
      ]
    }
  ]
};
