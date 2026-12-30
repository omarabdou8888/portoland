import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "a1-conv-3-opiniao-acordo-duvida",
  steps: [
    {
      type: "context",
      eyebrow: "Conversa natural",
      title: "Depois do filme",
      intro: "Read the dialogue. Notice how Ana and Lucas give opinions, agree, and show uncertainty.",
      lines: [
        {
          speaker: "Ana",
          pt: "Lucas, o que você achou do filme?",
          en: "Lucas, what did you think of the movie?",
        },
        {
          speaker: "Lucas",
          pt: "Na minha opinião, o filme é muito bom. E você?",
          en: "In my opinion, the movie is very good. And you?",
        },
        {
          speaker: "Ana",
          pt: "Acho que o começo é um pouco lento, mas eu gostei.",
          en: "I think the beginning is a little slow, but I liked it.",
        },
        {
          speaker: "Lucas",
          pt: "Concordo, exatamente! O final é ótimo.",
          en: "I agree, exactly! The ending is great.",
        },
        {
          speaker: "Ana",
          pt: "Você acha que a Clara também vai gostar?",
          en: "Do you think Clara will like it too?",
        },
        {
          speaker: "Lucas",
          pt: "Não tenho certeza, talvez ela prefira outro tipo de filme.",
          en: "I'm not sure, maybe she prefers another kind of movie.",
        },
        {
          speaker: "Ana",
          pt: "Pois é. Vamos perguntar para ela.",
          en: "Yeah. Let's ask her.",
        },
        {
          speaker: "Lucas",
          pt: "Boa ideia.",
          en: "Good idea.",
        },
      ],
      note: "Register: Na minha opinião... is neutral and a little more careful; Acho que... is the everyday way to give an opinion. Concordo, exatamente! is strong agreement; Não tenho certeza, talvez... softens your answer when you are not sure.",
    },
    {
      type: "vocab",
      pt: "Na minha opinião...",
      en: "In my opinion...",
      example: "Na minha opinião, o filme é ótimo.",
      exampleEn: "In my opinion, the movie is great.",
    },
    {
      type: "vocab",
      pt: "Acho que...",
      en: "I think that...",
      example: "Acho que ele chega às oito.",
      exampleEn: "I think he arrives at eight.",
    },
    {
      type: "vocab",
      pt: "Concordo, exatamente!",
      en: "I agree, exactly!",
      example: "Concordo, exatamente! O plano é bom.",
      exampleEn: "I agree, exactly! The plan is good.",
    },
    {
      type: "vocab",
      pt: "Não tenho certeza, talvez...",
      en: "I'm not sure, maybe...",
      example: "Não tenho certeza, talvez ele venha depois.",
      exampleEn: "I'm not sure, maybe he'll come later.",
    },
    {
      type: "match",
      title: "Match each expression to its meaning.",
      hint: "Pick a Portuguese expression, then its English match.",
      pairs: [
        { pt: "Na minha opinião...", en: "In my opinion..." },
        { pt: "Acho que...", en: "I think that..." },
        { pt: "Concordo, exatamente!", en: "I agree, exactly!" },
        { pt: "Não tenho certeza, talvez...", en: "I'm not sure, maybe..." },
        { pt: "Pois é.", en: "Yeah, that's right." },
        { pt: "Que absurdo!", en: "How outrageous!" },
      ],
    },
    {
      type: "fill",
      title: "Complete a opinião.",
      hint: "Use the phrase that introduces an opinion.",
      sentence: "___ , eu prefiro ficar em casa.",
      options: ["Na minha opinião", "Pode deixar", "Sério?"],
      answer: "Na minha opinião",
    },
    {
      type: "choice",
      title: "Which phrase shows uncertainty?",
      hint: "Look for the phrase with “maybe”.",
      options: [
        "Não tenho certeza, talvez...",
        "Concordo, exatamente!",
        "Que legal!",
      ],
      answer: "Não tenho certeza, talvez...",
    },
    {
      type: "listen",
      title: "Listen and choose what you hear.",
      hint: "Press play as many times as you need.",
      audio: "Na minha opinião, o filme é muito bom.",
      options: [
        "Na minha opinião, o filme é muito bom.",
        "Acho que o filme é um pouco lento.",
        "Concordo, exatamente! O filme é ótimo.",
        "Não tenho certeza, talvez o filme seja longo.",
      ],
      answer: "Na minha opinião, o filme é muito bom.",
    },
    {
      type: "type",
      title: "Translate into Portuguese: “I agree, exactly!”",
      hint: "Start with Concordo and use exatamente.",
      source: "I agree, exactly!",
      placeholder: "Concordo, ...",
      answer: "Concordo, exatamente!",
      accept: ["Concordo, exatamente!", "Concordo, exatamente", "Concordo exatamente!"],
    },
  ],
};
