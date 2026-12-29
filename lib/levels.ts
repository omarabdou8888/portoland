import type { Level, LevelId, LessonMeta, Unit } from "@/lib/types";
import { unit as primeiroContato } from "@/lib/lessons/primeiro-contato/unit";

function plannedUnit(
  id: string,
  number: number,
  title: string,
  description: string,
  plannedCoreLessons: number,
  plannedReview = true,
): Unit {
  return {
    id,
    number,
    title,
    description,
    status: "planned",
    lessons: [],
    plannedCoreLessons,
    plannedReview,
  };
}

export const a1Units: Unit[] = [
  primeiroContato,
  plannedUnit(
    "unit-02-pessoas-rotina",
    2,
    "Pessoas e rotina",
    "Describe people, talk about what you own, and point things out.",
    4,
  ),
  plannedUnit(
    "unit-03-necessidades-perguntas",
    3,
    "Necessidades e perguntas",
    "Talk about routines, everyday needs, and ask simple questions.",
    4,
  ),
  plannedUnit(
    "unit-04-onde-quando",
    4,
    "Onde e quando",
    "Say where things are, use common contractions, and talk about time.",
    3,
  ),
];

export const a2Units: Unit[] = [
  plannedUnit(
    "unit-05-dia-a-dia-planos",
    1,
    "Dia a dia e planos",
    "Describe what is happening now, make plans, and ask for help.",
    5,
  ),
  plannedUnit(
    "unit-06-historias-planos",
    2,
    "Histórias e planos",
    "Tell past stories, compare habits, and talk about the future.",
    5,
  ),
  plannedUnit(
    "unit-07-na-rua-compras",
    3,
    "Na rua e nas compras",
    "Order, shop, compare, and make polite requests.",
    4,
  ),
  plannedUnit(
    "unit-08-necessidades-opinioes",
    4,
    "Necessidades e opiniões",
    "Talk about obligations, quantities, and what you think.",
    4,
  ),
];

export const b1Units: Unit[] = [
  plannedUnit(
    "unit-09-planos-desejos-conselhos",
    1,
    "Planos, desejos e conselhos",
    "Talk about plans, wishes, and advice with more nuance.",
    4,
  ),
  plannedUnit(
    "unit-10-hipoteses-condicoes",
    2,
    "Hipóteses e condições",
    "Explore possibilities and build real and hypothetical conditions.",
    4,
  ),
  plannedUnit(
    "unit-11-falando-como-brasileiro",
    3,
    "Falando como brasileiro",
    "Use high-frequency constructions with ficar, dar, ter, and estar com.",
    4,
  ),
  plannedUnit(
    "unit-12-pessoas-coisas-historias",
    4,
    "Pessoas, coisas e histórias",
    "Connect ideas and people with object pronouns and relative clauses.",
    4,
  ),
  plannedUnit(
    "unit-13-opiniao-relato-conexao",
    5,
    "Opinião, relato e conexão",
    "Report what people said, connect ideas, and show your stance.",
    4,
  ),
];

export const b2Units: Unit[] = [
  plannedUnit(
    "unit-14-nuances-subjuntivo",
    1,
    "Nuances do subjuntivo",
    "Use advanced subjunctive forms to express attitude, doubt, and emotion.",
    5,
  ),
  plannedUnit(
    "unit-15-hipoteses-argumentos",
    2,
    "Hipóteses e argumentos",
    "Build counterfactuals and organize a clear argument.",
    4,
  ),
  plannedUnit(
    "unit-16-narrar-relatar-retomar",
    3,
    "Narrar, relatar e retomar",
    "Report speech, use impersonal constructions, and keep references clear.",
    4,
  ),
  plannedUnit(
    "unit-17-soar-natural",
    4,
    "Soar natural",
    "Shift register, add emphasis, and use idiomatic conversational grammar.",
    4,
  ),
];

export const levels: Level[] = [
  {
    id: "a1",
    code: "A1",
    title: "Primeiras conversas",
    tagline: "Start speaking from day one",
    description:
      "Build the essentials for a first conversation: greetings, introductions, routines, simple needs, and everyday questions.",
    outcome:
      "Introduce yourself, describe people and places, ask and answer basic questions, and talk about your routine.",
    status: "available",
    units: a1Units,
  },
  {
    id: "a2",
    code: "A2",
    title: "No dia a dia",
    tagline: "Handle everyday life",
    description:
      "Move through daily routines, plans, past experiences, shopping, food, travel, and social interactions.",
    outcome:
      "Tell stories, make plans, order and shop, compare things, and explain preferences and obligations.",
    status: "planned",
    units: a2Units,
  },
  {
    id: "b1",
    code: "B1",
    title: "Voz própria",
    tagline: "Become an independent speaker",
    description:
      "Tell detailed stories, give advice, explore hypotheses, and express opinions with natural Brazilian constructions.",
    outcome:
      "Narrate with detail, discuss possibilities, give advice, and follow most everyday conversations.",
    status: "planned",
    units: b1Units,
  },
  {
    id: "b2",
    code: "B2",
    title: "Português natural",
    tagline: "Speak flexibly and naturally",
    description:
      "Refine nuance, argument, reported speech, register, and idiomatic grammar so you can say what you really mean.",
    outcome:
      "Discuss abstract topics, qualify opinions, negotiate meaning, and adapt your Portuguese to the situation.",
    status: "planned",
    units: b2Units,
  },
];

export function getLevel(id: string): Level | undefined {
  return levels.find((level) => level.id === id);
}

export function isLevelId(id: string): id is LevelId {
  return levels.some((level) => level.id === id);
}

export function getUnit(levelId: string, unitId: string): Unit | undefined {
  return getLevel(levelId)?.units.find((unit) => unit.id === unitId);
}

export function findUnit(unitId: string): { level: Level; unit: Unit } | undefined {
  for (const level of levels) {
    const unit = level.units.find((item) => item.id === unitId);
    if (unit) return { level, unit };
  }
  return undefined;
}

export function getLessonMetas(): LessonMeta[] {
  return levels.flatMap((level) => level.units.flatMap((unit) => unit.lessons));
}

export function findLessonMeta(lessonId: string): { level: Level; unit: Unit; lesson: LessonMeta } | undefined {
  for (const level of levels) {
    for (const unit of level.units) {
      const lesson = unit.lessons.find((item) => item.id === lessonId);
      if (lesson) return { level, unit, lesson };
    }
  }
  return undefined;
}

export function coreLessonCount(unit: Unit): number {
  if (unit.status === "available") return unit.lessons.filter((l) => l.kind !== "review").length;
  return unit.plannedCoreLessons ?? 0;
}

export function totalLessonCount(unit: Unit): number {
  if (unit.status === "available") return unit.lessons.length;
  return (unit.plannedCoreLessons ?? 0) + (unit.plannedReview === false ? 0 : 1);
}

export function levelLessonCount(level: Level): number {
  return level.units.reduce((total, unit) => total + totalLessonCount(unit), 0);
}

export function playableLessons(): LessonMeta[] {
  return getLessonMetas().filter((lesson) => lesson.status === "available");
}
