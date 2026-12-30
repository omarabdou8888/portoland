import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  "id": "hipoteses-argumentos-2-3",
  "steps": [
    {
      "type": "vocab",
      "pt": "já que",
      "en": "since / given that",
      "example": "Já que você está aqui, vamos conversar.",
      "exampleEn": "Since you're here, let's talk."
    },
    {
      "type": "vocab",
      "pt": "visto que",
      "en": "considering that / since",
      "example": "Visto que o prazo acabou, precisamos decidir.",
      "exampleEn": "Considering the deadline has passed, we need to decide."
    },
    {
      "type": "vocab",
      "pt": "de modo que",
      "en": "so that / in a way that",
      "example": "Falei devagar, de modo que todos entendessem.",
      "exampleEn": "I spoke slowly, so that everyone could understand."
    },
    {
      "type": "vocab",
      "pt": "para que todos entendam",
      "en": "so that everyone understands",
      "example": "Repita, para que todos entendam.",
      "exampleEn": "Repeat it so that everyone understands."
    },
    {
      "type": "vocab",
      "pt": "portanto",
      "en": "therefore",
      "example": "Estudei muito; portanto, passei.",
      "exampleEn": "I studied a lot; therefore, I passed."
    },
    {
      "type": "vocab",
      "pt": "assim sendo",
      "en": "that being so / therefore",
      "example": "Assim sendo, vamos mudar o plano.",
      "exampleEn": "That being so, let's change the plan."
    },
    {
      "type": "vocab",
      "pt": "mesmo assim",
      "en": "even so",
      "example": "Estava cansado; mesmo assim, fui.",
      "exampleEn": "I was tired; even so, I went."
    },
    {
      "type": "vocab",
      "pt": "a fim de",
      "en": "in order to",
      "example": "Estudei a fim de passar.",
      "exampleEn": "I studied in order to pass."
    },
    {
      "type": "grammar",
      "title": "Concessive, causal, consecutive, and final clauses",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Advanced clauses show precise logical relationships: why something happens, what result follows, what purpose it serves, or what obstacle exists."
        },
        {
          "kind": "ruleBox",
          "items": [
            "Cause: porque · já que · visto que · como (at the start of a sentence): Já que você está aqui... · Visto que o prazo acabou...",
            "Purpose: para que + subjunctive · a fim de + infinitive: Repita, para que todos entendam. · Estudei a fim de passar.",
            "Consequence: de modo que · tão... que · portanto: Falei devagar, de modo que todos entendessem.",
            "Concession: embora + subjunctive · mesmo assim + indicative: Estava cansado; mesmo assim, fui.",
            "Conclusion: portanto · assim sendo: Estudei muito; portanto, passei. · Assim sendo, vamos mudar o plano."
          ]
        },
        {
          "kind": "note",
          "text": "Para que and a fim de que take the subjunctive: para que todos entendam. A fim de is followed directly by an infinitive: a fim de passar."
        },
        {
          "kind": "examples",
          "items": [
            {
              "pt": "Já que você está aqui, vamos conversar.",
              "en": "Since you're here, let's talk.",
              "speak": "Já que você está aqui, vamos conversar."
            },
            {
              "pt": "Visto que o prazo acabou, precisamos decidir.",
              "en": "Considering the deadline has passed, we need to decide.",
              "speak": "Visto que o prazo acabou, precisamos decidir."
            },
            {
              "pt": "Falei devagar, de modo que todos entendessem.",
              "en": "I spoke slowly, so that everyone could understand.",
              "speak": "Falei devagar, de modo que todos entendessem."
            },
            {
              "pt": "Estudei muito; portanto, passei.",
              "en": "I studied a lot; therefore, I passed.",
              "speak": "Estudei muito; portanto, passei."
            },
            {
              "pt": "Estava cansado; mesmo assim, fui.",
              "en": "I was tired; even so, I went.",
              "speak": "Estava cansado; mesmo assim, fui."
            }
          ]
        }
      ]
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
      "title": "What does “Estudei a fim de passar” mean?",
      "options": [
        "I studied in order to pass.",
        "I studied because I passed.",
        "I passed without studying."
      ],
      "answer": "I studied in order to pass."
    },
    {
      "type": "choice",
      "title": "Complete: “Repita, para que todos ___.”",
      "hint": "para que + present subjunctive",
      "options": [
        "entendam",
        "entendem",
        "entenderam"
      ],
      "answer": "entendam"
    },
    {
      "type": "match",
      "title": "Match each Portuguese phrase to its English meaning.",
      "hint": "Pick a Portuguese item, then its English match.",
      "pairs": [
        {
          "pt": "já que",
          "en": "since / given that"
        },
        {
          "pt": "visto que",
          "en": "considering that"
        },
        {
          "pt": "de modo que",
          "en": "so that"
        },
        {
          "pt": "portanto",
          "en": "therefore"
        },
        {
          "pt": "mesmo assim",
          "en": "even so"
        },
        {
          "pt": "a fim de",
          "en": "in order to"
        }
      ]
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "hint": "Conclusion connector.",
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
      "hint": "Visto que = considering that.",
      "sentence": "___ que o prazo acabou, precisamos decidir.",
      "options": [
        "Visto",
        "Portanto",
        "A fim"
      ],
      "answer": "Visto"
    },
    {
      "type": "listen",
      "title": "Listen and choose what you hear.",
      "hint": "Press play as many times as you need.",
      "audio": "Estudei muito; portanto, passei.",
      "options": [
        "Estudei muito; portanto, passei.",
        "Estudei pouco; portanto, passei.",
        "Estudei muito; portanto, não passei.",
        "Estudei muito; por isso, passei."
      ],
      "answer": "Estudei muito; portanto, passei."
    },
    {
      "type": "wordbank",
      "title": "Build the sentence: “I was tired; even so, I went.”",
      "hint": "Use mesmo assim + indicative.",
      "source": "I was tired; even so, I went.",
      "tokens": [
        "embora",
        "portanto",
        "fui.",
        "mesmo",
        "assim,",
        "Estava",
        "cansado;"
      ],
      "answer": "Estava cansado; mesmo assim, fui."
    },
    {
      "type": "type",
      "title": "Translate into Portuguese: “I studied in order to pass.”",
      "hint": "Use a fim de + infinitive.",
      "source": "I studied in order to pass.",
      "placeholder": "Estudei a fim de ...",
      "accept": [
        "estudei a fim de passar",
        "estudei para passar"
      ],
      "answer": "Estudei a fim de passar."
    }
  ]
};
