import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "necessidades-perguntas-3-1",
  steps: [
    {
      type: "vocab",
      ranks: [399],
      pt: "comer",
      en: "to eat",
      example: "Eu como bem.",
      exampleEn: "I eat well."
    },
    {
      type: "vocab",
      pt: "beber",
      en: "to drink",
      example: "A gente bebe café.",
      exampleEn: "We drink coffee."
    },
    {
      type: "vocab",
      pt: "aprender",
      en: "to learn",
      example: "Eu aprendo português.",
      exampleEn: "I learn Portuguese."
    },
    {
      type: "vocab",
      ranks: [317],
      pt: "entender",
      en: "to understand",
      example: "Eu entendo inglês.",
      exampleEn: "I understand English."
    },
    {
      type: "vocab",
      ranks: [265],
      pt: "escrever",
      en: "to write",
      example: "Eu escrevo em português.",
      exampleEn: "I write in Portuguese."
    },
    {
      type: "vocab",
      ranks: [342],
      pt: "abrir",
      en: "to open",
      example: "A loja abre hoje.",
      exampleEn: "The store opens today."
    },
    {
      type: "vocab",
      pt: "vender",
      en: "to sell",
      example: "A loja vende café.",
      exampleEn: "The store sells coffee."
    },
    {
      type: "vocab",
      pt: "decidir",
      en: "to decide",
      example: "Eu decido hoje.",
      exampleEn: "I decide today."
    },
    {
      type: "grammar",
      title: "Regular -er and -ir verbs in the present",
      blocks: [
        {
          kind: "paragraph",
          text: "Regular -er and -ir verbs work like -ar verbs: take off the ending and add the ending for the person doing the action."
        },
        {
          kind: "ruleBox",
          items: [
            "-er: comer → eu como · você / ele / ela / a gente come · nós comemos · vocês / eles / elas comem",
            "-er: beber → eu bebo · você / ele / ela / a gente bebe · nós bebemos · vocês / eles / elas bebem",
            "-ir: abrir → eu abro · você / ele / ela / a gente abre · nós abrimos · vocês / eles / elas abrem",
            "A gente uses the same form as ele, ela, and você: A gente bebe café. · A gente abre a loja."
          ]
        },
        {
          kind: "note",
          text: "Notice the difference between -er and -ir verbs in the nós form: comemos, bebemos, but abrimos. The other forms look very similar."
        },
        {
          kind: "examples",
          items: [
            {
              pt: "Eu como bem.",
              en: "I eat well.",
              speak: "Eu como bem."
            },
            {
              pt: "A gente bebe café.",
              en: "We drink coffee.",
              speak: "A gente bebe café."
            },
            {
              pt: "Ela vende café.",
              en: "She sells coffee.",
              speak: "Ela vende café."
            },
            {
              pt: "Nós aprendemos português.",
              en: "We learn Portuguese.",
              speak: "Nós aprendemos português."
            },
            {
              pt: "Eles abrem a loja.",
              en: "They open the store.",
              speak: "Eles abrem a loja."
            }
          ]
        }
      ]
    },
    {
      type: "choice",
      title: "Complete: “A gente ___ café.”",
      options: [
        "bebe",
        "bebo",
        "bebem"
      ],
      answer: "bebe",
      hint: "A gente uses the ela/ele/você form."
    },
    {
      type: "choice",
      title: "Which ending goes with “nós” for abrir?",
      options: [
        "-imos",
        "-emos",
        "-am"
      ],
      answer: "-imos",
      hint: "Abrir is an -ir verb."
    },
    {
      type: "choice",
      title: "What does “A gente vende café.” mean?",
      options: [
        "We sell coffee.",
        "We drink coffee.",
        "We buy coffee."
      ],
      answer: "We sell coffee."
    },
    {
      type: "match",
      title: "Match each verb to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        {
          pt: "comer",
          en: "to eat"
        },
        {
          pt: "beber",
          en: "to drink"
        },
        {
          pt: "aprender",
          en: "to learn"
        },
        {
          pt: "entender",
          en: "to understand"
        },
        {
          pt: "escrever",
          en: "to write"
        },
        {
          pt: "abrir",
          en: "to open"
        }
      ]
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Eu ___ português.",
      options: [
        "aprendo",
        "aprende",
        "aprendemos"
      ],
      answer: "aprendo",
      hint: "The eu ending is -o."
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "A gente ___ café.",
      options: [
        "bebe",
        "bebo",
        "bebem"
      ],
      answer: "bebe",
      hint: "A gente uses the ela/ele/você form."
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "Ela vende café.",
      options: [
        "Ela vende café.",
        "Ela bebe café.",
        "Ela escreve em português.",
        "Eles vendem café."
      ],
      answer: "Ela vende café."
    },
    {
      type: "wordbank",
      title: "Build the sentence: “We learn Portuguese.”",
      hint: "A gente uses the ela/ele/você form.",
      source: "We learn Portuguese.",
      tokens: [
        "A",
        "gente",
        "aprende",
        "aprendemos",
        "Eu",
        "português."
      ],
      answer: "A gente aprende português."
    },
    {
      type: "type",
      title: "Translate into Portuguese: “I understand English.”",
      hint: "Entender is a regular -er verb.",
      source: "I understand English.",
      placeholder: "Eu entendo ...",
      accept: [
        "eu entendo ingles"
      ],
      answer: "Eu entendo inglês."
    }
  ]
};
