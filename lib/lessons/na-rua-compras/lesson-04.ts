import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  "id": "na-rua-compras-3-4",
  "steps": [
    {
      "type": "vocab",
      "pt": "obrigado por",
      "en": "thank you for",
      "example": "Obrigado por tudo!",
      "exampleEn": "Thank you for everything!"
    },
    {
      "type": "vocab",
      "pt": "por causa de",
      "en": "because of",
      "example": "Cheguei tarde por causa do trânsito.",
      "exampleEn": "I arrived late because of the traffic."
    },
    {
      "type": "vocab",
      "pt": "passar por",
      "en": "to pass by / through",
      "example": "A gente passa por aqui todo dia.",
      "exampleEn": "We pass by here every day."
    },
    {
      "type": "vocab",
      "pt": "para que",
      "en": "what for / so that",
      "example": "Para que você quer isso?",
      "exampleEn": "What do you want that for?"
    },
    {
      "type": "vocab",
      "pt": "por enquanto",
      "en": "for now",
      "example": "Por enquanto, estou só olhando.",
      "exampleEn": "For now, I'm just looking."
    },
    {
      "type": "vocab",
      "pt": "para sempre",
      "en": "forever",
      "example": "Vou lembrar disso para sempre.",
      "exampleEn": "I'll remember this forever."
    },
    {
      "type": "vocab",
      "pt": "pelo",
      "en": "through / by the (masculine)",
      "example": "Paguei pelo café.",
      "exampleEn": "I paid for the coffee."
    },
    {
      "type": "vocab",
      "pt": "pela praia",
      "en": "by / through the beach (por + a)",
      "example": "A gente passou pela praia.",
      "exampleEn": "We passed by the beach."
    },
    {
      "type": "grammar",
      "title": "Por ou para?",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Both por and para can translate as “for,” but they do different jobs. Para usually points forward — destination, purpose, recipient, or deadline. Por usually points to cause, exchange, route, or duration."
        },
        {
          "kind": "ruleBox",
          "items": [
            "para: destination / recipient / purpose: Vou para casa. Este livro é para você. Para que serve?",
            "por: cause / exchange / route / duration: Obrigado por tudo. Paguei pelo café. Passamos pela praia. Estudei por duas horas.",
            "Contractions: por + o = pelo · por + a = pela · por + os = pelos · por + as = pelas",
            "Compare: Este presente é para você. (recipient) / Obrigado por você ter vindo. (cause)"
          ]
        },
        {
          "kind": "note",
          "text": "Por enquanto means “for now,” and para sempre means “forever.” Learn these as fixed chunks."
        },
        {
          "kind": "examples",
          "items": [
            {
              "pt": "Obrigado por tudo!",
              "en": "Thank you for everything!",
              "speak": "Obrigado por tudo!"
            },
            {
              "pt": "Cheguei tarde por causa do trânsito.",
              "en": "I arrived late because of the traffic.",
              "speak": "Cheguei tarde por causa do trânsito."
            },
            {
              "pt": "Este livro é para você.",
              "en": "This book is for you.",
              "speak": "Este livro é para você."
            },
            {
              "pt": "Paguei pelo café.",
              "en": "I paid for the coffee.",
              "speak": "Paguei pelo café."
            },
            {
              "pt": "A gente passou pela praia.",
              "en": "We passed by the beach.",
              "speak": "A gente passou pela praia."
            }
          ]
        }
      ]
    },
    {
      "type": "choice",
      "title": "Complete: “Este presente é ___ você.”",
      "hint": "recipient",
      "options": [
        "para",
        "por",
        "pelo"
      ],
      "answer": "para"
    },
    {
      "type": "choice",
      "title": "Complete: “Obrigado ___ tudo!”",
      "hint": "cause or reason",
      "options": [
        "por",
        "para",
        "pelo"
      ],
      "answer": "por"
    },
    {
      "type": "choice",
      "title": "What does “Paguei pelo café” mean?",
      "options": [
        "I paid for the coffee.",
        "I paid the coffee forward.",
        "I bought coffee for now."
      ],
      "answer": "I paid for the coffee."
    },
    {
      "type": "match",
      "title": "Match each Portuguese phrase to its English meaning.",
      "hint": "Pick a Portuguese item, then its English match.",
      "pairs": [
        {
          "pt": "obrigado por",
          "en": "thank you for"
        },
        {
          "pt": "por causa de",
          "en": "because of"
        },
        {
          "pt": "para que",
          "en": "what for"
        },
        {
          "pt": "por enquanto",
          "en": "for now"
        },
        {
          "pt": "para sempre",
          "en": "forever"
        },
        {
          "pt": "passar por",
          "en": "to pass by"
        }
      ]
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "A gente passou ___ praia.",
      "options": [
        "pela",
        "pelo",
        "para"
      ],
      "answer": "pela"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Este livro é ___ você.",
      "options": [
        "para",
        "por",
        "pelo"
      ],
      "answer": "para"
    },
    {
      "type": "listen",
      "title": "Listen and choose what you hear.",
      "hint": "Press play as many times as you need.",
      "audio": "Cheguei tarde por causa do trânsito.",
      "options": [
        "Cheguei tarde por causa do trânsito.",
        "Cheguei tarde para o trânsito.",
        "Cheguei cedo por causa do trânsito.",
        "Cheguei tarde por causa da chuva."
      ],
      "answer": "Cheguei tarde por causa do trânsito."
    },
    {
      "type": "wordbank",
      "title": "Build the sentence: “We passed by the beach.”",
      "hint": "por + a = pela.",
      "source": "We passed by the beach.",
      "tokens": [
        "para",
        "passou",
        "praia.",
        "pela",
        "gente",
        "pelo",
        "A"
      ],
      "answer": "A gente passou pela praia."
    },
    {
      "type": "type",
      "title": "Translate into Portuguese: “Thank you for everything!”",
      "hint": "Use por for the reason.",
      "source": "Thank you for everything!",
      "placeholder": "Obrigado ...",
      "accept": [
        "obrigado por tudo",
        "obrigada por tudo"
      ],
      "answer": "Obrigado por tudo!"
    }
  ]
};
