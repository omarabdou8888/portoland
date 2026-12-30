import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "a1-v1-1-quem-e-quem",
  steps: [
    {
      type: "context",
      eyebrow: "Contexto",
      title: "Quem é quem na família",
      intro: "Read the dialogue. Notice how Ana introduces the people around her.",
      lines: [
        {
          speaker: "Ana",
          pt: "Oi! Esta é a minha família. Este é o meu pai, o Paulo, e esta é a minha mãe, a Clara.",
          en: "Hi! This is my family. This is my father, Paulo, and this is my mother, Clara.",
        },
        {
          speaker: "Lucas",
          pt: "Prazer! E quem é a pessoa ao lado do seu pai?",
          en: "Nice to meet you! And who is the person next to your father?",
        },
        {
          speaker: "Ana",
          pt: "É o meu irmão, o Pedro. Ele é jovem e é professor.",
          en: "That's my brother, Pedro. He is young and he is a teacher.",
        },
        {
          speaker: "Lucas",
          pt: "E a criança? É sua irmã?",
          en: "And the child? Is she your sister?",
        },
        {
          speaker: "Ana",
          pt: "Sim, é a minha irmã. A nossa família é grande!",
          en: "Yes, she is my sister. Our family is big!",
        },
      ],
      note: "Observe: o pai, a mãe, o filho, a criança. Articles show gender, and many family words are nouns.",
    },
    {
      type: "vocabBatch",
      title: "Pronomes e pessoas",
      hint: "Notice which words replace people's names.",
      items: [
        { pt: "ela", en: "she, it", partOfSpeech: ["pronoun"], ranks: [50] },
        { pt: "ele", en: "he, it", partOfSpeech: ["pronoun"], ranks: [62] },
        { pt: "a pessoa", en: "person", partOfSpeech: ["noun"], gender: "f", ranks: [92] },
        { pt: "nós", en: "we, us", partOfSpeech: ["pronoun"], ranks: [264] },
        { pt: "a vida", en: "life", partOfSpeech: ["noun"], gender: "f", ranks: [99] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Família",
      hint: "Use these words to introduce the people closest to you.",
      items: [
        { pt: "o filho", en: "son, child", partOfSpeech: ["noun"], gender: "m", ranks: [167] },
        { pt: "a mãe", en: "mother", partOfSpeech: ["noun"], gender: "f", ranks: [339] },
        { pt: "o pai", en: "father, parents", partOfSpeech: ["noun"], gender: "m", ranks: [248] },
        { pt: "a família", en: "family", partOfSpeech: ["noun"], gender: "f", ranks: [271] },
        { pt: "relação", en: "relation, relationship", partOfSpeech: ["noun"], gender: "f", ranks: [241] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Amigos e gente",
      hint: "These words describe people in everyday conversation.",
      items: [
        { pt: "o amigo", en: "friend", partOfSpeech: ["noun"], gender: "m", ranks: [390] },
        { pt: "jovem", en: "young person", partOfSpeech: ["noun"], gender: "m/f", ranks: [392] },
        { pt: "a criança", en: "child", partOfSpeech: ["noun"], gender: "f", ranks: [297] },
        { pt: "o povo", en: "people", partOfSpeech: ["noun"], gender: "m", ranks: [344] },
        { pt: "humano", en: "human", partOfSpeech: ["adjective", "noun"], ranks: [350] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Na sociedade",
      hint: "Talk about roles and titles you hear in the news and at school.",
      items: [
        { pt: "o professor", en: "teacher", partOfSpeech: ["noun"], gender: "m", ranks: [312] },
        { pt: "o presidente", en: "president", partOfSpeech: ["noun"], gender: "m", ranks: [277] },
        { pt: "o político", en: "politician", partOfSpeech: ["noun"], gender: "m", ranks: [462] },
        { pt: "militar", en: "soldier; military", partOfSpeech: ["noun", "adjective"], gender: "m/f", ranks: [481] },
        { pt: "Senhor", en: "sir, mister; Lord", partOfSpeech: ["noun"], gender: "m", ranks: [335] },
      ],
    },
    {
      type: "fill",
      title: "Complete a apresentação.",
      hint: "This person is your mother.",
      sentence: "Esta é a minha ___. Ela é a minha mãe.",
      options: ["mãe", "pai", "filho"],
      answer: "mãe",
    },
    {
      type: "match",
      title: "Match each person to the English meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        { pt: "a família", en: "family" },
        { pt: "o pai", en: "father" },
        { pt: "a mãe", en: "mother" },
        { pt: "o filho", en: "son, child" },
        { pt: "a criança", en: "child" },
        { pt: "o amigo", en: "friend" },
      ],
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "A minha família é grande.",
      options: [
        "A minha família é grande.",
        "A minha família é pequena.",
        "O meu amigo é professor.",
        "A minha mãe é jovem.",
      ],
      answer: "A minha família é grande.",
    },
    {
      type: "vocabBatch",
      title: "Relembrando",
      hint: "These words come from your first A1 lessons.",
      recycle: true,
      items: [
        { pt: "eu", en: "I", partOfSpeech: ["pronoun"] },
        { pt: "você", en: "you", partOfSpeech: ["pronoun"] },
        { pt: "ser", en: "to be", partOfSpeech: ["verb"] },
        { pt: "estar", en: "to be", partOfSpeech: ["verb"] },
        { pt: "grande", en: "big", partOfSpeech: ["adjective"] },
      ],
    },
    {
      type: "wordbank",
      title: "Use it: build the sentence “My family is big.”",
      hint: "Start with A minha família. The verb comes next.",
      source: "My family is big.",
      tokens: ["grande.", "A", "minha", "família", "é", "pequena"],
      answer: "A minha família é grande.",
    },
  ],
};
