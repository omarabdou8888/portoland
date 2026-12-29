import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  "id": "dia-a-dia-planos-1-3",
  "steps": [
    {
      "type": "vocab",
      "pt": "me levanto",
      "en": "I get up",
      "example": "Eu me levanto às sete.",
      "exampleEn": "I get up at seven."
    },
    {
      "type": "vocab",
      "pt": "me chamo",
      "en": "my name is",
      "example": "Me chamo Ana.",
      "exampleEn": "My name is Ana."
    },
    {
      "type": "vocab",
      "pt": "me lembro de",
      "en": "I remember",
      "example": "Me lembro do seu nome.",
      "exampleEn": "I remember your name."
    },
    {
      "type": "vocab",
      "pt": "se sente",
      "en": "feels",
      "example": "Ela se sente feliz hoje.",
      "exampleEn": "She feels happy today."
    },
    {
      "type": "vocab",
      "pt": "se veste",
      "en": "gets dressed",
      "example": "Ele se veste rápido.",
      "exampleEn": "He gets dressed quickly."
    },
    {
      "type": "vocab",
      "pt": "se deita",
      "en": "lies down / goes to bed",
      "example": "A gente se deita tarde.",
      "exampleEn": "We go to bed late."
    },
    {
      "type": "vocab",
      "pt": "me acordo",
      "en": "I wake up",
      "example": "Me acordo cedo todo dia.",
      "exampleEn": "I wake up early every day."
    },
    {
      "type": "vocab",
      "pt": "se preocupa",
      "en": "worries",
      "example": "Minha mãe se preocupa muito.",
      "exampleEn": "My mother worries a lot."
    },
    {
      "type": "grammar",
      "title": "Reflexive and pronominal verbs",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Some verbs include a pronoun that refers back to the subject. These are often used to talk about routines and feelings."
        },
        {
          "kind": "ruleBox",
          "items": [
            "me = eu · te = você (informal) · se = você / ele / ela / a gente · nos = nós · se = vocês / eles / elas",
            "me levanto · você se levanta · a gente se levanta · nós nos levantamos · eles se levantam",
            "Many verbs that are not obviously “reflexive” in English also take a pronoun: me chamo, me lembro de, se sente, se preocupa.",
            "In everyday Brazilian Portuguese the pronoun usually comes before the verb: Eu me levanto cedo. / Me levanto cedo."
          ]
        },
        {
          "kind": "note",
          "text": "Me chamo Ana is a common way to say “My name is Ana.” Você se chama...? = What's your name?"
        },
        {
          "kind": "examples",
          "items": [
            {
              "pt": "Eu me levanto às sete.",
              "en": "I get up at seven.",
              "speak": "Eu me levanto às sete."
            },
            {
              "pt": "Você se lembra do meu nome?",
              "en": "Do you remember my name?",
              "speak": "Você se lembra do meu nome?"
            },
            {
              "pt": "A gente se deita cedo.",
              "en": "We go to bed early.",
              "speak": "A gente se deita cedo."
            },
            {
              "pt": "Ele se sente cansado hoje.",
              "en": "He feels tired today.",
              "speak": "Ele se sente cansado hoje."
            },
            {
              "pt": "Me chamo Ana. E você?",
              "en": "My name is Ana. And you?",
              "speak": "Me chamo Ana. E você?"
            }
          ]
        }
      ]
    },
    {
      "type": "choice",
      "title": "Complete: “Eu ___ levanto às sete.”",
      "options": [
        "me",
        "se",
        "te"
      ],
      "answer": "me"
    },
    {
      "type": "choice",
      "title": "Which sentence is correct?",
      "options": [
        "A gente se deita tarde.",
        "A gente se deitamos tarde.",
        "A gente nos deitamos tarde."
      ],
      "answer": "A gente se deita tarde."
    },
    {
      "type": "choice",
      "title": "What does “Me chamo Ana.” mean?",
      "options": [
        "My name is Ana.",
        "I call Ana.",
        "Ana remembers me."
      ],
      "answer": "My name is Ana."
    },
    {
      "type": "match",
      "title": "Match each Portuguese phrase to its English meaning.",
      "hint": "Pick a Portuguese item, then its English match.",
      "pairs": [
        {
          "pt": "me levanto",
          "en": "I get up"
        },
        {
          "pt": "se sente",
          "en": "feels"
        },
        {
          "pt": "se deita",
          "en": "goes to bed"
        },
        {
          "pt": "me lembro de",
          "en": "I remember"
        },
        {
          "pt": "se preocupa",
          "en": "worries"
        },
        {
          "pt": "se veste",
          "en": "gets dressed"
        }
      ]
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Você ___ lembra da Ana?",
      "options": [
        "se",
        "me",
        "nos"
      ],
      "answer": "se"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Nós ___ levantamos cedo.",
      "options": [
        "nos",
        "se",
        "me"
      ],
      "answer": "nos"
    },
    {
      "type": "listen",
      "title": "Listen and choose what you hear.",
      "hint": "Press play as many times as you need.",
      "audio": "A gente se deita tarde.",
      "options": [
        "A gente se deita tarde.",
        "A gente se levanta tarde.",
        "A gente se deita cedo.",
        "Eles se deitam tarde."
      ],
      "answer": "A gente se deita tarde."
    },
    {
      "type": "wordbank",
      "title": "Build the sentence: “I wake up early every day.”",
      "hint": "Use me + acordo.",
      "source": "I wake up early every day.",
      "tokens": [
        "todo",
        "dia.",
        "acordo",
        "cedo",
        "tarde",
        "Me",
        "se"
      ],
      "answer": "Me acordo cedo todo dia."
    },
    {
      "type": "type",
      "title": "Translate into Portuguese: “She feels happy today.”",
      "hint": "Use se sentir: ela se sente...",
      "source": "She feels happy today.",
      "placeholder": "Ela se ...",
      "accept": [
        "ela se sente feliz hoje"
      ],
      "answer": "Ela se sente feliz hoje."
    }
  ]
};
