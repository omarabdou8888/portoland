import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  "id": "a2-conv-1-construcoes-do-dia-a-dia",
  "steps": [
    {
      "type": "context",
      "eyebrow": "Conversa natural",
      "title": "O projeto novo",
      "intro": "Read the dialogue. Notice how the highlighted ideas are expressed as fixed chunks in Brazilian Portuguese.",
      "lines": [
        {
          "speaker": "Ana",
          "pt": "Você soube do novo projeto da escola?",
          "en": "Did you hear about the school's new project?"
        },
        {
          "speaker": "Lucas",
          "pt": "Fiquei sabendo ontem. Será que vai dar certo?",
          "en": "I heard about it yesterday. Do you think it will work out?"
        },
        {
          "speaker": "Ana",
          "pt": "Acho que sim, mas temos que prestar atenção nos detalhes.",
          "en": "I think so, but we have to pay attention to the details."
        },
        {
          "speaker": "Lucas",
          "pt": "Concordo. Tenho vontade de começar hoje, mas não quero perder tempo com reuniões longas.",
          "en": "I agree. I feel like starting today, but I don't want to waste time with long meetings."
        },
        {
          "speaker": "Ana",
          "pt": "Então vamos começar depois do banho e do café. Pode deixar que eu organizo a primeira parte.",
          "en": "Then let's start after a shower and coffee. Leave it to me and I'll organize the first part."
        },
        {
          "speaker": "Lucas",
          "pt": "Combinado! Vai dar certo.",
          "en": "Deal! It's going to work out."
        }
      ],
      "note": "Register: all six chunks are neutral to informal and very common in Brazil. Use them in conversation and messages with friends or colleagues."
    },
    {
      "type": "vocab",
      "pt": "dar certo",
      "en": "to work out, go well",
      "example": "O plano vai dar certo.",
      "exampleEn": "The plan is going to work out."
    },
    {
      "type": "vocab",
      "pt": "ficar sabendo",
      "en": "to find out, hear about",
      "example": "Fiquei sabendo da festa ontem.",
      "exampleEn": "I heard about the party yesterday."
    },
    {
      "type": "vocab",
      "pt": "ter vontade de",
      "en": "to feel like (doing something)",
      "example": "Tenho vontade de comer uma pizza.",
      "exampleEn": "I feel like eating pizza."
    },
    {
      "type": "vocab",
      "pt": "tomar banho",
      "en": "to take a shower or bath",
      "example": "Vou tomar banho antes de sair.",
      "exampleEn": "I'm going to take a shower before going out."
    },
    {
      "type": "vocab",
      "pt": "prestar atenção",
      "en": "to pay attention",
      "example": "Preste atenção na explicação.",
      "exampleEn": "Pay attention to the explanation."
    },
    {
      "type": "vocab",
      "pt": "perder tempo",
      "en": "to waste time",
      "example": "Não quero perder tempo com isso.",
      "exampleEn": "I don't want to waste time with that."
    },
    {
      "type": "match",
      "title": "Match each chunk to its meaning.",
      "hint": "Pick a Portuguese chunk, then its English match.",
      "pairs": [
        {
          "pt": "dar certo",
          "en": "to work out, go well"
        },
        {
          "pt": "ficar sabendo",
          "en": "to find out, hear about"
        },
        {
          "pt": "ter vontade de",
          "en": "to feel like (doing something)"
        },
        {
          "pt": "tomar banho",
          "en": "to take a shower or bath"
        },
        {
          "pt": "prestar atenção",
          "en": "to pay attention"
        },
        {
          "pt": "perder tempo",
          "en": "to waste time"
        }
      ]
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "hint": "Use the chunk that means “to work out”.",
      "sentence": "O plano vai ___. Vai ficar tudo bem.",
      "options": [
        "dar certo",
        "ficar sabendo",
        "ter vontade de"
      ],
      "answer": "dar certo"
    },
    {
      "type": "choice",
      "title": "Which sentence means “I feel like eating pizza”?",
      "hint": "Look for the chunk ter vontade de.",
      "options": [
        "Tenho vontade de comer pizza.",
        "Fiquei sabendo da pizza.",
        "Não quero perder tempo com pizza."
      ],
      "answer": "Tenho vontade de comer pizza."
    },
    {
      "type": "listen",
      "title": "Listen and choose what you hear.",
      "hint": "Press play as many times as you need.",
      "audio": "Fiquei sabendo da festa ontem.",
      "options": [
        "Fiquei sabendo da festa ontem.",
        "Tenho vontade de ir à festa ontem.",
        "Não quero perder tempo na festa ontem.",
        "Prestei atenção na festa ontem."
      ],
      "answer": "Fiquei sabendo da festa ontem."
    },
    {
      "type": "type",
      "title": "Translate into Portuguese: “I feel like eating pizza.”",
      "hint": "Start with Tenho vontade de...",
      "source": "I feel like eating pizza.",
      "placeholder": "Tenho vontade de ...",
      "answer": "Tenho vontade de comer pizza.",
      "accept": [
        "Tenho vontade de comer pizza.",
        "Tenho vontade de comer pizza",
        "Eu tenho vontade de comer pizza."
      ]
    }
  ]
};
