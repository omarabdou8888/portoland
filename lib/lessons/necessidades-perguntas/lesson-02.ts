import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "necessidades-perguntas-3-2",
  steps: [
    {
      type: "vocab",
      pt: "ter",
      en: "to have",
      example: "Eu tenho um livro.",
      exampleEn: "I have a book."
    },
    {
      type: "vocab",
      ranks: [67],
      pt: "ir",
      en: "to go",
      example: "Eu vou para casa.",
      exampleEn: "I go home."
    },
    {
      type: "vocab",
      ranks: [58],
      pt: "fazer",
      en: "to do, to make",
      example: "Eu faço café.",
      exampleEn: "I make coffee."
    },
    {
      type: "vocab",
      ranks: [59],
      pt: "poder",
      en: "can, to be able to",
      example: "Eu posso ajudar.",
      exampleEn: "I can help."
    },
    {
      type: "vocab",
      pt: "querer",
      en: "to want",
      example: "Eu quero um café.",
      exampleEn: "I want a coffee."
    },
    {
      type: "vocab",
      ranks: [71],
      pt: "dizer",
      en: "to say, to tell",
      example: "Eu digo “oi”.",
      exampleEn: "I say “hi”."
    },
    {
      type: "vocab",
      ranks: [87],
      pt: "vir",
      en: "to come",
      example: "Você vem hoje?",
      exampleEn: "Are you coming today?"
    },
    {
      type: "vocab",
      ranks: [42],
      pt: "ver",
      en: "to see, to watch",
      example: "A gente vê o filme.",
      exampleEn: "We watch the movie."
    },
    {
      type: "grammar",
      title: "The irregular verbs you hear all the time",
      blocks: [
        {
          kind: "paragraph",
          text: "Some of the most useful verbs in Portuguese do not follow the regular endings. Learn the whole shape for eu and for ele / ela / você / a gente — you will use these forms constantly."
        },
        {
          kind: "ruleBox",
          items: [
            "ter: eu tenho · você / ele / ela / a gente tem · nós temos · vocês / eles / elas têm",
            "ir: eu vou · você / ele / ela / a gente vai · nós vamos · vocês / eles / elas vão",
            "fazer: eu faço · você / ele / ela / a gente faz · nós fazemos · vocês / eles / elas fazem",
            "poder: eu posso · você / ele / ela / a gente pode · nós podemos · vocês / eles / elas podem",
            "querer: eu quero · você / ele / ela / a gente quer · nós queremos · vocês / eles / elas querem",
            "dizer: eu digo · você / ele / ela / a gente diz · nós dizemos · vocês / eles / elas dizem",
            "vir: eu venho · você / ele / ela / a gente vem · nós vimos · vocês / eles / elas vêm",
            "ver: eu vejo · você / ele / ela / a gente vê · nós vemos · vocês / eles / elas veem"
          ]
        },
        {
          kind: "note",
          text: "A gente always takes the same form as ele, ela, and você: A gente tem, A gente vai, A gente quer. You do not need to memorize a separate a gente ending."
        },
        {
          kind: "examples",
          items: [
            {
              pt: "Eu tenho um livro.",
              en: "I have a book.",
              speak: "Eu tenho um livro."
            },
            {
              pt: "A gente vai para casa.",
              en: "We go home.",
              speak: "A gente vai para casa."
            },
            {
              pt: "Eu quero um café.",
              en: "I want a coffee.",
              speak: "Eu quero um café."
            },
            {
              pt: "Você pode ir?",
              en: "Can you go?",
              speak: "Você pode ir?"
            },
            {
              pt: "A gente vê o filme.",
              en: "We watch the movie.",
              speak: "A gente vê o filme."
            }
          ]
        }
      ]
    },
    {
      type: "choice",
      title: "Complete: “Eu ___ um café.”",
      options: [
        "quero",
        "quer",
        "queremos"
      ],
      answer: "quero"
    },
    {
      type: "choice",
      title: "Which sentence means “We go home”?",
      options: [
        "A gente vai para casa.",
        "A gente vem para casa.",
        "A gente faz para casa."
      ],
      answer: "A gente vai para casa."
    },
    {
      type: "choice",
      title: "What is the “eu” form of “fazer”?",
      options: [
        "faço",
        "faz",
        "fazemos"
      ],
      answer: "faço"
    },
    {
      type: "match",
      title: "Match each verb to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        {
          pt: "ter",
          en: "to have"
        },
        {
          pt: "ir",
          en: "to go"
        },
        {
          pt: "fazer",
          en: "to do / to make"
        },
        {
          pt: "poder",
          en: "can"
        },
        {
          pt: "querer",
          en: "to want"
        },
        {
          pt: "ver",
          en: "to see"
        }
      ]
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "A gente ___ para casa.",
      options: [
        "vai",
        "vou",
        "vamos"
      ],
      answer: "vai",
      hint: "A gente uses the ela/ele/você form."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Você ___ ajudar?",
      options: [
        "pode",
        "posso",
        "podemos"
      ],
      answer: "pode",
      hint: "Você uses the same form as ele/ela."
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "Eu quero um café, por favor.",
      options: [
        "Eu quero um café, por favor.",
        "Eu tenho um café, por favor.",
        "Eu vou comprar um café.",
        "A gente quer um café, por favor."
      ],
      answer: "Eu quero um café, por favor."
    },
    {
      type: "wordbank",
      title: "Build the sentence: “We have a book.”",
      hint: "A gente uses the ela/ele/você form.",
      source: "We have a book.",
      tokens: [
        "A",
        "tem",
        "um",
        "gente",
        "Eu",
        "temos",
        "livro."
      ],
      answer: "A gente tem um livro."
    },
    {
      type: "type",
      title: "Translate into Portuguese: “I make coffee.”",
      hint: "Fazer is irregular in the eu form: faço.",
      source: "I make coffee.",
      placeholder: "Eu faço ...",
      accept: [
        "eu faco cafe"
      ],
      answer: "Eu faço café."
    }
  ]
};
