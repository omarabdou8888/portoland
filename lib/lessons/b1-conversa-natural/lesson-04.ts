import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  "id": "b1-conv-4-opiniao-hipoteses-e-narrativa",
  "steps": [
    {
      "type": "context",
      "eyebrow": "Conversa natural",
      "title": "Um plano para o fim de semana",
      "intro": "Read the dialogue. Notice how the speakers connect hypotheses, contrast, and conclusions.",
      "lines": [
        {
          "speaker": "Ana",
          "pt": "Caso chova no sábado, o que a gente faz?",
          "en": "If it rains on Saturday, what are we going to do?"
        },
        {
          "speaker": "Lucas",
          "pt": "Imagine que a gente fique em casa. Podemos cozinhar e ver um filme.",
          "en": "Suppose we stay home. We can cook and watch a movie."
        },
        {
          "speaker": "Ana",
          "pt": "Mesmo assim eu preferia sair. De certa forma, ficar em casa é cansativo.",
          "en": "Even so, I'd rather go out. In a way, staying home is tiring."
        },
        {
          "speaker": "Lucas",
          "pt": "Afinal de contas, você trabalhou a semana toda. Vamos escolher um lugar coberto.",
          "en": "After all, you worked all week. Let's choose a covered place."
        },
        {
          "speaker": "Ana",
          "pt": "Boa ideia. Quer dizer que o plano continua mesmo com chuva?",
          "en": "Good idea. So that means the plan continues even with rain?"
        },
        {
          "speaker": "Lucas",
          "pt": "Exatamente. Caso o tempo melhore, a gente passeia depois.",
          "en": "Exactly. If the weather improves, we'll take a walk afterward."
        }
      ],
      "note": "Register: caso is slightly formal; imagine que introduces a hypothetical; mesmo assim and de certa forma are neutral; afinal de contas is conversational. Recycle A2 chunks such as por outro lado, ou seja, portanto, devido a, enquanto isso, de repente and no final."
    },
    {
      "type": "vocab",
      "pt": "caso",
      "en": "in case, if (formal)",
      "example": "Caso chova, a festa será no salão.",
      "exampleEn": "If it rains, the party will be in the hall."
    },
    {
      "type": "vocab",
      "pt": "imagine que",
      "en": "imagine that, suppose",
      "example": "Imagine que você ganhou uma viagem.",
      "exampleEn": "Imagine that you won a trip."
    },
    {
      "type": "vocab",
      "pt": "mesmo assim",
      "en": "even so, still",
      "example": "Estava frio; mesmo assim, fomos à praia.",
      "exampleEn": "It was cold; even so, we went to the beach."
    },
    {
      "type": "vocab",
      "pt": "de certa forma",
      "en": "in a way, to some extent",
      "example": "De certa forma, ele tem razão.",
      "exampleEn": "In a way, he's right."
    },
    {
      "type": "vocab",
      "pt": "afinal de contas",
      "en": "after all",
      "example": "Afinal de contas, você trabalhou a semana toda.",
      "exampleEn": "After all, you worked all week."
    },
    {
      "type": "match",
      "title": "Match each chunk to its meaning.",
      "hint": "Pick a Portuguese chunk, then its English match.",
      "pairs": [
        {
          "pt": "caso",
          "en": "in case, if (formal)"
        },
        {
          "pt": "imagine que",
          "en": "imagine that, suppose"
        },
        {
          "pt": "mesmo assim",
          "en": "even so, still"
        },
        {
          "pt": "de certa forma",
          "en": "in a way, to some extent"
        },
        {
          "pt": "afinal de contas",
          "en": "after all"
        }
      ]
    },
    {
      "type": "fill",
      "title": "Complete the hypothetical.",
      "hint": "Use the slightly formal word for “if”.",
      "sentence": "___ chova, o evento será cancelado.",
      "options": [
        "Caso",
        "Mesmo assim",
        "Afinal de contas"
      ],
      "answer": "Caso"
    },
    {
      "type": "choice",
      "title": "Which reply softens an opinion?",
      "hint": "Use the expression that means “in a way”.",
      "options": [
        "De certa forma, concordo com você.",
        "Caso concordo com você.",
        "Afinal de contas não concordo nunca."
      ],
      "answer": "De certa forma, concordo com você."
    },
    {
      "type": "listen",
      "title": "Listen and choose what you hear.",
      "hint": "Press play as many times as you need.",
      "audio": "Caso chova, a festa será no salão.",
      "options": [
        "Caso chova, a festa será no salão.",
        "Mesmo assim, a festa será no salão.",
        "Afinal de contas, a festa será no salão.",
        "De certa forma, a festa será no salão."
      ],
      "answer": "Caso chova, a festa será no salão."
    },
    {
      "type": "type",
      "title": "Translate into Portuguese: “Even so, we went to the beach.”",
      "hint": "Start with Mesmo assim, ...",
      "source": "Even so, we went to the beach.",
      "placeholder": "Mesmo assim, ...",
      "answer": "Mesmo assim, fomos à praia.",
      "accept": [
        "Mesmo assim, fomos à praia.",
        "Mesmo assim, fomos à praia",
        "Mesmo assim fomos à praia."
      ]
    }
  ]
};
