import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  "id": "a2-conv-5-review",
  "steps": [
    {
      "type": "context",
      "eyebrow": "Review",
      "title": "Organizando o fim de semana",
      "intro": "Read the conversation. Notice how the unit's chunks work together in a real exchange.",
      "lines": [
        {
          "speaker": "Ana",
          "pt": "Cara, você viu que vai chover no sábado?",
          "en": "Dude, did you see it's going to rain on Saturday?"
        },
        {
          "speaker": "Lucas",
          "pt": "Nem acredito! Nossa, e agora?",
          "en": "I can't believe it! Wow, what now?"
        },
        {
          "speaker": "Ana",
          "pt": "Na verdade, acho que o show vai dar certo mesmo com chuva.",
          "en": "Actually, I think the show is going to work out even with rain."
        },
        {
          "speaker": "Lucas",
          "pt": "Não concordo muito. E se a chuva for forte?",
          "en": "I don't really agree. What if the rain is heavy?"
        },
        {
          "speaker": "Ana",
          "pt": "O que você quer dizer?",
          "en": "What do you mean?"
        },
        {
          "speaker": "Lucas",
          "pt": "Quero dizer que precisamos prestar atenção na previsão do tempo, ou seja, olhar as notícias.",
          "en": "I mean that we need to pay attention to the weather forecast, that is, look at the news."
        },
        {
          "speaker": "Ana",
          "pt": "Tem razão. Por outro lado, se cancelarmos, vamos perder tempo e dinheiro.",
          "en": "You're right. On the other hand, if we cancel, we'll waste time and money."
        },
        {
          "speaker": "Lucas",
          "pt": "Então vamos esperar. Enquanto isso, compramos o lanche e depois disso saímos cedo.",
          "en": "So let's wait. Meanwhile, we'll buy snacks and after that we'll leave early."
        },
        {
          "speaker": "Ana",
          "pt": "Pode deixar! No final, vai dar tudo certo.",
          "en": "Leave it to me! In the end, everything will work out."
        }
      ],
      "note": "Notice how the chunks work together: react, correct, disagree softly, ask for clarification, explain, compare, and tell the next step."
    },
    {
      "type": "vocabBatch",
      "title": "Relembrando: construções e reações",
      "hint": "Read each chunk aloud and remember when you would use it.",
      "recycle": true,
      "items": [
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
          "pt": "prestar atenção",
          "en": "to pay attention"
        },
        {
          "pt": "perder tempo",
          "en": "to waste time"
        },
        {
          "pt": "Nem acredito!",
          "en": "I can't believe it!"
        }
      ]
    },
    {
      "type": "vocabBatch",
      "title": "Relembrando: opinião, história e ligação",
      "hint": "These chunks help you explain, compare, and keep a conversation going.",
      "recycle": true,
      "items": [
        {
          "pt": "na verdade",
          "en": "actually, in fact"
        },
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
      "type": "vocabBatch",
      "title": "Relembrando: causas, histórias e hipóteses",
      "hint": "These chunks link causes, sequence, and hypothetical ideas.",
      "recycle": true,
      "items": [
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
      "type": "match",
      "title": "Review: match each chunk to its meaning.",
      "hint": "Pick a Portuguese chunk, then its English match.",
      "pairs": [
        {
          "pt": "dar certo",
          "en": "to work out, go well"
        },
        {
          "pt": "ter vontade de",
          "en": "to feel like (doing something)"
        },
        {
          "pt": "Nem acredito!",
          "en": "I can't believe it!"
        },
        {
          "pt": "na verdade",
          "en": "actually, in fact"
        },
        {
          "pt": "Não concordo muito...",
          "en": "I don't really agree..."
        },
        {
          "pt": "O que você quer dizer?",
          "en": "What do you mean?"
        },
        {
          "pt": "Por outro lado",
          "en": "on the other hand"
        },
        {
          "pt": "E se...?",
          "en": "What if...?"
        }
      ]
    },
    {
      "type": "fill",
      "title": "Complete the soft disagreement.",
      "hint": "Use the phrase that disagrees without being too direct.",
      "sentence": "___ com essa ideia. Acho que precisamos pensar melhor.",
      "options": [
        "Não concordo muito",
        "Na verdade",
        "Nem acredito"
      ],
      "answer": "Não concordo muito"
    },
    {
      "type": "choice",
      "title": "Your friend says “O show vai dar certo.” You think it will rain. Which reply fits best?",
      "hint": "Disagree softly and suggest a hypothetical.",
      "options": [
        "Não concordo muito. E se chover?",
        "Nem acredito! Obrigado.",
        "Pode deixar, eu pago."
      ],
      "answer": "Não concordo muito. E se chover?"
    },
    {
      "type": "listen",
      "title": "Listen and choose what you hear.",
      "hint": "Press play as many times as you need.",
      "audio": "Enquanto isso, compramos o lanche e depois disso saímos cedo.",
      "options": [
        "Enquanto isso, compramos o lanche e depois disso saímos cedo.",
        "Por outro lado, compramos o lanche e devido a isso saímos cedo.",
        "Na verdade, compramos o lanche e portanto saímos cedo.",
        "E se comprarmos o lanche e depois disso sairmos cedo?"
      ],
      "answer": "Enquanto isso, compramos o lanche e depois disso saímos cedo."
    },
    {
      "type": "wordbank",
      "title": "Use it: build the sentence “Therefore, everything worked out.”",
      "hint": "Start with Portanto and use deu tudo certo.",
      "source": "Therefore, everything worked out.",
      "tokens": [
        "certo.",
        "Portanto,",
        "deu",
        "tudo",
        "Nem",
        "acredito",
        "E",
        "se"
      ],
      "answer": "Portanto, deu tudo certo."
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
