import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "a1-v4-4-verbos-e-palavras-para-concluir",
  steps: [
    {
      type: "context",
      eyebrow: "Contexto",
      title: "No centro de saúde do bairro",
      intro: "Read the dialogue. Notice the verbs and adjectives used to talk about health, projects, and plans.",
      lines: [
        {
          speaker: "Ana",
          pt: "Lucas, você está se sentindo bem? A barriga ainda dói?",
          en: "Lucas, are you feeling well? Does your stomach still hurt?",
        },
        {
          speaker: "Lucas",
          pt: "Estou melhor. O médico disse que eu preciso beber mais água e comer direito.",
          en: "I'm better. The doctor said I need to drink more water and eat properly.",
        },
        {
          speaker: "Ana",
          pt: "Que bom. E aquilo que você falou ontem, sobre o projeto principal? Vai aparecer no jornal?",
          en: "That's good. And that thing you mentioned yesterday, about the main project? Will it appear in the newspaper?",
        },
        {
          speaker: "Lucas",
          pt: "Vai. Talvez o projeto ganhe mais apoio. O contrário também pode ocorrer: algumas pessoas não vão gostar.",
          en: "It will. Maybe the project will gain more support. The opposite can also happen: some people won't like it.",
        },
        {
          speaker: "Ana",
          pt: "Mas vamos defender a ideia juntos. Uma função importante do grupo é realizar esse trabalho.",
          en: "But let's defend the idea together. An important function of the group is to carry out this work.",
        },
        {
          speaker: "Lucas",
          pt: "Concordo. A posição do grupo é clara: o projeto representa uma melhoria para a saúde. O seguinte é simples: vamos surgir com uma proposta e explicar bem, sem falar mal de ninguém.",
          en: "I agree. The group's position is clear: the project represents an improvement for health. The following is simple: we'll come forward with a proposal and explain it well, without speaking badly about anyone.",
        },
        {
          speaker: "Ana",
          pt: "E você vai falar em português na reunião?",
          en: "And are you going to speak in Portuguese at the meeting?",
        },
        {
          speaker: "Lucas",
          pt: "Vou! Vou tentar. Agora eu preciso ir: o médico seguinte já chegou.",
          en: "I will! I'll try. Now I need to go: the next doctor has already arrived.",
        },
      ],
      note: "Observe: aparecer, surgir, ocorrer, realizar, representar. These verbs help you talk about events, projects, and results.",
    },
    {
      type: "vocabBatch",
      title: "Palavras do dia a dia",
      hint: "Junto means “together” or “next to”; seguinte means “following” or “next”.",
      items: [
        { pt: "português", en: "Portuguese (language); Portuguese (adjective)", partOfSpeech: ["noun", "adjective"], ranks: [166] },
        { pt: "água", en: "water", partOfSpeech: ["noun"], gender: "f", ranks: [171] },
        { pt: "a barriga", en: "belly, stomach", partOfSpeech: ["noun"], gender: "f", ranks: [216] },
        { pt: "junto", en: "together, next to", partOfSpeech: ["adjective", "adverb"], ranks: [361] },
        { pt: "seguinte", en: "following, next", partOfSpeech: ["adjective"], ranks: [391] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Aparecer, surgir, ocorrer",
      hint: "Aparecer is to appear; surgir is to arise or emerge; ocorrer is to occur or happen.",
      items: [
        { pt: "aparecer", en: "to appear, to show up", partOfSpeech: ["verb"], ranks: [310] },
        { pt: "surgir", en: "to arise, to emerge, to appear", partOfSpeech: ["verb"], ranks: [478] },
        { pt: "ocorrer", en: "to occur, to happen", partOfSpeech: ["verb"], ranks: [495] },
        { pt: "representar", en: "to represent", partOfSpeech: ["verb"], ranks: [482] },
        { pt: "realizar", en: "to carry out, to make happen", partOfSpeech: ["verb"], ranks: [494] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Ganhar, defender e talvez",
      hint: "Preciso is an adjective meaning “necessary” or “precise”; talvez means “maybe”.",
      items: [
        { pt: "ganhar", en: "to win, to earn, to gain", partOfSpeech: ["verb"], ranks: [323] },
        { pt: "defender", en: "to defend", partOfSpeech: ["verb"], ranks: [493] },
        { pt: "mal", en: "badly, poorly; hardly", partOfSpeech: ["adverb"], ranks: [479] },
        { pt: "preciso", en: "necessary; precise", partOfSpeech: ["adjective"], ranks: [368] },
        { pt: "talvez", en: "maybe, perhaps", partOfSpeech: ["adverb"], ranks: [372] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Ideias e posição",
      hint: "Aquilo refers to “that” (something farther away or already mentioned).",
      items: [
        { pt: "aquilo", en: "that (more remote)", partOfSpeech: ["pronoun"], ranks: [371] },
        { pt: "posição", en: "position", partOfSpeech: ["noun"], gender: "f", ranks: [467] },
        { pt: "contrário", en: "contrary, opposite", partOfSpeech: ["adjective", "noun"], gender: "m", ranks: [469] },
        { pt: "uma função", en: "a function, role", partOfSpeech: ["noun"], gender: "f", ranks: [496] },
        { pt: "principal", en: "principal, main", partOfSpeech: ["adjective"], ranks: [497] },
      ],
    },
    {
      type: "fill",
      title: "Complete a frase sobre saúde.",
      hint: "The doctor told Lucas to drink more of this.",
      sentence: "O médico disse que eu preciso beber mais ___ durante o dia.",
      options: ["água", "barriga", "posição"],
      answer: "água",
    },
    {
      type: "match",
      title: "Match each word to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        { pt: "aparecer", en: "to appear" },
        { pt: "ganhar", en: "to win, to gain" },
        { pt: "defender", en: "to defend" },
        { pt: "realizar", en: "to carry out" },
        { pt: "talvez", en: "maybe" },
        { pt: "principal", en: "main, principal" },
      ],
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "Talvez o projeto principal apareça no jornal amanhã.",
      options: [
        "Talvez o projeto principal apareça no jornal amanhã.",
        "Talvez o médico principal beba mais água amanhã.",
        "Talvez a função principal do grupo mude amanhã.",
        "Talvez o contrário ocorra durante a reunião de amanhã.",
      ],
      answer: "Talvez o projeto principal apareça no jornal amanhã.",
    },
    {
      type: "vocabBatch",
      title: "Relembrando",
      hint: "These explanatory words come from the previous lesson.",
      recycle: true,
      items: [
        { pt: "o problema", en: "problem", partOfSpeech: ["noun"], gender: "m" },
        { pt: "a razão", en: "reason", partOfSpeech: ["noun"], gender: "f" },
        { pt: "a causa", en: "cause", partOfSpeech: ["noun"], gender: "f" },
        { pt: "o exemplo", en: "example", partOfSpeech: ["noun"], gender: "m" },
        { pt: "a situação", en: "situation", partOfSpeech: ["noun"], gender: "f" },
      ],
    },
    {
      type: "wordbank",
      title: "Use it: build the sentence “I need to drink more water during the day.”",
      hint: "Start with Eu preciso beber mais água and use durante o dia.",
      source: "I need to drink more water during the day.",
      tokens: ["dia.", "Eu", "preciso", "beber", "mais", "água", "durante", "o", "talvez", "barriga"],
      answer: "Eu preciso beber mais água durante o dia.",
    },
  ],
};
