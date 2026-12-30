import type { Level, LevelId, LessonMeta, Unit } from "@/lib/types";
import { unit as primeiroContato } from "@/lib/lessons/primeiro-contato/unit";
import { unit as pessoasRotina } from "@/lib/lessons/pessoas-rotina/unit";
import { unit as necessidadesPerguntas } from "@/lib/lessons/necessidades-perguntas/unit";
import { unit as ondeQuando } from "@/lib/lessons/onde-quando/unit";
import { unit as diaADiaPlanos } from "@/lib/lessons/dia-a-dia-planos/unit";
import { unit as historiasPlanos } from "@/lib/lessons/historias-planos/unit";
import { unit as naRuaCompras } from "@/lib/lessons/na-rua-compras/unit";
import { unit as necessidadesOpinioes } from "@/lib/lessons/necessidades-opinioes/unit";
import { unit as planosDesejosConselhos } from "@/lib/lessons/planos-desejos-conselhos/unit";
import { unit as hipotesesCondicoes } from "@/lib/lessons/hipoteses-condicoes/unit";
import { unit as falandoComoBrasileiro } from "@/lib/lessons/falando-como-brasileiro/unit";
import { unit as pessoasCoisasHistorias } from "@/lib/lessons/pessoas-coisas-historias/unit";
import { unit as opiniaoRelatoConexao } from "@/lib/lessons/opiniao-relato-conexao/unit";
import { unit as nuancesSubjuntivo } from "@/lib/lessons/nuances-subjuntivo/unit";
import { unit as hipotesesArgumentos } from "@/lib/lessons/hipoteses-argumentos/unit";
import { unit as narrarRelatarRetomar } from "@/lib/lessons/narrar-relatar-retomar/unit";
import { unit as soarNatural } from "@/lib/lessons/soar-natural/unit";
import { unit as a1VocabPessoasCorpo } from "@/lib/lessons/a1-v1-pessoas-corpo/unit";
import { unit as a1VocabBichosComidaCasa } from "@/lib/lessons/a1-v2-bichos-comida-casa/unit";
import { unit as a1VocabRotinaCidadeLugares } from "@/lib/lessons/a1-v3-rotina-cidade-lugares/unit";
import { unit as a1VocabPalavrasQueLigam } from "@/lib/lessons/a1-v4-palavras-que-ligam/unit";
import { unit as a1ConversaNatural } from "@/lib/lessons/a1-conversa-natural/unit";
import { unit as a2VocabTrabalhoEstudo } from "@/lib/lessons/a2-v1-trabalho-estudo-profissoes/unit";
import { unit as a2VocabCasaCidadeServicos } from "@/lib/lessons/a2-v2-casa-cidade-servicos/unit";
import { unit as a2VocabComprasComidaQuantidades } from "@/lib/lessons/a2-v3-compras-comida-quantidades/unit";
import { unit as a2VocabSaudeViagemRelacoes } from "@/lib/lessons/a2-v4-saude-viagem-relacoes/unit";
import { unit as a2ConversaNatural } from "@/lib/lessons/a2-conversa-natural/unit";
import { unit as b1VocabTrabalhoDinheiroSociedade } from "@/lib/lessons/b1-v1-trabalho-dinheiro-sociedade/unit";
import { unit as b1VocabEducacaoCulturaMidiaEsporte } from "@/lib/lessons/b1-v2-educacao-cultura-midia-esporte/unit";
import { unit as b1VocabSaudeCienciaTecnologiaMateriais } from "@/lib/lessons/b1-v3-saude-ciencia-tecnologia-materiais/unit";
import { unit as b1VocabCidadeViagemMeioAmbiente } from "@/lib/lessons/b1-v4-cidade-viagem-meio-ambiente/unit";
import { unit as b1VocabRelacoesEmocoesCarater } from "@/lib/lessons/b1-v5-relacoes-emocoes-carater/unit";
import { unit as b1VocabVerbosAcaoMudancaAvaliacao } from "@/lib/lessons/b1-v6-verbos-acao-mudanca-avaliacao/unit";
import { unit as b1VocabAdjetivosAdverbiosNuance } from "@/lib/lessons/b1-v7-adjetivos-adverbios-nuance/unit";
import { unit as b1VocabConectoresOpiniaoDiscurso } from "@/lib/lessons/b1-v8-conectores-opiniao-discurso/unit";
import { unit as b1ConversaNatural } from "@/lib/lessons/b1-conversa-natural/unit";

export const a1Units: Unit[] = [
  primeiroContato,
  pessoasRotina,
  necessidadesPerguntas,
  ondeQuando,
  a1VocabPessoasCorpo,
  a1VocabBichosComidaCasa,
  a1VocabRotinaCidadeLugares,
  a1VocabPalavrasQueLigam,
  a1ConversaNatural,
];

export const a2Units: Unit[] = [
  diaADiaPlanos,
  historiasPlanos,
  naRuaCompras,
  necessidadesOpinioes,
  a2VocabTrabalhoEstudo,
  a2VocabCasaCidadeServicos,
  a2VocabComprasComidaQuantidades,
  a2VocabSaudeViagemRelacoes,
  a2ConversaNatural,
];

export const b1Units: Unit[] = [
  planosDesejosConselhos,
  hipotesesCondicoes,
  falandoComoBrasileiro,
  pessoasCoisasHistorias,
  opiniaoRelatoConexao,
  b1VocabTrabalhoDinheiroSociedade,
  b1VocabEducacaoCulturaMidiaEsporte,
  b1VocabSaudeCienciaTecnologiaMateriais,
  b1VocabCidadeViagemMeioAmbiente,
  b1VocabRelacoesEmocoesCarater,
  b1VocabVerbosAcaoMudancaAvaliacao,
  b1VocabAdjetivosAdverbiosNuance,
  b1VocabConectoresOpiniaoDiscurso,
  b1ConversaNatural,
];

export const b2Units: Unit[] = [nuancesSubjuntivo, hipotesesArgumentos, narrarRelatarRetomar, soarNatural];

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
    status: "available",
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
    status: "available",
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
    status: "available",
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
  if (unit.status === "available") {
    return unit.lessons.filter((l) => l.kind !== "review" && l.kind !== "checkpoint").length;
  }
  return unit.plannedCoreLessons ?? 0;
}

export function totalLessonCount(unit: Unit): number {
  if (unit.status === "available") return unit.lessons.length;
  return (unit.plannedCoreLessons ?? 0) + (unit.plannedReview === false ? 0 : 1);
}

export function unitTrack(unit: Unit): "grammar" | "vocab" | "conversation" {
  return unit.track ?? "grammar";
}

export function unitsByTrack(level: Level): { track: "grammar" | "vocab" | "conversation"; units: Unit[] }[] {
  const tracks: ("grammar" | "vocab" | "conversation")[] = ["grammar", "vocab", "conversation"];
  return tracks
    .map((track) => ({ track, units: level.units.filter((unit) => unitTrack(unit) === track) }))
    .filter((group) => group.units.length > 0);
}

export function levelLessonCount(level: Level): number {
  return level.units.reduce((total, unit) => total + totalLessonCount(unit), 0);
}

export function playableLessons(): LessonMeta[] {
  return getLessonMetas().filter((lesson) => lesson.status === "available");
}
