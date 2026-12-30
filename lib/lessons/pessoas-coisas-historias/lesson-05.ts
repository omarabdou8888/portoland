import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  "id": "pessoas-coisas-historias-4-5",
  "steps": [
    {
      "type": "match",
      "title": "Review: match each phrase to its meaning.",
      "hint": "Pick a Portuguese item, then its English match.",
      "pairs": [
        {
          "pt": "me empresta",
          "en": "lend me"
        },
        {
          "pt": "te mando",
          "en": "I'll send you"
        },
        {
          "pt": "que eu comprei",
          "en": "that I bought"
        },
        {
          "pt": "onde eu moro",
          "en": "where I live"
        },
        {
          "pt": "o que aconteceu",
          "en": "what happened"
        },
        {
          "pt": "chegou correndo",
          "en": "arrived running"
        },
        {
          "pt": "ficou esperando",
          "en": "kept waiting"
        },
        {
          "pt": "deixou tudo pronto",
          "en": "left everything ready"
        }
      ]
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Me ___ o sal, por favor.",
      "options": [
        "passa",
        "passo",
        "passar"
      ],
      "answer": "passa"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "___ avisa quando chegar.",
      "options": [
        "Nos",
        "Me",
        "Te"
      ],
      "answer": "Nos"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "O livro ___ eu comprei é bom.",
      "options": [
        "que",
        "quem",
        "onde"
      ],
      "answer": "que"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "A moça ___ mora aqui é médica.",
      "options": [
        "que",
        "quem",
        "onde"
      ],
      "answer": "que"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "A cidade ___ eu moro é pequena.",
      "options": [
        "onde",
        "quem",
        "que"
      ],
      "answer": "onde"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Não entendi o que ela ___.",
      "options": [
        "disse",
        "diz",
        "dizia"
      ],
      "answer": "disse"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "A gente ficou ___ por uma hora.",
      "options": [
        "esperando",
        "esperado",
        "esperar"
      ],
      "answer": "esperando"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "Está ___ no cardápio.",
      "options": [
        "escrito",
        "escrevendo",
        "escrever"
      ],
      "answer": "escrito"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "hint": "tudo is invariable here; pronto is the fixed chunk.",
      "sentence": "Ela deixou tudo ___.",
      "options": [
        "pronto",
        "pronta",
        "prontos"
      ],
      "answer": "pronto"
    },
    {
      "type": "fill",
      "title": "Complete the sentence.",
      "sentence": "A pessoa com ___ eu falei é a gerente.",
      "options": [
        "quem",
        "que",
        "onde"
      ],
      "answer": "quem"
    },
    {
      "type": "choice",
      "title": "What does “Te mando a foto” mean?",
      "options": [
        "I'll send you the photo.",
        "You send me the photo.",
        "I'll take your photo."
      ],
      "answer": "I'll send you the photo."
    },
    {
      "type": "choice",
      "title": "What does “A moça que mora aqui é médica” mean?",
      "options": [
        "The woman who lives here is a doctor.",
        "The woman lives with the doctor.",
        "The doctor lives here."
      ],
      "answer": "The woman who lives here is a doctor."
    },
    {
      "type": "choice",
      "title": "Which word connects a place?",
      "options": [
        "onde",
        "quem",
        "o que"
      ],
      "answer": "onde"
    },
    {
      "type": "choice",
      "title": "What does “Ele chegou correndo” mean?",
      "options": [
        "He arrived running.",
        "He ran away.",
        "He arrived late."
      ],
      "answer": "He arrived running."
    },
    {
      "type": "choice",
      "title": "Which sentence is correct in careful Portuguese?",
      "options": [
        "O filme que eu vi era ótimo.",
        "O filme que eu vi ele era ótimo.",
        "O filme quem eu vi era ótimo."
      ],
      "answer": "O filme que eu vi era ótimo."
    },
    {
      "type": "listen",
      "title": "Listen and choose what you hear.",
      "hint": "Press play as many times as you need.",
      "audio": "A cidade onde eu moro é pequena.",
      "options": [
        "A cidade onde eu moro é pequena.",
        "A cidade onde eu moro é bonita.",
        "A cidade onde eu trabalho é pequena.",
        "A cidade que eu moro é pequena."
      ],
      "answer": "A cidade onde eu moro é pequena."
    },
    {
      "type": "wordbank",
      "title": "Build the sentence: “The movie we saw was great.”",
      "hint": "Use que + a gente viu.",
      "source": "The movie we saw was great.",
      "tokens": [
        "quem",
        "a",
        "vimos",
        "viu",
        "que",
        "ótimo.",
        "era",
        "O",
        "filme",
        "gente"
      ],
      "answer": "O filme que a gente viu era ótimo."
    },
    {
      "type": "type",
      "title": "Translate into Portuguese: “I didn't understand what happened.”",
      "hint": "Use o que aconteceu.",
      "source": "I didn't understand what happened.",
      "placeholder": "Não entendi o que ...",
      "accept": [
        "nao entendi o que aconteceu"
      ],
      "answer": "Não entendi o que aconteceu."
    }
  ]
};
