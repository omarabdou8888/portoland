import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  "id": "b1-conv-1-idiomas-e-proverbios",
  "steps": [
    {
      "type": "context",
      "eyebrow": "Conversa natural",
      "title": "Deixa pra lá",
      "intro": "Read the dialogue. Notice how the idioms and proverbs appear naturally in a conversation about a job interview.",
      "lines": [
        {
          "speaker": "Ana",
          "pt": "Você vai tentar a vaga de estágio naquela empresa?",
          "en": "Are you going to try for the internship at that company?"
        },
        {
          "speaker": "Lucas",
          "pt": "Vou sim. Quem não arrisca não petisca!",
          "en": "Yes, I am. Nothing ventured, nothing gained!"
        },
        {
          "speaker": "Ana",
          "pt": "Boa atitude. E se você chegar tarde na entrevista?",
          "en": "Good attitude. And what if you arrive late for the interview?"
        },
        {
          "speaker": "Lucas",
          "pt": "Não vou deixar nada para a hora H. Vou sair cedo de casa.",
          "en": "I won't leave anything to the last minute. I'll leave home early."
        },
        {
          "speaker": "Ana",
          "pt": "E se der tudo errado?",
          "en": "And if everything goes wrong?"
        },
        {
          "speaker": "Lucas",
          "pt": "Deixa pra lá! Se não der certo, procuro outra oportunidade e ponho a mão na massa de novo.",
          "en": "Never mind! If it doesn't work out, I'll look for another opportunity and get down to work again."
        }
      ],
      "note": "Register: proverbs and idioms are common in informal conversation. “Quem não arrisca não petisca” is playful; “deixa pra lá” softens a disappointment; “pôr a mão na massa” is neutral-informal. Avoid them in very formal writing."
    },
    {
      "type": "vocab",
      "pt": "deixa pra lá",
      "en": "never mind, let it go",
      "example": "Não foi nada grave, deixa pra lá.",
      "exampleEn": "It wasn't anything serious, let it go."
    },
    {
      "type": "vocab",
      "pt": "na hora H",
      "en": "at the last minute, when it matters",
      "example": "Ele apareceu na hora H.",
      "exampleEn": "He showed up at the last minute."
    },
    {
      "type": "vocab",
      "pt": "pôr a mão na massa",
      "en": "to get down to work, pitch in",
      "example": "Vamos pôr a mão na massa e terminar isso hoje.",
      "exampleEn": "Let's get down to work and finish this today."
    },
    {
      "type": "vocab",
      "pt": "dar com a cara na porta",
      "en": "to find nobody home, be turned away",
      "example": "Fui visitar meu tio, mas dei com a cara na porta.",
      "exampleEn": "I went to visit my uncle, but nobody was home."
    },
    {
      "type": "vocab",
      "pt": "quem não arrisca não petisca",
      "en": "nothing ventured, nothing gained",
      "example": "Vou tentar a vaga. Quem não arrisca não petisca!",
      "exampleEn": "I'm going to try for the position. Nothing ventured, nothing gained!"
    },
    {
      "type": "match",
      "title": "Match each chunk to its meaning.",
      "hint": "Pick a Portuguese chunk, then its English match.",
      "pairs": [
        {
          "pt": "deixa pra lá",
          "en": "never mind, let it go"
        },
        {
          "pt": "na hora H",
          "en": "at the last minute, when it matters"
        },
        {
          "pt": "pôr a mão na massa",
          "en": "to get down to work, pitch in"
        },
        {
          "pt": "dar com a cara na porta",
          "en": "to find nobody home, be turned away"
        },
        {
          "pt": "quem não arrisca não petisca",
          "en": "nothing ventured, nothing gained"
        }
      ]
    },
    {
      "type": "fill",
      "title": "Complete o provérbio.",
      "hint": "Use the proverb that means “nothing ventured, nothing gained”.",
      "sentence": "Se você não tentar, nunca vai saber. ___!",
      "options": [
        "Quem não arrisca não petisca",
        "Deixa pra lá",
        "Na hora H"
      ],
      "answer": "Quem não arrisca não petisca"
    },
    {
      "type": "choice",
      "title": "Your friend is nervous before a big presentation. Which expression helps them relax and try anyway?",
      "hint": "Choose the playful proverb about taking a chance.",
      "options": [
        "Quem não arrisca não petisca!",
        "Dar com a cara na porta!",
        "Na hora H!"
      ],
      "answer": "Quem não arrisca não petisca!"
    },
    {
      "type": "listen",
      "title": "Listen and choose what you hear.",
      "hint": "Press play as many times as you need.",
      "audio": "Vamos pôr a mão na massa e terminar isso hoje.",
      "options": [
        "Vamos pôr a mão na massa e terminar isso hoje.",
        "Vamos deixar pra lá e terminar isso hoje.",
        "Vamos dar com a cara na porta e terminar isso hoje.",
        "Vamos chegar na hora H e terminar isso hoje."
      ],
      "answer": "Vamos pôr a mão na massa e terminar isso hoje."
    },
    {
      "type": "type",
      "title": "Translate into Portuguese: “Don't worry, never mind.”",
      "hint": "Start with Não se preocupe, ...",
      "source": "Don't worry, never mind.",
      "placeholder": "Não se preocupe, ...",
      "answer": "Não se preocupe, deixa pra lá.",
      "accept": [
        "Não se preocupe, deixa pra lá.",
        "Não se preocupe, deixa pra lá",
        "Deixa pra lá."
      ]
    }
  ]
};
