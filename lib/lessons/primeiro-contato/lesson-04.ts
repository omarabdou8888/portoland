import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "primeiro-contato-1-4",
  steps: [
    {
      type: "vocab",
      pt: "um café",
      en: "a coffee",
      example: "Um café, por favor.",
      exampleEn: "A coffee, please."
    },
    {
      type: "vocab",
      pt: "uma água",
      en: "a water",
      example: "Uma água, por favor.",
      exampleEn: "A water, please."
    },
    {
      type: "vocab",
      pt: "um livro",
      en: "a book",
      example: "Eu tenho um livro.",
      exampleEn: "I have a book."
    },
    {
      type: "vocab",
      pt: "uma amiga",
      en: "a friend (female)",
      example: "A Ana é uma amiga.",
      exampleEn: "Ana is a friend."
    },
    {
      type: "vocab",
      pt: "uns amigos",
      en: "some friends",
      example: "Uns amigos estão em casa.",
      exampleEn: "Some friends are at home."
    },
    {
      type: "vocab",
      pt: "umas amigas",
      en: "some friends (female)",
      example: "Umas amigas estão em casa.",
      exampleEn: "Some friends are at home."
    },
    {
      type: "vocab",
      pt: "os amigos",
      en: "the friends",
      example: "Os amigos estão em casa.",
      exampleEn: "The friends are at home."
    },
    {
      type: "vocab",
      pt: "as amigas",
      en: "the friends (female)",
      example: "As amigas estão em casa.",
      exampleEn: "The friends are at home."
    },
    {
      type: "grammar",
      title: "Articles: o, a, os, as and um, uma, uns, umas",
      blocks: [
        {
          kind: "paragraph",
          text: "Articles sit before nouns and agree with them in gender and number. Definite articles mean “the”; indefinite articles mean “a”, “an”, or “some”."
        },
        {
          kind: "ruleBox",
          items: [
            "Definite: o (masc. singular) · a (fem. singular) · os (masc. plural) · as (fem. plural)",
            "Indefinite: um (masc. singular) · uma (fem. singular) · uns (masc. plural) · umas (fem. plural)",
            "o café / um café · a água / uma água · os amigos / uns amigos · as amigas / umas amigas"
          ]
        },
        {
          kind: "note",
          text: "Use uns and umas for “some” in everyday conversation: Uns amigos estão em casa. Articles are usually kept with nouns in Brazilian Portuguese."
        },
        {
          kind: "examples",
          items: [
            {
              pt: "O café está bom.",
              en: "The coffee is good.",
              speak: "O café está bom."
            },
            {
              pt: "A água está boa.",
              en: "The water is good.",
              speak: "A água está boa."
            },
            {
              pt: "Eu quero um café, por favor.",
              en: "I want a coffee, please.",
              speak: "Eu quero um café, por favor."
            },
            {
              pt: "A Ana é uma amiga.",
              en: "Ana is a friend.",
              speak: "A Ana é uma amiga."
            },
            {
              pt: "Umas amigas estão em casa.",
              en: "Some friends are at home.",
              speak: "Umas amigas estão em casa."
            }
          ]
        }
      ]
    },
    {
      type: "choice",
      title: "Which article completes “___ água está boa.”?",
      options: [
        "A",
        "O",
        "Um"
      ],
      answer: "A",
      hint: "Água is feminine singular."
    },
    {
      type: "choice",
      title: "You want to say “a coffee”. Which one is correct?",
      options: [
        "um café",
        "uma café",
        "uns café"
      ],
      answer: "um café"
    },
    {
      type: "choice",
      title: "Which sentence means “Some friends are at home” for a mixed or masculine group?",
      options: [
        "Uns amigos estão em casa.",
        "Umas amigos estão em casa.",
        "Um amigos estão em casa."
      ],
      answer: "Uns amigos estão em casa."
    },
    {
      type: "match",
      title: "Match each article + noun to its English meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        {
          pt: "um café",
          en: "a coffee"
        },
        {
          pt: "uma água",
          en: "a water"
        },
        {
          pt: "os amigos",
          en: "the friends"
        },
        {
          pt: "as amigas",
          en: "the friends (female)"
        },
        {
          pt: "uns amigos",
          en: "some friends"
        },
        {
          pt: "umas amigas",
          en: "some friends (female)"
        }
      ]
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "Eu quero ___ café, por favor.",
      options: [
        "um",
        "uma",
        "umas"
      ],
      answer: "um"
    },
    {
      type: "fill",
      title: "Complete the sentence.",
      sentence: "___ amigas estão em casa.",
      options: [
        "Umas",
        "Uns",
        "Um"
      ],
      answer: "Umas",
      hint: "Amigas is feminine plural."
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "Uns amigos estão em casa.",
      options: [
        "Uns amigos estão em casa.",
        "Umas amigas estão em casa.",
        "Um amigo está em casa.",
        "Os amigos estão em casa."
      ],
      answer: "Uns amigos estão em casa."
    },
    {
      type: "wordbank",
      title: "Build the sentence: “The coffee is good.”",
      hint: "Café is masculine singular.",
      source: "The coffee is good.",
      tokens: [
        "O",
        "boa",
        "está",
        "A",
        "bom.",
        "café"
      ],
      answer: "O café está bom."
    },
    {
      type: "type",
      title: "Translate into Portuguese: “A water, please.”",
      hint: "Água is feminine.",
      source: "A water, please.",
      placeholder: "Uma água, ...",
      accept: [
        "uma agua por favor"
      ],
      answer: "Uma água, por favor."
    }
  ]
};
