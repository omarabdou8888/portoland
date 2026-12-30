import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "a1-v3-6-historia-arte-e-ideias",
  steps: [
    {
      type: "context",
      eyebrow: "Contexto",
      title: "No centro cultural",
      intro: "Read the dialogue. Notice the words for stories, art, and ideas.",
      lines: [
        {
          speaker: "Ana",
          pt: "Lucas, olha que exposição interessante! Qual é o assunto?",
          en: "Lucas, look what an interesting exhibition! What is the subject?",
        },
        {
          speaker: "Lucas",
          pt: "É sobre a história da música no Brasil. Tem uma imagem linda e uma obra de arte para cada época.",
          en: "It's about the history of music in Brazil. There's a beautiful image and an artwork for each period.",
        },
        {
          speaker: "Ana",
          pt: "Que legal! E esse projeto novo? Fala sobre a realidade da cidade?",
          en: "How cool! And this new project? Does it talk about the reality of the city?",
        },
        {
          speaker: "Lucas",
          pt: "Fala. O interesse do projeto é mostrar a força da cultura e da arte na sociedade.",
          en: "It does. The project's interest is to show the strength of culture and art in society.",
        },
        {
          speaker: "Ana",
          pt: "Eu gosto quando a arte trata da vida e não só da morte ou da guerra.",
          en: "I like it when art deals with life and not only death or war.",
        },
        {
          speaker: "Lucas",
          pt: "Concordo. A verdade é que a cultura muda a sociedade. Todos aqui falam disso com respeito.",
          en: "I agree. The truth is that culture changes society. Everyone here talks about it with respect.",
        },
        {
          speaker: "Ana",
          pt: "E o acordo com o governo? Vai permitir mais projetos assim?",
          en: "And the agreement with the government? Will it allow more projects like this?",
        },
        {
          speaker: "Lucas",
          pt: "Espero que sim. A qualidade da arte é muito boa e o movimento cultural aqui está forte.",
          en: "I hope so. The quality of the art is very good and the cultural movement here is strong.",
        },
      ],
      note: "Observe: a história, a música, a arte, o projeto. Many words for ideas and culture are feminine nouns ending in -a.",
    },
    {
      type: "vocabBatch",
      title: "História e arte",
      hint: "A obra can mean a work of art, a project, or a work in general; a imagem is an image or picture.",
      items: [
        { pt: "a história", en: "story, history", partOfSpeech: ["noun"], gender: "f", ranks: [163] },
        { pt: "a música", en: "music; a song", partOfSpeech: ["noun"], gender: "f", ranks: [306] },
        { pt: "a arte", en: "art", partOfSpeech: ["noun"], gender: "f", ranks: [326] },
        { pt: "a obra", en: "work, artwork, project", partOfSpeech: ["noun"], gender: "f", ranks: [184] },
        { pt: "a imagem", en: "image, picture", partOfSpeech: ["noun"], gender: "f", ranks: [362] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Projeto e verdade",
      hint: "O assunto is the subject or topic of a conversation, book, or film.",
      items: [
        { pt: "o projeto", en: "project", partOfSpeech: ["noun"], gender: "m", ranks: [352] },
        { pt: "a verdade", en: "truth", partOfSpeech: ["noun"], gender: "f", ranks: [324] },
        { pt: "a realidade", en: "reality, real life", partOfSpeech: ["noun"], gender: "f", ranks: [477] },
        { pt: "o assunto", en: "subject, topic", partOfSpeech: ["noun"], gender: "m", ranks: [499] },
        { pt: "o interesse", en: "interest", partOfSpeech: ["noun"], gender: "m", ranks: [387] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Vida e sociedade",
      hint: "O deus means “God” or “a god”; a força is strength or force.",
      items: [
        { pt: "a morte", en: "death", partOfSpeech: ["noun"], gender: "f", ranks: [460] },
        { pt: "o deus", en: "God; a god", partOfSpeech: ["noun"], gender: "m", ranks: [355] },
        { pt: "a guerra", en: "war", partOfSpeech: ["noun"], gender: "f", ranks: [304] },
        { pt: "a força", en: "strength, force", partOfSpeech: ["noun"], gender: "f", ranks: [270] },
        { pt: "o respeito", en: "respect", partOfSpeech: ["noun"], gender: "m", ranks: [500] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Ação e mudança",
      hint: "Ação is action; qualidade is quality or quality of something.",
      items: [
        { pt: "ação", en: "action", partOfSpeech: ["noun"], gender: "f", ranks: [314] },
        { pt: "o movimento", en: "movement", partOfSpeech: ["noun"], gender: "m", ranks: [319] },
        { pt: "o processo", en: "process", partOfSpeech: ["noun"], gender: "m", ranks: [322] },
        { pt: "o acordo", en: "agreement, deal", partOfSpeech: ["noun"], gender: "m", ranks: [388] },
        { pt: "qualidade", en: "quality", partOfSpeech: ["noun"], gender: "f", ranks: [492] },
      ],
    },
    {
      type: "fill",
      title: "Complete a frase sobre a exposição.",
      hint: "This word means “subject” or “topic”.",
      sentence: "Qual é o ___ da exposição?",
      options: ["assunto", "acordo", "respeito"],
      answer: "assunto",
    },
    {
      type: "match",
      title: "Match each word to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        { pt: "a história", en: "story, history" },
        { pt: "a música", en: "music" },
        { pt: "a arte", en: "art" },
        { pt: "a verdade", en: "truth" },
        { pt: "o respeito", en: "respect" },
        { pt: "a qualidade", en: "quality" },
      ],
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "A música é uma forma de arte e faz parte da história do país.",
      options: [
        "A música é uma forma de arte e faz parte da história do país.",
        "A guerra é um assunto difícil e faz parte da história do mundo.",
        "A imagem é uma obra de arte e faz parte do projeto da escola.",
        "A força da cultura é um acordo entre o governo e a sociedade.",
      ],
      answer: "A música é uma forma de arte e faz parte da história do país.",
    },
    {
      type: "vocabBatch",
      title: "Relembrando",
      hint: "These action verbs come from the previous lesson.",
      recycle: true,
      items: [
        { pt: "contar", en: "to tell, to count", partOfSpeech: ["verb"] },
        { pt: "seguir", en: "to follow", partOfSpeech: ["verb"] },
        { pt: "descobrir", en: "to discover, to find out", partOfSpeech: ["verb"] },
        { pt: "mudar", en: "to change", partOfSpeech: ["verb"] },
        { pt: "explicar", en: "to explain", partOfSpeech: ["verb"] },
      ],
    },
    {
      type: "wordbank",
      title: "Use it: build the sentence “Music is a form of art.”",
      hint: "Start with A música and use uma forma de arte.",
      source: "Music is a form of art.",
      tokens: ["arte.", "A", "música", "é", "uma", "forma", "de", "força", "verdade"],
      answer: "A música é uma forma de arte.",
    },
  ],
};
