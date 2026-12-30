import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  "id": "a2-conv-4-contando-e-imaginando",
  "steps": [
    {
      "type": "context",
      "eyebrow": "Conversa natural",
      "title": "A viagem cancelada",
      "intro": "Read the dialogue. Notice the new connectors and how A1 storytelling chunks come back.",
      "lines": [
        {
          "speaker": "Ana",
          "pt": "Você foi à praia no domingo?",
          "en": "Did you go to the beach on Sunday?"
        },
        {
          "speaker": "Lucas",
          "pt": "Não. O passeio foi cancelado devido à chuva.",
          "en": "No. The trip was canceled because of the rain."
        },
        {
          "speaker": "Ana",
          "pt": "Que pena! E o que vocês fizeram?",
          "en": "What a shame! And what did you do?"
        },
        {
          "speaker": "Lucas",
          "pt": "De repente, meu primo sugeriu um cinema. Depois disso, ficamos lá a tarde toda.",
          "en": "Suddenly, my cousin suggested a movie theater. After that, we stayed there all afternoon."
        },
        {
          "speaker": "Lucas",
          "pt": "No final, foi ótimo. Portanto, nada de tristeza!",
          "en": "In the end, it was great. So, no sadness!"
        },
        {
          "speaker": "Ana",
          "pt": "Boa! E se no próximo domingo fizer sol?",
          "en": "Nice! And what if it's sunny next Sunday?"
        },
        {
          "speaker": "Lucas",
          "pt": "Aí vamos tentar de novo!",
          "en": "Then we'll try again!"
        }
      ],
      "note": "Notice: portanto, devido a..., and depois disso are new at A2. Por isso, De repente, No final..., and E se...? came from A1 and keep working together with them."
    },
    {
      "type": "vocab",
      "pt": "portanto",
      "en": "therefore, so",
      "example": "Ela estudou muito; portanto, passou.",
      "exampleEn": "She studied a lot; therefore, she passed."
    },
    {
      "type": "vocab",
      "pt": "devido a...",
      "en": "due to, because of",
      "example": "O voo atrasou devido à chuva.",
      "exampleEn": "The flight was delayed because of the rain."
    },
    {
      "type": "vocab",
      "pt": "depois disso",
      "en": "after that",
      "example": "Depois disso, fomos embora.",
      "exampleEn": "After that, we left."
    },
    {
      "type": "vocab",
      "pt": "E se...?",
      "en": "What if...?",
      "example": "E se chover amanhã?",
      "exampleEn": "What if it rains tomorrow?"
    },
    {
      "type": "vocabBatch",
      "title": "Relembrando do A1",
      "hint": "These storytelling chunks came back in the dialogue.",
      "recycle": true,
      "items": [
        {
          "pt": "Por isso",
          "en": "That's why; so"
        },
        {
          "pt": "De repente",
          "en": "Suddenly"
        },
        {
          "pt": "No final",
          "en": "In the end"
        }
      ]
    },
    {
      "type": "match",
      "title": "Match each chunk to its meaning.",
      "hint": "Pick a Portuguese chunk, then its English match.",
      "pairs": [
        {
          "pt": "portanto",
          "en": "therefore, so"
        },
        {
          "pt": "devido a...",
          "en": "due to, because of"
        },
        {
          "pt": "depois disso",
          "en": "after that"
        },
        {
          "pt": "E se...?",
          "en": "What if...?"
        }
      ]
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "hint": "Use the expression that means “because of”.",
      "sentence": "O atraso aconteceu ___ problemas técnicos.",
      "options": [
        "devido a",
        "portanto",
        "E se"
      ],
      "answer": "devido a"
    },
    {
      "type": "choice",
      "title": "Which sentence introduces a hypothetical?",
      "hint": "Look for the question that starts with E se...",
      "options": [
        "E se chover amanhã?",
        "Depois disso, fomos embora.",
        "Portanto, eu concordo."
      ],
      "answer": "E se chover amanhã?"
    },
    {
      "type": "listen",
      "title": "Listen and choose what you hear.",
      "hint": "Press play as many times as you need.",
      "audio": "Depois disso, fomos embora.",
      "options": [
        "Depois disso, fomos embora.",
        "Portanto, fomos embora.",
        "Devido à chuva, fomos embora.",
        "E se fôssemos embora?"
      ],
      "answer": "Depois disso, fomos embora."
    },
    {
      "type": "type",
      "title": "Translate into Portuguese: “What if it rains tomorrow?”",
      "hint": "Start with E se...",
      "source": "What if it rains tomorrow?",
      "placeholder": "E se ...?",
      "answer": "E se chover amanhã?",
      "accept": [
        "E se chover amanhã?",
        "E se chover amanhã",
        "E se chuver amanhã?"
      ]
    }
  ]
};
