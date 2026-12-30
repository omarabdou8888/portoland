import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  "id": "hipoteses-argumentos-2-5",
  "steps": [
    {
      "type": "match",
      "title": "Review: match each phrase to its meaning.",
      "hint": "Pick a Portuguese item, then its English match.",
      "pairs": [
        {
          "pt": "teria ido",
          "en": "would have gone"
        },
        {
          "pt": "poderia ter",
          "en": "could have"
        },
        {
          "pt": "se eu tivesse sabido",
          "en": "if I had known"
        },
        {
          "pt": "teria feito",
          "en": "would have done"
        },
        {
          "pt": "já que",
          "en": "since / given that"
        },
        {
          "pt": "portanto",
          "en": "therefore"
        },
        {
          "pt": "por outro lado",
          "en": "on the other hand"
        },
        {
          "pt": "além disso",
          "en": "besides"
        }
      ]
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Eu ___ ter estudado mais.",
      "options": [
        "deveria",
        "devo",
        "devia"
      ],
      "answer": "deveria"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Se não ___ por você, eu não teria conseguido.",
      "options": [
        "fosse",
        "era",
        "fui"
      ],
      "answer": "fosse"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Se você tivesse me avisado, eu não ___ saído.",
      "options": [
        "teria",
        "tinha",
        "terei"
      ],
      "answer": "teria"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Se eu tivesse visto você, ___.",
      "options": [
        "teria cumprimentado",
        "cumprimento",
        "cumprimentei"
      ],
      "answer": "teria cumprimentado"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Estudei muito; ___, passei.",
      "options": [
        "portanto",
        "para que",
        "a fim de"
      ],
      "answer": "portanto"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Repita, para que todos ___.",
      "options": [
        "entendam",
        "entendem",
        "entenderam"
      ],
      "answer": "entendam"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "___ primeiro lugar, vamos organizar as ideias.",
      "options": [
        "Em",
        "Por",
        "De"
      ],
      "answer": "Em"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Era caro; ___, comprei.",
      "options": [
        "no entanto",
        "além disso",
        "por fim"
      ],
      "answer": "no entanto"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "hint": "além disso = besides",
      "sentence": "___ disso, o lugar é lindo.",
      "options": [
        "Além",
        "Por",
        "Em"
      ],
      "answer": "Além"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Teria sido melhor ___ antes.",
      "options": [
        "esperar",
        "espero",
        "esperava"
      ],
      "answer": "esperar"
    },
    {
      "type": "choice",
      "title": "Which sentence mixes a past condition with a present result?",
      "options": [
        "Se eu não tivesse aceitado, estaria livre agora.",
        "Se eu não aceito, estaria livre agora.",
        "Se eu não tivesse aceitado, fiquei livre ontem."
      ],
      "answer": "Se eu não tivesse aceitado, estaria livre agora."
    },
    {
      "type": "choice",
      "title": "What does “Se eu tivesse sabido, teria ido” mean?",
      "options": [
        "If I had known, I would have gone.",
        "If I know, I will go.",
        "I knew and I went."
      ],
      "answer": "If I had known, I would have gone."
    },
    {
      "type": "choice",
      "title": "Which connector introduces a cause?",
      "options": [
        "já que",
        "portanto",
        "a fim de"
      ],
      "answer": "já que"
    },
    {
      "type": "choice",
      "title": "Which connector adds another point?",
      "options": [
        "além disso",
        "no entanto",
        "por fim"
      ],
      "answer": "além disso"
    },
    {
      "type": "choice",
      "title": "What does “Estudei a fim de passar” mean?",
      "options": [
        "I studied in order to pass.",
        "I studied because I passed.",
        "I passed without studying."
      ],
      "answer": "I studied in order to pass."
    },
    {
      "type": "listen",
      "title": "Listen and choose what you hear.",
      "hint": "Press play as many times as you need.",
      "audio": "Se eu tivesse sabido, eu teria ido.",
      "options": [
        "Se eu tivesse sabido, eu teria ido.",
        "Se eu soubesse, eu teria ido.",
        "Se eu tivesse sabido, eu não teria ido.",
        "Se eu tivesse tempo, eu teria ido."
      ],
      "answer": "Se eu tivesse sabido, eu teria ido."
    },
    {
      "type": "wordbank",
      "title": "Build the sentence: “I would have done it differently.”",
      "hint": "Use teria + participle feito.",
      "source": "I would have done it differently.",
      "tokens": [
        "Eu",
        "feito",
        "diferente.",
        "faria",
        "fiz",
        "teria"
      ],
      "answer": "Eu teria feito diferente."
    },
    {
      "type": "type",
      "title": "Translate into Portuguese: “If I had known, I would have gone.”",
      "hint": "Use teria ido for the imagined result.",
      "source": "If I had known, I would have gone.",
      "placeholder": "Se eu tivesse sabido, ...",
      "accept": [
        "se eu tivesse sabido eu teria ido",
        "se eu soubesse eu teria ido"
      ],
      "answer": "Se eu tivesse sabido, eu teria ido."
    }
  ]
};
