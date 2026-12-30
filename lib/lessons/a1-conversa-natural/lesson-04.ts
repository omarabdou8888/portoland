import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "a1-conv-4-contando-e-perguntando",
  steps: [
    {
      type: "context",
      eyebrow: "Conversa natural",
      title: "Por que você chegou tarde?",
      intro: "Read the dialogue. Notice how Lucas tells a short story and checks meaning.",
      lines: [
        {
          speaker: "Ana",
          pt: "Lucas, por que você chegou tarde hoje?",
          en: "Lucas, why did you arrive late today?",
        },
        {
          speaker: "Lucas",
          pt: "Sabe o que aconteceu? O trânsito estava horrível.",
          en: "Do you know what happened? The traffic was awful.",
        },
        {
          speaker: "Ana",
          pt: "O que você quer dizer? Estava muito ruim?",
          en: "What do you mean? Was it very bad?",
        },
        {
          speaker: "Lucas",
          pt: "Isso. De repente, começou a chover forte e o ônibus parou.",
          en: "Yes. Suddenly, it started raining hard and the bus stopped.",
        },
        {
          speaker: "Ana",
          pt: "E depois?",
          en: "And then?",
        },
        {
          speaker: "Lucas",
          pt: "Depois eu desci e vim a pé. No final, cheguei quinze minutos atrasado. Por isso eu estou um pouco cansado.",
          en: "Then I got off and came on foot. In the end, I arrived fifteen minutes late. That's why I'm a little tired.",
        },
        {
          speaker: "Ana",
          pt: "Entendi. E se amanhã chover de novo?",
          en: "I see. And what if it rains again tomorrow?",
        },
        {
          speaker: "Lucas",
          pt: "E se...? Talvez eu saia mais cedo.",
          en: "What if...? Maybe I'll leave earlier.",
        },
      ],
      note: "Register: these chunks are neutral to informal. Use O que você quer dizer? when you need clarification, De repente... and No final... to move a story along, Por isso... to give a result, and E se...? to suggest a simple hypothetical.",
    },
    {
      type: "vocab",
      pt: "O que você quer dizer?",
      en: "What do you mean?",
      example: "O que você quer dizer com “mais tarde”?",
      exampleEn: "What do you mean by “later”?",
    },
    {
      type: "vocab",
      pt: "Por isso...",
      en: "That's why...; So...",
      example: "Por isso eu não fui à festa.",
      exampleEn: "That's why I didn't go to the party.",
    },
    {
      type: "vocab",
      pt: "De repente...",
      en: "Suddenly...",
      example: "De repente, começou a chover.",
      exampleEn: "Suddenly, it started to rain.",
    },
    {
      type: "vocab",
      pt: "No final...",
      en: "In the end...; Finally...",
      example: "No final, deu tudo certo.",
      exampleEn: "In the end, everything worked out.",
    },
    {
      type: "vocab",
      pt: "E se...?",
      en: "What if...?",
      example: "E se a gente for junto?",
      exampleEn: "What if we go together?",
    },
    {
      type: "match",
      title: "Match each chunk to its meaning.",
      hint: "Pick a Portuguese expression, then its English match.",
      pairs: [
        { pt: "O que você quer dizer?", en: "What do you mean?" },
        { pt: "Por isso...", en: "That's why..." },
        { pt: "De repente...", en: "Suddenly..." },
        { pt: "No final...", en: "In the end..." },
        { pt: "E se...?", en: "What if...?" },
        { pt: "Depois", en: "Then, afterwards" },
      ],
    },
    {
      type: "fill",
      title: "Complete a história.",
      hint: "Use the chunk that introduces something unexpected.",
      sentence: "___ , começou a chover forte.",
      options: ["De repente", "No final", "Por isso"],
      answer: "De repente",
    },
    {
      type: "choice",
      title: "What does “O que você quer dizer?” mean?",
      hint: "You ask it when something is not clear.",
      options: [
        "What do you mean?",
        "What do you want?",
        "Where are you going?",
      ],
      answer: "What do you mean?",
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "De repente, começou a chover forte.",
      options: [
        "De repente, começou a chover forte.",
        "No final, começou a chover forte.",
        "Por isso, começou a chover forte.",
        "E se começou a chover forte?",
      ],
      answer: "De repente, começou a chover forte.",
    },
    {
      type: "wordbank",
      title: "Use it: build the sentence “In the end, I arrived home early.”",
      hint: "Start with No final and use cheguei em casa cedo.",
      source: "In the end, I arrived home early.",
      tokens: ["cedo.", "No", "final,", "cheguei", "em", "casa", "De", "repente", "Por"],
      answer: "No final, cheguei em casa cedo.",
    },
  ],
};
