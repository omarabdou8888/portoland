import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "a1-v3-5-verbos-para-contar-e-resolver",
  steps: [
    {
      type: "context",
      eyebrow: "Contexto",
      title: "O celular perdido",
      intro: "Read the dialogue. Notice the verbs for telling a story, explaining, and solving a problem.",
      lines: [
        {
          speaker: "Ana",
          pt: "Lucas, você parece preocupado. O que aconteceu?",
          en: "Lucas, you seem worried. What happened?",
        },
        {
          speaker: "Lucas",
          pt: "Eu perdi meu celular. Não lembro onde deixei. Pode me ajudar?",
          en: "I lost my phone. I don't remember where I left it. Can you help me?",
        },
        {
          speaker: "Ana",
          pt: "Claro! Vamos contar a história desde o começo. Onde você estava?",
          en: "Sure! Let's tell the story from the beginning. Where were you?",
        },
        {
          speaker: "Lucas",
          pt: "Eu estava no café. Depois eu parti para o trabalho e procurei o celular na bolsa.",
          en: "I was at the café. Then I left for work and looked for the phone in my bag.",
        },
        {
          speaker: "Ana",
          pt: "Você consegue ligar para o celular? Se ele existir perto de você, a gente descobre onde está.",
          en: "Can you call the phone? If it is somewhere near you, we'll find out where it is.",
        },
        {
          speaker: "Lucas",
          pt: "Boa ideia! Vou tentar. ... Ah, caiu no chão, atrás da cadeira!",
          en: "Good idea! I'll try. ... Ah, it fell on the floor, behind the chair!",
        },
        {
          speaker: "Ana",
          pt: "Que bom! Agora você pode explicar tudo para mim e eu não preciso mudar o plano.",
          en: "Great! Now you can explain everything to me and I don't need to change the plan.",
        },
      ],
      note: "Observe: contar uma história, seguir um plano, resolver um problema. These verbs help you connect events when you tell a story.",
    },
    {
      type: "vocabBatch",
      title: "Contar uma história",
      hint: "Parecer means “to seem”; existir is “to exist”.",
      items: [
        { pt: "contar", en: "to tell, to count", partOfSpeech: ["verb"], ranks: [274] },
        { pt: "seguir", en: "to follow, to continue", partOfSpeech: ["verb"], ranks: [280] },
        { pt: "parecer", en: "to seem", partOfSpeech: ["verb"], ranks: [159] },
        { pt: "existir", en: "to exist", partOfSpeech: ["verb"], ranks: [138] },
        { pt: "partir", en: "to leave, to depart", partOfSpeech: ["verb"], ranks: [137] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Considerar e tratar",
      hint: "Permitir is to permit or allow; manter is to keep or maintain.",
      items: [
        { pt: "considerar", en: "to consider", partOfSpeech: ["verb"], ranks: [246] },
        { pt: "tratar", en: "to treat, to deal with", partOfSpeech: ["verb"], ranks: [256] },
        { pt: "manter", en: "to keep, to maintain", partOfSpeech: ["verb"], ranks: [311] },
        { pt: "definir", en: "to define", partOfSpeech: ["verb"], ranks: [338] },
        { pt: "permitir", en: "to permit, to allow", partOfSpeech: ["verb"], ranks: [354] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Mudar e resolver",
      hint: "Ligar can mean “to connect” or “to turn on”; ligar para alguém means “to call someone”.",
      items: [
        { pt: "cair", en: "to fall", partOfSpeech: ["verb"], ranks: [370] },
        { pt: "descobrir", en: "to discover, to find out", partOfSpeech: ["verb"], ranks: [383] },
        { pt: "ligar", en: "to connect, to turn on; to call", partOfSpeech: ["verb"], ranks: [385] },
        { pt: "mudar", en: "to change", partOfSpeech: ["verb"], ranks: [395] },
        { pt: "resolver", en: "to resolve, to solve, to decide", partOfSpeech: ["verb"], ranks: [466] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Explicar e ajudar",
      hint: "Perceber is to notice or understand; lembrar is to remember.",
      items: [
        { pt: "explicar", en: "to explain", partOfSpeech: ["verb"], ranks: [474] },
        { pt: "formar", en: "to form, to train, to graduate", partOfSpeech: ["verb"], ranks: [475] },
        { pt: "lembrar", en: "to remember; to remind", partOfSpeech: ["verb"], ranks: [480] },
        { pt: "perceber", en: "to notice, to perceive, to understand", partOfSpeech: ["verb"], ranks: [487] },
        { pt: "ajudar", en: "to help", partOfSpeech: ["verb"], ranks: [490] },
      ],
    },
    {
      type: "fill",
      title: "Complete a frase sobre o celular.",
      hint: "This verb means “to remember”.",
      sentence: "Eu não ___ onde deixei meu celular.",
      options: ["lembro", "mudo", "caio"],
      answer: "lembro",
    },
    {
      type: "match",
      title: "Match each verb to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        { pt: "contar", en: "to tell, to count" },
        { pt: "seguir", en: "to follow" },
        { pt: "descobrir", en: "to discover, to find out" },
        { pt: "resolver", en: "to resolve, to solve" },
        { pt: "explicar", en: "to explain" },
        { pt: "ajudar", en: "to help" },
      ],
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "Eu não lembro onde deixei o celular, mas você pode me ajudar?",
      options: [
        "Eu não lembro onde deixei o celular, mas você pode me ajudar?",
        "Eu não sei onde coloquei a chave, mas você pode me explicar?",
        "Eu não percebo onde caiu o celular, mas você pode me ligar?",
        "Eu não quero mudar o plano, mas você pode me seguir?",
      ],
      answer: "Eu não lembro onde deixei o celular, mas você pode me ajudar?",
    },
    {
      type: "vocabBatch",
      title: "Relembrando",
      hint: "These city and work words come from the previous lesson.",
      recycle: true,
      items: [
        { pt: "o centro", en: "center, downtown", partOfSpeech: ["noun"], gender: "m" },
        { pt: "o trabalho", en: "work", partOfSpeech: ["noun"], gender: "m" },
        { pt: "o caminho", en: "path, way", partOfSpeech: ["noun"], gender: "m" },
        { pt: "a escola", en: "school", partOfSpeech: ["noun"], gender: "f" },
        { pt: "o local", en: "location, place", partOfSpeech: ["noun"], gender: "m" },
      ],
    },
    {
      type: "wordbank",
      title: "Use it: build the sentence “I don't remember where I put the phone.”",
      hint: "Start with Eu não lembro and use onde coloquei o celular.",
      source: "I don't remember where I put the phone.",
      tokens: ["celular.", "Eu", "não", "lembro", "onde", "coloquei", "o", "perdi", "ligar"],
      answer: "Eu não lembro onde coloquei o celular.",
    },
  ],
};
