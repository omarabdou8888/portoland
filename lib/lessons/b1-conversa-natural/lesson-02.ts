import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  "id": "b1-conv-2-girias-e-registro",
  "steps": [
    {
      "type": "context",
      "eyebrow": "Conversa natural",
      "title": "Marcando um encontro",
      "intro": "Read the dialogue between two classmates. Notice how informal the language is — and who they are talking to.",
      "lines": [
        {
          "speaker": "Ana",
          "pt": "Você vai à reunião do grupo de estudos amanhã?",
          "en": "Are you going to the study group meeting tomorrow?"
        },
        {
          "speaker": "Lucas",
          "pt": "Vou. Tô ligado que começa às nove, né?",
          "en": "I am. I'm aware it starts at nine, right?"
        },
        {
          "speaker": "Ana",
          "pt": "Isso. E depois vamos comer alguma coisa?",
          "en": "Right. And afterward shall we grab something to eat?"
        },
        {
          "speaker": "Lucas",
          "pt": "Demorou! Conheço um lugar mó bom perto da escola.",
          "en": "You bet! I know a really good place near the school."
        },
        {
          "speaker": "Ana",
          "pt": "Fechou. Na moral, preciso estudar para a prova também.",
          "en": "Deal. Seriously, I need to study for the test too."
        },
        {
          "speaker": "Lucas",
          "pt": "Então traz os livros. A gente estuda e conversa ao mesmo tempo.",
          "en": "Then bring your books. We can study and chat at the same time."
        }
      ],
      "note": "Register: all five chunks are informal Brazilian Portuguese — great with friends and classmates, not in formal emails or interviews. Neutral alternatives: combinado (for demorou/fechou), entendi (for tô ligado), muito (for mó), sério (for na moral)."
    },
    {
      "type": "vocab",
      "pt": "demorou",
      "en": "deal, you got it (informal agreement)",
      "example": "Você me ajuda com a mudança? — Demorou!",
      "exampleEn": "Can you help me move? — You bet!"
    },
    {
      "type": "vocab",
      "pt": "fechou",
      "en": "deal, agreed (informal)",
      "example": "Nos encontramos às oito? — Fechou!",
      "exampleEn": "Meet at eight? — Deal!"
    },
    {
      "type": "vocab",
      "pt": "tô ligado",
      "en": "I'm on it, I get it (informal)",
      "example": "A reunião começa às nove. — Tô ligado.",
      "exampleEn": "The meeting starts at nine. — Got it."
    },
    {
      "type": "vocab",
      "pt": "na moral",
      "en": "seriously, for real (informal)",
      "example": "Na moral, esse filme é muito bom.",
      "exampleEn": "Seriously, this movie is really good."
    },
    {
      "type": "vocab",
      "pt": "mó",
      "en": "very, really (slang)",
      "example": "Esse lugar é mó tranquilo.",
      "exampleEn": "This place is really chill."
    },
    {
      "type": "match",
      "title": "Match each chunk to its meaning.",
      "hint": "Pick a Portuguese chunk, then its English match.",
      "pairs": [
        {
          "pt": "demorou",
          "en": "deal, you got it (informal agreement)"
        },
        {
          "pt": "fechou",
          "en": "deal, agreed (informal)"
        },
        {
          "pt": "tô ligado",
          "en": "I'm on it, I get it (informal)"
        },
        {
          "pt": "na moral",
          "en": "seriously, for real (informal)"
        },
        {
          "pt": "mó",
          "en": "very, really (slang)"
        }
      ]
    },
    {
      "type": "fill",
      "title": "Complete o diálogo.",
      "hint": "Choose the informal way to say “got it”.",
      "sentence": "A reunião começa às nove. — ___!",
      "options": [
        "Tô ligado",
        "Demorou",
        "Mó"
      ],
      "answer": "Tô ligado"
    },
    {
      "type": "choice",
      "title": "Which message uses slang appropriately with a close friend?",
      "hint": "Slang belongs in informal conversation, not in a formal business message.",
      "options": [
        "Fechou, a gente se vê às oito!",
        "Prezado senhor, fechou a proposta comercial.",
        "Venho por meio desta informar que fechou o acordo."
      ],
      "answer": "Fechou, a gente se vê às oito!"
    },
    {
      "type": "listen",
      "title": "Listen and choose what you hear.",
      "hint": "Press play as many times as you need.",
      "audio": "Nos encontramos às oito? — Fechou!",
      "options": [
        "Nos encontramos às oito? — Fechou!",
        "Nos encontramos às oito? — Tô ligado!",
        "Nos encontramos às oito? — Mó bom!",
        "Nos encontramos às oito? — Na moral!"
      ],
      "answer": "Nos encontramos às oito? — Fechou!"
    },
    {
      "type": "type",
      "title": "Translate into Portuguese: “Can you help me move? — You bet!”",
      "hint": "Start with Você me ajuda com a mudança? — ...",
      "source": "Can you help me move? — You bet!",
      "placeholder": "Você me ajuda com a mudança? — ...",
      "answer": "Você me ajuda com a mudança? — Demorou!",
      "accept": [
        "Você me ajuda com a mudança? — Demorou!",
        "Você me ajuda com a mudança? Demorou!",
        "Você me ajuda com a mudança? — Demorou"
      ]
    }
  ]
};
