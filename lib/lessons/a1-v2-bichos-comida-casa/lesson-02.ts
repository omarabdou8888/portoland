import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "a1-v2-2-mais-bichos-e-o-mundo",
  steps: [
    {
      type: "context",
      eyebrow: "Contexto",
      title: "No zoológico e no aquário",
      intro: "Read the dialogue. Notice the names of the animals and places around them.",
      lines: [
        {
          speaker: "Ana",
          pt: "Lucas, olha que animal enorme! É uma baleia?",
          en: "Lucas, look what a huge animal! Is it a whale?",
        },
        {
          speaker: "Lucas",
          pt: "É sim! E ali, no tanque, tem um tubarão. No zoológico também tem urso, macaco e leão.",
          en: "Yes, it is! And there, in the tank, there is a shark. In the zoo there are also bears, monkeys, and lions.",
        },
        {
          speaker: "Ana",
          pt: "E aquele bicho pequeno, na terra? É uma aranha?",
          en: "And that small critter on the ground? Is it a spider?",
        },
        {
          speaker: "Lucas",
          pt: "Não, é uma formiga. As aranhas ficam ali, na teia.",
          en: "No, it's an ant. The spiders are there, on the web.",
        },
        {
          speaker: "Ana",
          pt: "Olha a cabra e o cordeiro no campo! Eles vivem perto do rio.",
          en: "Look at the goat and the lamb in the field! They live near the river.",
        },
        {
          speaker: "Lucas",
          pt: "Que legal! O campo é um lugar bonito para os animais.",
          en: "How cool! The countryside is a beautiful place for the animals.",
        },
      ],
      note: "Observe: a cabra, o cachorro, a baleia, o macaco, o tubarão, o urso, o cordeiro. Notice the gender of each animal: o cachorro, a cabra, o urso, a baleia.",
    },
    {
      type: "vocabBatch",
      title: "Mais bichos",
      hint: "Cachorro is the everyday word for a dog; cão is a little more formal.",
      items: [
        { pt: "a cabra", en: "goat", partOfSpeech: ["noun"], gender: "f", ranks: [29] },
        { pt: "o cachorro", en: "dog", partOfSpeech: ["noun"], gender: "m", ranks: [30] },
        { pt: "o cordeiro", en: "lamb", partOfSpeech: ["noun"], gender: "m", ranks: [38] },
        { pt: "o urso", en: "bear", partOfSpeech: ["noun"], gender: "m", ranks: [37] },
        { pt: "o animal", en: "animal", partOfSpeech: ["noun"], gender: "m", ranks: [381] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Bichos do mar e da selva",
      hint: "Notice the articles: a baleia, o tubarão, a aranha, a formiga.",
      items: [
        { pt: "a baleia", en: "whale", partOfSpeech: ["noun"], gender: "f", ranks: [31] },
        { pt: "o tubarão", en: "shark", partOfSpeech: ["noun"], gender: "m", ranks: [35] },
        { pt: "o macaco", en: "monkey", partOfSpeech: ["noun"], gender: "m", ranks: [32] },
        { pt: "a aranha", en: "spider", partOfSpeech: ["noun"], gender: "f", ranks: [33] },
        { pt: "a formiga", en: "ant", partOfSpeech: ["noun"], gender: "f", ranks: [34] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Bichos e o mundo",
      hint: "O campo is the countryside or a field; a terra is the land or earth.",
      items: [
        { pt: "o mamífero", en: "mammal", partOfSpeech: ["noun"], gender: "m", ranks: [36] },
        { pt: "a terra", en: "land, earth, ground", partOfSpeech: ["noun"], gender: "f", ranks: [149] },
        { pt: "o campo", en: "field, countryside", partOfSpeech: ["noun"], gender: "m", ranks: [287] },
        { pt: "o rio", en: "river", partOfSpeech: ["noun"], gender: "m", ranks: [299] },
        { pt: "o mundo", en: "world", partOfSpeech: ["noun"], gender: "m", ranks: [122] },
      ],
    },
    {
      type: "vocabBatch",
      title: "Coisas do dia a dia",
      hint: "Espaço means space or room; a noite is the night.",
      items: [
        { pt: "o lugar", en: "place", partOfSpeech: ["noun"], gender: "m", ranks: [257] },
        { pt: "a coisa", en: "thing", partOfSpeech: ["noun"], gender: "f", ranks: [93] },
        { pt: "espaço", en: "space, room", partOfSpeech: ["noun"], gender: "m", ranks: [380] },
        { pt: "a luz", en: "light", partOfSpeech: ["noun"], gender: "f", ranks: [488] },
        { pt: "a noite", en: "night", partOfSpeech: ["noun"], gender: "f", ranks: [364] },
      ],
    },
    {
      type: "fill",
      title: "Complete the sentence about the whale.",
      hint: "This is the largest animal in the world.",
      sentence: "A ___ vive no mar e é o maior animal do mundo.",
      options: ["baleia", "formiga", "cabra"],
      answer: "baleia",
    },
    {
      type: "match",
      title: "Match each animal to its meaning.",
      hint: "Pick a Portuguese item, then its English match.",
      pairs: [
        { pt: "a cabra", en: "goat" },
        { pt: "o cachorro", en: "dog" },
        { pt: "o urso", en: "bear" },
        { pt: "o tubarão", en: "shark" },
        { pt: "o macaco", en: "monkey" },
        { pt: "a formiga", en: "ant" },
      ],
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "A aranha e a formiga são bichos pequenos.",
      options: [
        "A aranha e a formiga são bichos pequenos.",
        "O urso e o macaco são bichos grandes.",
        "A baleia e o tubarão vivem na terra.",
        "A cabra e o cordeiro vivem no mar.",
      ],
      answer: "A aranha e a formiga são bichos pequenos.",
    },
    {
      type: "vocabBatch",
      title: "Relembrando",
      hint: "These farm words come from the previous lesson.",
      recycle: true,
      items: [
        { pt: "o cavalo", en: "horse", partOfSpeech: ["noun"], gender: "m" },
        { pt: "a vaca", en: "cow", partOfSpeech: ["noun"], gender: "f" },
        { pt: "o peixe", en: "fish", partOfSpeech: ["noun"], gender: "m" },
        { pt: "o gado", en: "cattle, livestock", partOfSpeech: ["noun"], gender: "m" },
        { pt: "o pássaro", en: "bird, songbird", partOfSpeech: ["noun"], gender: "m" },
      ],
    },
    {
      type: "wordbank",
      title: "Use it: build the sentence “The countryside is a beautiful place.”",
      hint: "Start with O campo and use um lugar bonito at the end.",
      source: "The countryside is a beautiful place.",
      tokens: ["bonito.", "O", "campo", "é", "um", "lugar", "noite"],
      answer: "O campo é um lugar bonito.",
    },
  ],
};
