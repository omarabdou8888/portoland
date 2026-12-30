import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  "id": "a2-conv-3-concordar-discordar-explicar",
  "steps": [
    {
      "type": "context",
      "eyebrow": "Conversa natural",
      "title": "Uma ideia diferente",
      "intro": "Read the dialogue. Notice how the speakers disagree politely and repair misunderstandings.",
      "lines": [
        {
          "speaker": "Ana",
          "pt": "Eu acho que a gente deve vender o carro e andar de ônibus.",
          "en": "I think we should sell the car and go by bus."
        },
        {
          "speaker": "Lucas",
          "pt": "Não concordo muito. E se chover? Por outro lado, economizamos dinheiro.",
          "en": "I don't really agree. What if it rains? On the other hand, we save money."
        },
        {
          "speaker": "Ana",
          "pt": "O que você quer dizer?",
          "en": "What do you mean?"
        },
        {
          "speaker": "Lucas",
          "pt": "Quero dizer que o ônibus é bom, ou seja, é uma opção barata. Mas o carro dá mais liberdade.",
          "en": "I mean that the bus is good, that is, it's a cheap option. But the car gives more freedom."
        },
        {
          "speaker": "Ana",
          "pt": "Entendi. Enquanto isso, podemos guardar dinheiro e decidir no ano que vem.",
          "en": "I see. Meanwhile, we can save money and decide next year."
        }
      ],
      "note": "Register: Não concordo muito... is a soft way to disagree; it is less direct than Discordo. O que você quer dizer? is neutral and repairs misunderstandings politely."
    },
    {
      "type": "vocab",
      "pt": "Não concordo muito...",
      "en": "I don't really agree...",
      "example": "Não concordo muito com essa ideia.",
      "exampleEn": "I don't really agree with that idea."
    },
    {
      "type": "vocab",
      "pt": "O que você quer dizer?",
      "en": "What do you mean?",
      "example": "O que você quer dizer com isso?",
      "exampleEn": "What do you mean by that?"
    },
    {
      "type": "vocab",
      "pt": "Ou seja",
      "en": "that is, in other words",
      "example": "Ele é meu vizinho, ou seja, mora ao lado.",
      "exampleEn": "He is my neighbor, that is, he lives next door."
    },
    {
      "type": "vocab",
      "pt": "quer dizer que...",
      "en": "that means...; do you mean that...?",
      "example": "Isso quer dizer que você vai?",
      "exampleEn": "Does that mean you are going?"
    },
    {
      "type": "vocab",
      "pt": "Por outro lado",
      "en": "on the other hand",
      "example": "Por outro lado, a ideia tem vantagens.",
      "exampleEn": "On the other hand, the idea has advantages."
    },
    {
      "type": "vocab",
      "pt": "enquanto isso",
      "en": "meanwhile",
      "example": "Eu cozinho; enquanto isso, você arruma a mesa.",
      "exampleEn": "I cook; meanwhile, you set the table."
    },
    {
      "type": "match",
      "title": "Match each chunk to its meaning.",
      "hint": "Pick a Portuguese chunk, then its English match.",
      "pairs": [
        {
          "pt": "Não concordo muito...",
          "en": "I don't really agree..."
        },
        {
          "pt": "O que você quer dizer?",
          "en": "What do you mean?"
        },
        {
          "pt": "Ou seja",
          "en": "that is, in other words"
        },
        {
          "pt": "quer dizer que...",
          "en": "that means...; do you mean that...?"
        },
        {
          "pt": "Por outro lado",
          "en": "on the other hand"
        },
        {
          "pt": "enquanto isso",
          "en": "meanwhile"
        }
      ]
    },
    {
      "type": "fill",
      "title": "Complete the explanation.",
      "hint": "Use the phrase that introduces a restatement.",
      "sentence": "Ele é meu vizinho, ___ mora ao lado.",
      "options": [
        "ou seja",
        "por outro lado",
        "enquanto isso"
      ],
      "answer": "ou seja"
    },
    {
      "type": "choice",
      "title": "Your friend says something confusing. Which question asks for clarification?",
      "hint": "You want to know what the person means.",
      "options": [
        "O que você quer dizer?",
        "Por outro lado, concordo.",
        "Ou seja, tudo bem."
      ],
      "answer": "O que você quer dizer?"
    },
    {
      "type": "listen",
      "title": "Listen and choose what you hear.",
      "hint": "Press play as many times as you need.",
      "audio": "Por outro lado, a ideia tem vantagens.",
      "options": [
        "Por outro lado, a ideia tem vantagens.",
        "Ou seja, a ideia tem vantagens.",
        "Enquanto isso, a ideia tem vantagens.",
        "Não concordo muito com a ideia."
      ],
      "answer": "Por outro lado, a ideia tem vantagens."
    },
    {
      "type": "type",
      "title": "Translate into Portuguese: “What do you mean?”",
      "hint": "Use O que você quer dizer...",
      "source": "What do you mean?",
      "placeholder": "O que você ...",
      "answer": "O que você quer dizer?",
      "accept": [
        "O que você quer dizer?",
        "O que você quer dizer",
        "O que voce quer dizer?"
      ]
    }
  ]
};
