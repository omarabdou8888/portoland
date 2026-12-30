import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "a1-v3-1-verbos-do-dia-a-dia",
  steps: [
    {
      type: "context",
      eyebrow: "Contexto",
      title: "Chegando na casa da Ana",
      intro: "Read the dialogue. Notice the everyday verbs for arriving, entering, leaving, and starting.",
      lines: [
        {
          speaker: "Lucas",
          pt: "Oi, Ana! Cheguei! Posso entrar?",
          en: "Hi, Ana! I'm here! Can I come in?",
        },
        {
          speaker: "Ana",
          pt: "Pode entrar, sim! Você chegou cedo. A festa começa às oito.",
          en: "Come in, yes! You arrived early. The party starts at eight.",
        },
        {
          speaker: "Lucas",
          pt: "Eu saí do trabalho às seis e vim direto para cá.",
          en: "I left work at six and came straight here.",
        },
        {
          speaker: "Ana",
          pt: "Ótimo! Pode pôr a bebida na mesa e colocar os copos aqui.",
          en: "Great! You can put the drinks on the table and place the glasses here.",
        },
        {
          speaker: "Lucas",
          pt: "Claro. Preciso de uma coisa? Você precisa de ajuda?",
          en: "Sure. Do I need anything? Do you need help?",
        },
        {
          speaker: "Ana",
          pt: "Pode trazer o bolo também. Depois a gente continua a conversa!",
          en: "You can bring the cake too. Afterwards we'll continue the conversation!",
        },
        {
          speaker: "Lucas",
          pt: "Combinado. Vou pegar o bolo e já volto.",
          en: "Deal. I'll get the cake and be right back.",
        },
      ],
      note: "Observe: chegar, entrar, sair, voltar, ficar. These verbs describe movement and position in everyday plans.",
    },
    {
      type: "vocabBatch",
      title: "Chegar, entrar e sair",
      hint: "Notice the differences: chegar is to arrive, entrar is to go in, sair is to leave.",
      items: [
        { pt: "chegar", en: "to arrive", partOfSpeech: ["verb"], ranks: [98] },
        { pt: "entrar", en: "to enter, to come in", partOfSpeech: ["verb"], ranks: [178] },
        { pt: "sair", en: "to leave, to go out", partOfSpeech: ["verb"], ranks: [169] },
        { pt: "voltar", en: "to return, to come back", partOfSpeech: ["verb"], ranks: [180] },
        { pt: "ficar", en: "to stay; to be located", partOfSpeech: ["verb"], ranks: [79] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Começar, continuar e acabar",
      hint: "Pôr and colocar both mean “to put”; colocar is very common in Brazilian Portuguese.",
      items: [
        { pt: "começar", en: "to begin, to start", partOfSpeech: ["verb"], ranks: [113] },
        { pt: "continuar", en: "to continue", partOfSpeech: ["verb"], ranks: [174] },
        { pt: "acabar", en: "to finish, to end", partOfSpeech: ["verb"], ranks: [172] },
        { pt: "pôr", en: "to put, to place", partOfSpeech: ["verb"], ranks: [161] },
        { pt: "colocar", en: "to put, to place", partOfSpeech: ["verb"], ranks: [315] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Encontrar, chamar e pedir",
      hint: "Chamar is to call someone; pedir is to ask for something.",
      items: [
        { pt: "encontrar", en: "to find, to meet", partOfSpeech: ["verb"], ranks: [117] },
        { pt: "chamar", en: "to call", partOfSpeech: ["verb"], ranks: [144] },
        { pt: "pensar", en: "to think", partOfSpeech: ["verb"], ranks: [148] },
        { pt: "tomar", en: "to take; to drink", partOfSpeech: ["verb"], ranks: [183] },
        { pt: "pedir", en: "to ask for, to request", partOfSpeech: ["verb"], ranks: [318] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Tentar, trazer e precisar",
      hint: "Precisar de means “to need”; perder is to lose or to miss.",
      items: [
        { pt: "tentar", en: "to try, to attempt", partOfSpeech: ["verb"], ranks: [292] },
        { pt: "trazer", en: "to bring", partOfSpeech: ["verb"], ranks: [303] },
        { pt: "perder", en: "to lose, to miss", partOfSpeech: ["verb"], ranks: [266] },
        { pt: "viver", en: "to live", partOfSpeech: ["verb"], ranks: [182] },
        { pt: "precisar", en: "to need", partOfSpeech: ["verb"], ranks: [366] },
      ],
    },
    {
      type: "fill",
      title: "Complete a frase sobre a festa.",
      hint: "This verb means “to arrive”.",
      sentence: "Eu ___ na casa da Ana às sete e meia.",
      options: ["chego", "saio", "perco"],
      answer: "chego",
    },
    {
      type: "match",
      title: "Match each verb to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        { pt: "chegar", en: "to arrive" },
        { pt: "sair", en: "to leave" },
        { pt: "começar", en: "to begin" },
        { pt: "trazer", en: "to bring" },
        { pt: "pedir", en: "to ask for" },
        { pt: "precisar", en: "to need" },
      ],
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "Eu chego em casa, tomo banho e como alguma coisa.",
      options: [
        "Eu chego em casa, tomo banho e como alguma coisa.",
        "Eu saio de casa, começo o trabalho e volto tarde.",
        "Eu entro na loja, procuro o presente e pago.",
        "Eu fico em casa, penso no jantar e cozinho.",
      ],
      answer: "Eu chego em casa, tomo banho e como alguma coisa.",
    },
    {
      type: "vocabBatch",
      title: "Relembrando",
      hint: "These basic verbs come from your first A1 lessons.",
      recycle: true,
      items: [
        { pt: "ser", en: "to be", partOfSpeech: ["verb"] },
        { pt: "estar", en: "to be (state)", partOfSpeech: ["verb"] },
        { pt: "ir", en: "to go", partOfSpeech: ["verb"] },
        { pt: "ter", en: "to have", partOfSpeech: ["verb"] },
        { pt: "fazer", en: "to do, to make", partOfSpeech: ["verb"] },
      ],
    },
    {
      type: "wordbank",
      title: "Use it: build the sentence “I need help to set the table.”",
      hint: "Start with Eu preciso and use para colocar no fim.",
      source: "I need help to set the table.",
      tokens: ["mesa.", "Eu", "preciso", "de", "ajuda", "para", "colocar", "a", "trazer"],
      answer: "Eu preciso de ajuda para colocar a mesa.",
    },
  ],
};
