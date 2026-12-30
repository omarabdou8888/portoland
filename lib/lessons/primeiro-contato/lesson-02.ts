import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "primeiro-contato-1-2",
  steps: [
    {
      type: "vocab",
      ranks: [3],
      pt: "ser",
      en: "to be (identity, origin, characteristic)",
      example: "Eu sou estudante.",
      exampleEn: "I am a student."
    },
    {
      type: "vocab",
      ranks: [53],
      pt: "estar",
      en: "to be (state or location)",
      example: "Eu estou em casa.",
      exampleEn: "I am at home."
    },
    {
      type: "vocab",
      ranks: [291],
      pt: "brasileiro",
      en: "Brazilian",
      example: "O Lucas é brasileiro.",
      exampleEn: "Lucas is Brazilian."
    },
    {
      type: "vocab",
      pt: "cansado",
      en: "tired",
      example: "O Lucas está cansado hoje.",
      exampleEn: "Lucas is tired today."
    },
    {
      type: "vocab",
      pt: "feliz",
      en: "happy",
      example: "Eu estou feliz hoje.",
      exampleEn: "I am happy today."
    },
    {
      type: "vocab",
      pt: "em casa",
      en: "at home",
      example: "A gente está em casa.",
      exampleEn: "We are at home."
    },
    {
      type: "vocab",
      pt: "no trabalho",
      en: "at work",
      example: "Ele está no trabalho.",
      exampleEn: "He is at work."
    },
    {
      type: "vocab",
      pt: "de férias",
      en: "on vacation",
      example: "Nós estamos de férias.",
      exampleEn: "We are on vacation."
    },
    {
      type: "grammar",
      title: "Ser or estar? Identity versus state and location",
      blocks: [
        {
          kind: "paragraph",
          text: "Both ser and estar translate as “to be”, but they do different jobs. Ser introduces who someone is, where they are from, and what something is like. Estar describes how someone feels right now and where they are."
        },
        {
          kind: "ruleBox",
          items: [
            "ser: eu sou · você / ele / ela / a gente é · nós somos · vocês / eles / elas são",
            "estar: eu estou · você / ele / ela / a gente está · nós estamos · vocês / eles / elas estão",
            "Identity, origin, characteristic → ser: Eu sou estudante. A Ana é brasileira.",
            "State or location → estar: Eu estou em casa. Ela está cansada hoje."
          ]
        },
        {
          kind: "note",
          text: "The choice can change the meaning. Ela é cansada suggests she is a tiring person; Ela está cansada means she is tired right now."
        },
        {
          kind: "examples",
          items: [
            {
              pt: "Eu sou do Brasil.",
              en: "I'm from Brazil.",
              speak: "Eu sou do Brasil."
            },
            {
              pt: "A Ana é estudante.",
              en: "Ana is a student.",
              speak: "A Ana é estudante."
            },
            {
              pt: "Eu estou em casa.",
              en: "I'm at home.",
              speak: "Eu estou em casa."
            },
            {
              pt: "Ela está cansada hoje.",
              en: "She is tired today.",
              speak: "Ela está cansada hoje."
            },
            {
              pt: "Nós estamos bem.",
              en: "We are well.",
              speak: "Nós estamos bem."
            }
          ]
        }
      ]
    },
    {
      type: "choice",
      title: "Which sentence describes where someone is right now?",
      options: [
        "Ela está no trabalho.",
        "Ela é no trabalho.",
        "Ela está professora."
      ],
      answer: "Ela está no trabalho.",
      hint: "Location right now uses estar."
    },
    {
      type: "choice",
      title: "You want to say “I am from Brazil.” Which sentence is correct?",
      options: [
        "Eu sou do Brasil.",
        "Eu estou do Brasil.",
        "Eu sou no Brasil."
      ],
      answer: "Eu sou do Brasil.",
      hint: "Origin uses ser."
    },
    {
      type: "choice",
      title: "Complete: “A Ana ___ cansada hoje.”",
      options: [
        "está",
        "é",
        "são"
      ],
      answer: "está",
      hint: "A temporary state today uses estar."
    },
    {
      type: "match",
      title: "Match each form of ser or estar to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        {
          pt: "eu sou",
          en: "I am (identity)"
        },
        {
          pt: "eu estou",
          en: "I am (state)"
        },
        {
          pt: "ela é",
          en: "she is"
        },
        {
          pt: "ele está",
          en: "he is"
        },
        {
          pt: "nós somos",
          en: "we are"
        },
        {
          pt: "eles estão",
          en: "they are"
        }
      ]
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Eu ___ estudante.",
      options: [
        "sou",
        "estou",
        "é"
      ],
      answer: "sou",
      hint: "You are talking about identity."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "A gente ___ em casa.",
      options: [
        "está",
        "é",
        "estamos"
      ],
      answer: "está",
      hint: "Location with a gente."
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "A Ana está em casa.",
      options: [
        "A Ana está em casa.",
        "A Ana é em casa.",
        "O Lucas está em casa.",
        "A Ana está no trabalho."
      ],
      answer: "A Ana está em casa."
    },
    {
      type: "wordbank",
      title: "Build the sentence: “She is tired today.”",
      hint: "Start with ela and use estar for a temporary state.",
      source: "She is tired today.",
      tokens: [
        "cansada",
        "está",
        "Ela",
        "é",
        "hoje.",
        "estou"
      ],
      answer: "Ela está cansada hoje."
    },
    {
      type: "type",
      title: "Translate into Portuguese: “I am from Brazil.”",
      hint: "Use ser for origin.",
      source: "I am from Brazil.",
      placeholder: "Eu sou ...",
      accept: [
        "eu sou do brasil"
      ],
      answer: "Eu sou do Brasil."
    }
  ]
};
