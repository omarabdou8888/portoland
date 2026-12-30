import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "a1-v1-4-sentir-e-viver",
  steps: [
    {
      type: "context",
      eyebrow: "Contexto",
      title: "Na fisioterapia",
      intro: "Read the dialogue. Notice the words for the lower body, bones, and the senses.",
      lines: [
        {
          speaker: "Fisioterapeuta",
          pt: "Bom dia! O que você sente hoje?",
          en: "Good morning! What do you feel today?",
        },
        {
          speaker: "Lucas",
          pt: "Sinto dor nas costelas, no lombo e na coxa.",
          en: "I feel pain in my ribs, lower back, and thigh.",
        },
        {
          speaker: "Fisioterapeuta",
          pt: "Entendo. E o cotovelo, o punho, o calcanhar e o tornozelo?",
          en: "I see. And your elbow, wrist, heel, and ankle?",
        },
        {
          speaker: "Lucas",
          pt: "O cotovelo está bem, mas o tornozelo está inchado.",
          en: "My elbow is fine, but my ankle is swollen.",
        },
        {
          speaker: "Fisioterapeuta",
          pt: "Vamos olhar e ouvir com calma. O corpo nasce, vive e também morre — precisamos cuidar dele.",
          en: "Let's look and listen calmly. The body is born, lives, and also dies — we need to take care of it.",
        },
      ],
      note: "Observe: sentir, ouvir, olhar, nascer, morrer. Sentir and ouvir are common -ir verbs; nascer and morrer describe the beginning and end of life.",
    },
    {
      type: "vocabBatch",
      title: "Pernas e tronco",
      hint: "Start with the lower body and the trunk.",
      items: [
        { pt: "o seio", en: "breast, bosom", partOfSpeech: ["noun"], gender: "m", ranks: [203] },
        { pt: "o ventre", en: "belly, abdomen; womb", partOfSpeech: ["noun"], gender: "m", ranks: [223] },
        { pt: "o colo", en: "lap (of a person)", partOfSpeech: ["noun"], gender: "m", ranks: [218] },
        { pt: "a coxa", en: "thigh", partOfSpeech: ["noun"], gender: "f", ranks: [222] },
        { pt: "o lombo", en: "lower back, loin", partOfSpeech: ["noun"], gender: "m", ranks: [239] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Dentro do corpo",
      hint: "These parts work inside the body, but you can name them.",
      items: [
        { pt: "o nervo", en: "nerve", partOfSpeech: ["noun"], gender: "m", ranks: [212] },
        { pt: "o rim", en: "kidney", partOfSpeech: ["noun"], gender: "m", ranks: [229] },
        { pt: "o crânio", en: "skull", partOfSpeech: ["noun"], gender: "m", ranks: [230] },
        { pt: "o intestino", en: "intestine", partOfSpeech: ["noun"], gender: "m", ranks: [231] },
        { pt: "a bexiga", en: "bladder", partOfSpeech: ["noun"], gender: "f", ranks: [233] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Ossos e articulações",
      hint: "Notice the gender of each word: a costela, o cotovelo.",
      items: [
        { pt: "a costela", en: "rib", partOfSpeech: ["noun"], gender: "f", ranks: [234] },
        { pt: "o cotovelo", en: "elbow", partOfSpeech: ["noun"], gender: "m", ranks: [235] },
        { pt: "o punho", en: "wrist, fist", partOfSpeech: ["noun"], gender: "m", ranks: [227] },
        { pt: "o calcanhar", en: "heel", partOfSpeech: ["noun"], gender: "m", ranks: [237] },
        { pt: "o tornozelo", en: "ankle", partOfSpeech: ["noun"], gender: "m", ranks: [238] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Sentidos e vida",
      hint: "These verbs help you talk about what you feel, hear, and see.",
      items: [
        { pt: "sentir", en: "to feel", partOfSpeech: ["verb"], ranks: [259] },
        { pt: "ouvir", en: "to hear, to listen", partOfSpeech: ["verb"], ranks: [378] },
        { pt: "olhar", en: "to look (at)", partOfSpeech: ["verb"], ranks: [386] },
        { pt: "nascer", en: "to be born", partOfSpeech: ["verb"], ranks: [376] },
        { pt: "morrer", en: "to die", partOfSpeech: ["verb"], ranks: [302] },
      ],
    },
    {
      type: "fill",
      title: "Complete a frase sobre o corpo.",
      hint: "This joint connects the arm to the hand.",
      sentence: "O ___ fica entre o braço e a mão.",
      options: ["punho", "joelho", "calcanhar"],
      answer: "punho",
    },
    {
      type: "match",
      title: "Match each body word to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        { pt: "o cotovelo", en: "elbow" },
        { pt: "o tornozelo", en: "ankle" },
        { pt: "o calcanhar", en: "heel" },
        { pt: "o rim", en: "kidney" },
        { pt: "o nervo", en: "nerve" },
        { pt: "a costela", en: "rib" },
      ],
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "Sinto dor no lombo e no tornozelo.",
      options: [
        "Sinto dor no lombo e no tornozelo.",
        "Sinto dor no cotovelo e no punho.",
        "Sinto dor na coxa e no calcanhar.",
        "Sinto dor no rim e na bexiga.",
      ],
      answer: "Sinto dor no lombo e no tornozelo.",
    },
    {
      type: "vocabBatch",
      title: "Relembrando",
      hint: "These body words come from the previous lesson.",
      recycle: true,
      items: [
        { pt: "o corpo", en: "body", partOfSpeech: ["noun"], gender: "m" },
        { pt: "o coração", en: "heart", partOfSpeech: ["noun"], gender: "m" },
        { pt: "o sangue", en: "blood", partOfSpeech: ["noun"], gender: "m" },
        { pt: "o estômago", en: "stomach", partOfSpeech: ["noun"], gender: "m" },
      ],
    },
    {
      type: "wordbank",
      title: "Use it: build the sentence “I feel and I hear.”",
      hint: "Start with Eu and connect the two verbs with e.",
      source: "I feel and I hear.",
      tokens: ["ouço.", "Eu", "sinto", "e", "olho", "nasce"],
      answer: "Eu sinto e ouço.",
    },
  ],
};
