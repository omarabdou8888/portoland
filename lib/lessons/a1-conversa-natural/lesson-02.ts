import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "a1-conv-2-tipo-entao-assim",
  steps: [
    {
      type: "context",
      eyebrow: "Conversa natural",
      title: "O café novo",
      intro: "Read the dialogue. Notice how tipo, então, and assim organize the conversation.",
      lines: [
        {
          speaker: "Ana",
          pt: "Lucas, o que você acha do novo café perto da escola?",
          en: "Lucas, what do you think of the new café near the school?",
        },
        {
          speaker: "Lucas",
          pt: "Olha, é tipo uma padaria, mas vende café também. Então, dá para comer e beber lá.",
          en: "Look, it's kind of a bakery, but it sells coffee too. So you can eat and drink there.",
        },
        {
          speaker: "Ana",
          pt: "E o atendimento? É bom?",
          en: "And the service? Is it good?",
        },
        {
          speaker: "Lucas",
          pt: "É bem simples. Assim, você faz o pedido no balcão e senta onde quiser.",
          en: "It's very simple. Like this: you order at the counter and sit wherever you want.",
        },
        {
          speaker: "Ana",
          pt: "Tipo fast-food?",
          en: "Like fast food?",
        },
        {
          speaker: "Lucas",
          pt: "Mais ou menos. Então, vamos lá hoje?",
          en: "More or less. So, shall we go there today?",
        },
        {
          speaker: "Ana",
          pt: "Vamos. Mas eu não sei o caminho.",
          en: "Let's go. But I don't know the way.",
        },
        {
          speaker: "Lucas",
          pt: "Faz assim: segue reto e entra na primeira rua à direita.",
          en: "Do it like this: go straight and turn into the first street on the right.",
        },
      ],
      note: "Register: tipo, então, and assim are everywhere in informal spoken Brazilian Portuguese. They often do not translate word for word — listen to what they do in the sentence: tipo softens or gives an example, então moves the conversation forward, and assim introduces the way to do something.",
    },
    {
      type: "vocab",
      pt: "tipo",
      en: "like, kind of (filler)",
      example: "Ele é tipo um professor para mim.",
      exampleEn: "He's like a teacher to me.",
    },
    {
      type: "vocab",
      pt: "Então...",
      en: "So...; Then... (filler / discourse marker)",
      example: "Então, vamos começar agora?",
      exampleEn: "So, shall we start now?",
    },
    {
      type: "vocab",
      pt: "assim",
      en: "like this, so (filler / manner)",
      example: "Faz assim: aperta este botão.",
      exampleEn: "Do it like this: press this button.",
    },
    {
      type: "match",
      title: "Match each expression to its meaning.",
      hint: "Pick a Portuguese expression, then its English match.",
      pairs: [
        { pt: "tipo", en: "like, kind of" },
        { pt: "Então...", en: "So...; Then..." },
        { pt: "assim", en: "like this, so" },
        { pt: "Pois é.", en: "Yeah, that's right." },
        { pt: "Pode deixar.", en: "Leave it to me." },
        { pt: "Que legal!", en: "How cool!" },
      ],
    },
    {
      type: "fill",
      title: "Complete o começo da conversa.",
      hint: "Use the filler that means “so” to start a conversation.",
      sentence: "___, vamos começar a reunião agora?",
      options: ["Então", "Tipo", "Assim"],
      answer: "Então",
    },
    {
      type: "choice",
      title: "In “Ela é tipo uma professora para mim”, what does “tipo” mean?",
      hint: "It is not a literal category here.",
      options: ["like / kind of", "very", "never"],
      answer: "like / kind of",
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "Então, vamos resolver isso agora?",
      options: [
        "Então, vamos resolver isso agora?",
        "Tipo, vamos resolver isso agora?",
        "Assim, vamos resolver isso agora?",
        "Pois é, vamos resolver isso agora?",
      ],
      answer: "Então, vamos resolver isso agora?",
    },
    {
      type: "wordbank",
      title: "Use it: build the sentence “Do it like this: go straight and turn right.”",
      hint: "Start with Faz assim and use the words that give directions.",
      source: "Do it like this: go straight and turn right.",
      tokens: ["direita.", "Faz", "assim:", "segue", "reto", "e", "entra", "à", "tipo", "então"],
      answer: "Faz assim: segue reto e entra à direita.",
    },
  ],
};
