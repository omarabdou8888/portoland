/**
 * Build the cleaned 5,000-row vocabulary deck from the source CSV.
 *
 * Outputs:
 *   data/vocabulary/deck.json         — one structured record per CSV row
 *   data/vocabulary/cleanup-log.json  — every display/meaning change for review
 *
 * The script is deterministic. Run with `node scripts/build-deck.mjs`.
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const sourcePath = path.join(root, "5000_most_common_Portuguese_words.csv");
const outDir = path.join(root, "data", "vocabulary");
const deckPath = path.join(outDir, "deck.json");
const logPath = path.join(outDir, "cleanup-log.json");

// --- CSV parsing (handles quoted fields and UTF-8 BOM) ----------------------
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  const input = text.replace(/^\uFEFF/, "");
  for (let i = 0; i < input.length; i += 1) {
    const ch = input[i];
    if (quoted) {
      if (ch === '"') {
        if (input[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          quoted = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      quoted = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && input[i + 1] === "\n") i += 1;
      row.push(field);
      field = "";
      if (row.some((value) => value.trim() !== "")) rows.push(row);
      row = [];
    } else {
      field += ch;
    }
  }
  row.push(field);
  if (row.some((value) => value.trim() !== "")) rows.push(row);
  const [header, ...data] = rows;
  return data.map((values) =>
    Object.fromEntries(header.map((key, index) => [key.trim(), (values[index] ?? "").trim()])),
  );
}

// --- European Portuguese → Brazilian Portuguese token normalization --------
const PT_TOKEN_FIXES = {
  // Typos and missing accents
  bol: "boi",
  tuburão: "tubarão",
  mamifero: "mamífero",
  ihe: "lhe",
  própio: "próprio",
  lingua: "língua",
  pesoço: "pescoço",
  idela: "ideia",
  alí: "ali",
  qeuijo: "queijo",
  contário: "contrário",
  oiho: "olho",
  tîtulo: "título",
  nivel: "nível",
  ofrecer: "oferecer",
  establecer: "estabelecer",
  rodovíario: "rodoviário",
  modea: "moeda",
  mamâe: "mamãe",
  alançar: "alcançar",
  desparacer: "desaparecer",
  alumíniuo: "alumínio",
  graniuto: "granito",
  permanencer: "permanecer",
  desjo: "desejo",
  edificio: "edifício",
  teoría: "teoria",
  contracto: "contrato",
  availar: "avaliar",
  ocaisão: "ocasião",
  intervaío: "intervalo",
  infiância: "infância",
  representaçâo: "representação",
  exisente: "existente",
  establecimento: "estabelecimento",
  nomedamante: "nomeadamente",
  adminstrador: "administrador",
  moçã: "moça",
  desmpenhar: "desempenhar",
  estétic: "estética",
  fecilidade: "felicidade",
  curioisdade: "curiosidade",
  consicente: "consciente",
  cruziero: "cruzeiro",
  voluntáiro: "voluntário",
  planaito: "planalto",
  mutliplicar: "multiplicar",
  prestensão: "pretensão",
  ruina: "ruína",
  verdaderamente: "verdadeiramente",
  balano: "baiano",
  dispotivo: "dispositivo",
  incrivel: "incrível",
  privelgiado: "privilegiado",
  privelégio: "privilégio",
  pertenecente: "pertencente",
  substiuto: "substituto",
  institutir: "instituir",
  ballarina: "bailarina",
  reinvidcação: "reivindicação",
  pinoeiro: "pioneiro",
  assemlhar: "assemelhar",
  rebeilão: "rebelião",
  desbruçar: "debruçar",
  despessão: "depressão",
  simulâneo: "simultâneo",
  aprecicação: "apreciação",
  apostenadoria: "aposentadoria",
  antceder: "anteceder",
  supreendente: "surpreendente",
  amrago: "amargo",
  especifiar: "especificar",
  superiordade: "superioridade",
  corente: "coerente",
  proteina: "proteína",
  coseão: "coesão",
  teicado: "teclado",
  tortuar: "torturar",
  apostentado: "aposentado",
  sanguineo: "sanguíneo",
  grossiero: "grosseiro",
  heróico: "heroico",
  qualficiado: "qualificado",
  complicidade: "cumplicidade",
  concretiazação: "concretização",
  portem: "porém",
  figado: "fígado",
  económico: "econômico",
  practicar: "praticar",
  availação: "avaliação",
  practicamente: "praticamente",
  nocturno: "noturno",
  abstracto: "abstrato",
  accionista: "acionista",
  inspector: "inspetor",
  acta: "ata",

  // European Portuguese spelling → Brazilian Portuguese
  insecto: "inseto",
  facto: "fato",
  acção: "ação",
  projecto: "projeto",
  projectar: "projetar",
  direcção: "direção",
  actividade: "atividade",
  director: "diretor",
  directoria: "diretoria",
  directo: "direto",
  directamente: "diretamente",
  indirecto: "indireto",
  objecto: "objeto",
  objectivo: "objetivo",
  contacto: "contato",
  contactar: "contatar",
  actual: "atual",
  actualmente: "atualmente",
  actualidade: "atualidade",
  actualizar: "atualizar",
  activo: "ativo",
  actor: "ator",
  actriz: "atriz",
  actuar: "atuar",
  actuação: "atuação",
  acção: "ação",
  secção: "seção",
  selecção: "seleção",
  seleccionar: "selecionar",
  colecção: "coleção",
  colectivo: "coletivo",
  colecta: "coleta",
  protecção: "proteção",
  protector: "protetor",
  correcto: "correto",
  correcção: "correção",
  corrector: "corretor",
  efectivo: "efetivo",
  efectivamente: "efetivamente",
  efectuar: "efetuar",
  afectar: "afetar",
  afecto: "afeto",
  arquitectura: "arquitetura",
  arquitecto: "arquiteto",
  trajectória: "trajetória",
  trajecto: "trajeto",
  espectáculo: "espetáculo",
  espectador: "espectador",
  perspectiva: "perspectiva",
  respectivo: "respectivo",
  respectivamente: "respectivamente",
  exactamente: "exatamente",
  exacto: "exato",
  expectativa: "expectativa",
  sector: "setor",
  reflexão: "reflexão",
  reflectir: "refletir",
  reacção: "reação",
  eléctrico: "elétrico",
  electricidade: "eletricidade",
  electrónico: "eletrônico",
  factor: "fator",
  adoptar: "adotar",
  adopção: "adoção",
  actuar: "atuar",
  óptimo: "ótimo",
  óptico: "ótico",
  baptizar: "batizar",
  adjectivo: "adjetivo",
  transacção: "transação",
  projecção: "projeção",
  atracção: "atração",
  inspecção: "inspeção",
  injecção: "injeção",
  interacção: "interação",
  extracção: "extração",
  redacção: "redação",
  estructural: "estrutural",
  estétic: "estética",
  pêlo: "pelo",
  pólo: "polo",
  carácter: "caráter",
  cómodo: "cômodo",
  cómico: "cômico",
  cómoda: "cômoda",
  órfão: "órfão",
  fenómeno: "fenômeno",
  género: "gênero",
  génio: "gênio",
  gémeo: "gêmeo",
  ingénuo: "ingênuo",
  milénio: "milênio",
  convénio: "convênio",
  prémio: "prêmio",
  académico: "acadêmico",
  polémico: "polêmico",
  polémica: "polêmica",
  anónimo: "anônimo",
  património: "patrimônio",
  cerimónia: "cerimônia",
  crónica: "crônica",
  colónia: "colônia",
  demónio: "demônio",
  autónomo: "autônomo",
  telefónico: "telefônico",
  didáctico: "didático",
  oxigénio: "oxigênio",
  atómico: "atômico",
  húmido: "úmido",
  humidade: "umidade",
  ténis: "tênis",
  quilómetro: "quilômetro",
  jóia: "joia",
  bebé: "bebê",
  burgês: "burguês",
  atractivo: "atrativo",
  atractiva: "atrativa",
  // Already-valid Brazilian forms kept explicitly for clarity:
  // perspectiva, expectativa, aspecto, respectivo, intelectual, espectador.
};

// Rank-specific structural overrides that cannot be handled by token fixes.
const RANK_OVERRIDES = {
  1: {
    pt: "o, a",
    en: "the (masculine / feminine definite article)",
    pos: ["article"],
    gender: "m/f",
    note: "Definite articles o (masculine) and a (feminine).",
  },
  66: {
    pt: "haver",
    en: "there is / there are (impersonal: há); to have",
    pos: ["verb"],
    note: 'Source displayed "haver \\"há\\""; the impersonal form há means "there is/are".',
  },
  112: { en: "good", pos: ["adjective"] },
  123: { en: "only, just" },
  167: { en: "son, child" },
  220: { pt: "a garganta", en: "throat", pos: ["noun"], gender: "f" },
  233: { pt: "a bexiga", en: "bladder", pos: ["noun"], gender: "f" },
  236: { pt: "o queixo", en: "chin", pos: ["noun"], gender: "m" },
  276: { en: "real, royal (Brazilian currency)" },
  305: { en: "general", pos: ["adjective"] },
  313: { en: "long", pos: ["adjective"] },
  400: { en: "sweet; sweets (candy)", pos: ["adjective", "noun"] },
  454: {
    pt: "suco",
    en: "juice",
    pos: ["noun"],
    gender: "m",
    note: "Kept Brazilian form suco; removed European variant sumo.",
  },
  536: { en: "open", pos: ["adjective"] },
  542: { en: "common", pos: ["adjective"] },
  543: {
    en: "investment (masculine); capital city (feminine)",
    pos: ["noun"],
    gender: "m/f",
  },
  641: { en: "program" },
  705: { en: "support", pos: ["noun"], gender: "m" },
  725: { en: "dead", pos: ["adjective"] },
  766: { pt: "acima", en: "above", pos: ["adverb"] },
  743: {
    pt: "polícia",
    en: "police force; police officer",
    pos: ["noun"],
    gender: "m/f",
  },
  847: {
    pt: "viajante",
    en: "traveler",
    pos: ["noun"],
    gender: "m/f",
    note: "Malformed source marker 'viajante m/f)' normalized.",
  },
  850: { en: "highway, road (adjective)", pos: ["adjective"] },
  874: { en: "now, presently; well then" },
  937: {
    pt: "em torno de",
    en: "around",
    pos: ["preposition"],
    gender: null,
    note: 'Taught as the phrase "em torno de" (around); source listed the noun torno with a (prep) tag.',
  },
  // --- A2 band cleanup (ranks 501–1000) ------------------------------------
  503: { en: "coast" },
  504: { pos: ["conjunction", "adverb"] },
  505: { pos: ["verb"] },
  508: { pos: ["adjective"] },
  509: { en: "top; upper part (em cima = above)", pos: ["noun", "adverb"], gender: "f" },
  513: { pos: ["numeral"] },
  516: { pos: ["verb"] },
  518: { en: "to walk, go, ride", pos: ["verb"] },
  527: { pos: ["noun"], gender: "m/f" },
  528: { en: "course; university subject (major)" },
  529: { pt: "o princípio", en: "start, beginning; principle", pos: ["noun"], gender: "m" },
  534: { pos: ["verb"] },
  544: { pos: ["adverb"] },
  545: {
    pt: "no entanto",
    en: "however",
    pos: ["conjunction", "adverb"],
    gender: null,
    note: 'Source listed "entanto", which is not used alone; taught as the connector "no entanto".',
  },
  546: { pos: ["adjective"] },
  547: { pos: ["verb"] },
  554: { pos: ["numeral", "adjective"] },
  555: { pos: ["verb"] },
  556: { pos: ["noun"], gender: "f" },
  557: { pos: ["verb"] },
  558: { pos: ["verb"] },
  562: { pt: "a resposta", en: "response, answer", pos: ["noun"], gender: "f" },
  563: { pos: ["adjective"] },
  564: { pos: ["adjective"] },
  566: { pos: ["adjective", "noun"], gender: "m" },
  569: { pos: ["verb"] },
  571: { pos: ["numeral", "noun"], gender: "m" },
  574: { pos: ["noun", "adjective"], gender: "m" },
  580: { pos: ["adjective"] },
  582: { pos: ["verb"] },
  583: { pos: ["noun", "adjective"], gender: "m" },
  584: { pos: ["noun"], gender: "f" },
  585: { pos: ["numeral"] },
  586: { pos: ["adverb"] },
  587: { pos: ["verb"] },
  589: { pos: ["noun"], gender: "m" },
  590: { pt: "o espírito", en: "spirit", pos: ["noun"], gender: "m" },
  596: { pos: ["noun", "adjective"], gender: "m" },
  597: { pos: ["pronoun"] },
  598: { pos: ["numeral"] },
  600: { pos: ["verb"] },
  602: { en: "you (informal, regional)", pos: ["pronoun"], note: "Informal second-person pronoun; in Brazil it is regional and often used with third-person verb forms." },
  603: { pos: ["preposition"] },
  604: { pos: ["verb"] },
  605: { pos: ["verb"] },
  607: { pos: ["adjective"] },
  608: { pos: ["preposition"] },
  610: { pos: ["verb"] },
  613: { pos: ["verb"] },
  614: { pos: ["noun"], gender: "m" },
  626: { pt: "as calças", en: "trousers, pants", pos: ["noun"], gender: "f" },
  631: {
    pt: "a camisola",
    en: "nightgown (BR); sweater (PT)",
    pos: ["noun"],
    gender: "f",
    note: "Regional difference: in Brazil camisola is a nightgown; in Portugal it can mean a sweater.",
  },
  640: { pos: ["verb"] },
  642: { pos: ["verb"] },
  643: { pos: ["verb"] },
  645: { pos: ["adjective"] },
  646: {
    pt: "cerca de",
    en: "about, approximately",
    pos: ["preposition"],
    gender: null,
    note: 'Taught as the quantity phrase "cerca de" (about, approximately); cerca alone means "fence".',
  },
  648: { pos: ["pronoun"] },
  650: { pos: ["adjective"] },
  654: { pt: "a televisão", en: "television", pos: ["noun"], gender: "f" },
  655: { pos: ["verb"] },
  656: { pos: ["verb"] },
  657: { pos: ["verb"] },
  659: { en: "letter", pos: ["noun"], gender: "f" },
  660: { pos: ["adverb"] },
  661: { pos: ["pronoun"] },
  663: { pos: ["verb"] },
  664: { pos: ["verb"] },
  665: { pos: ["numeral"] },
  669: { en: "bedroom; fourth", pos: ["noun", "numeral"], gender: "m" },
  670: { pos: ["adverb"] },
  672: { pos: ["verb"] },
  675: { pos: ["pronoun"] },
  680: { pos: ["verb"] },
  706: { pos: ["adjective", "noun"], gender: "m" },
  712: { pos: ["verb"] },
  717: { pos: ["verb"] },
  720: { en: "to live, reside", pos: ["verb"] },
  726: { pos: ["verb"] },
  727: {
    en: "in front of (diante de)",
    pos: ["adverb", "preposition"],
    note: 'Source also listed "from then on", which belongs to "daí em diante".',
  },
  732: { pos: ["verb"] },
  733: { en: "to play (a game); to throw", pos: ["verb"] },
  735: { pos: ["verb"] },
  736: { pos: ["verb"] },
  738: { pos: ["verb"] },
  739: { pos: ["verb"] },
  745: { pos: ["verb"] },
  747: { pos: ["verb"] },
  750: { pos: ["verb"] },
  755: { pos: ["verb"] },
  758: {
    pt: "o metro",
    en: "meter",
    pos: ["noun"],
    gender: "m",
    note: "Subway is o metrô (different stressed vowel).",
  },
  762: { en: "central; station, office", pos: ["adjective", "noun"] },
  770: { pos: ["adjective", "noun"], gender: "m/f" },
  779: { en: "influence" },
  780: { pos: ["verb"] },
  781: {
    en: "character (in a story, film, etc.)",
    pos: ["noun"],
    gender: "m/f",
  },
  799: { pos: ["verb"] },
  802: { pos: ["verb"] },
  856: { en: "train" },
  857: { en: "truck" },
  858: { en: "rocket" },
  860: { en: "bus" },
  865: { en: "tram, streetcar (BR)" },
  871: { pos: ["verb"] },
  872: { pos: ["verb"] },
  875: { pos: ["verb"] },
  888: {
    en: "voucher (BR); valley",
    pos: ["noun"],
    gender: "m",
    note: "In Brazil a vale is a voucher or allowance; receipt is recibo.",
  },
  889: { pos: ["verb"] },
  899: { pos: ["verb"] },
  913: { pos: ["adjective", "noun"], gender: "m" },
  928: { pos: ["adjective", "noun"], gender: "m" },
  929: { pos: ["adjective", "noun"] },
  935: { en: "data point; given", pos: ["noun", "adjective"], gender: "m" },
  938: { pos: ["adjective", "noun"], gender: "m" },
  941: { pos: ["verb"] },
  943: { pos: ["adverb"] },
  947: { pos: ["numeral"] },
  953: { en: "sick, ill" },
  959: { pos: ["verb"] },
  974: { en: "wind" },
  986: { en: "family (adjective); family member", pos: ["adjective", "noun"], gender: "m/f" },
  992: { en: "son" },
  993: { en: "father" },
  995: { en: "grandson" },
  1002: {
    pt: "o cunhado / a cunhada",
    en: "brother-in-law / sister-in-law",
    pos: ["noun"],
    gender: "m/f",
    article: null,
  },
  1011: {
    pt: "o primo / a prima",
    en: "cousin (male / female)",
    pos: ["noun"],
    gender: "m/f",
    article: null,
  },
  1131: {
    pt: "corte",
    en: "cut (masculine); court (feminine)",
    pos: ["noun"],
    gender: "m/f",
  },
  1205: { en: "profession", pos: ["noun"], gender: "f" },
  1362: { en: "to dawn; dawn" },
  1365: { en: "to get dark; nightfall" },
  1588: { en: "permanent", pos: ["adjective"] },
  1652: { en: "complete", pos: ["adjective"] },
  183: { en: "to take (possession of), drink" },
  1848: { en: "individual", pos: ["adjective"] },
  1928: { en: "relative", pos: ["adjective"] },
  2047: {
    pt: "o enfermeiro / a enfermeira",
    en: "nurse (male / female)",
    pos: ["noun"],
    gender: "m/f",
    article: null,
  },
  2931: { en: "cigarette", pos: ["noun"], gender: "m" },
  2595: {
    pt: "trem",
    en: "train",
    pos: ["noun"],
    gender: "m",
    note: "European comboio normalized to Brazilian trem.",
  },
  3101: {
    pt: "sumo",
    en: "extreme, utmost (adj./noun); juice (EP: suco)",
    pos: ["noun", "adjective"],
    gender: "m",
  },
  3242: {
    pt: "cabra",
    en: "goat (feminine); guy (masculine, informal)",
    pos: ["noun"],
    gender: "m/f",
  },
  3391: {
    pt: "cura",
    en: "cure (feminine); curate (masculine)",
    pos: ["noun"],
    gender: "m/f",
  },
  3564: {
    pt: "grama",
    en: "grass (feminine); gram (masculine)",
    pos: ["noun"],
    gender: "m/f",
  },
  3579: { en: "cardinal (religion; point)" },
  3764: { en: "to hesitate", pos: ["verb"] },
  4182: {
    pt: "ei",
    en: "hey",
    pos: ["interjection"],
    note: "Source 'eh i' repaired to the Brazilian interjection ei.",
  },
  3690: {
    pt: "pelo",
    en: "fur, body hair",
    pos: ["noun"],
    gender: "m",
    note: "European circumflex removed (pêlo → pelo, fur).",
  },
  4396: {
    pt: "a banana",
    en: "banana (feminine); fool (masculine, informal)",
    pos: ["noun"],
    gender: "m/f",
  },
  4460: {
    pt: "gelado",
    en: "cold, chilled (adjective); ice cream (noun; in Brazil usually sorvete)",
    pos: ["noun", "adjective"],
  },
  4761: {
    pt: "mercê",
    en: "mercy (in 'à mercê de' = at the mercy of)",
    pos: ["noun"],
    gender: "f",
  },
  5000: { en: "perpetual, permanent" },
  // --- B1 band cleanup (ranks 1001–2000) ------------------------------------
  1015: { pt: "a mamãe", en: "mom, mum (BR)", pos: ["noun"], gender: "f" },
  1017: { pt: "a corrente", en: "chain; electric current", pos: ["noun"], gender: "f" },
  1027: { en: "far", pos: ["adverb"] },
  1038: { pt: "o técnico", en: "coach, technician; technical", pos: ["noun", "adjective"], gender: "m" },
  1063: { pt: "o/a responsável", en: "person in charge; responsible", pos: ["noun", "adjective"], gender: "m/f" },
  1065: { pt: "o físico", en: "physicist; physical", pos: ["noun", "adjective"], gender: "m" },
  1084: { en: "religious", pos: ["adjective"] },
  1085: { pos: ["numeral"] },
  1092: { pos: ["adjective"] },
  1104: { en: "to cover", pos: ["verb"] },
  1110: { pt: "o seguro", en: "insurance; safe, secure", pos: ["noun", "adjective"], gender: "m" },
  1123: { pt: "o sítio", en: "small farm; place; website", pos: ["noun"], gender: "m" },
  1138: { pos: ["noun"], gender: "f" },
  1139: { en: "exterior, outside", pos: ["noun"], gender: "m" },
  1154: { pt: "a moral", en: "morale, ethics; moral", pos: ["noun", "adjective"], gender: "f" },
  1213: { en: "Spanish; Spaniard", pos: ["adjective", "noun"], gender: "m" },
  1219: { en: "intellectual", pos: ["adjective", "noun"], gender: "m/f" },
  1231: { pos: ["adjective"] },
  1236: { en: "German (adjective); German (language)", pos: ["adjective", "noun"], gender: "m" },
  1244: { pt: "o diário", en: "diary, journal; daily", pos: ["noun", "adjective"], gender: "m" },
  1265: { pos: ["adverb"] },
  1276: { pt: "a fazenda", en: "farm, estate", pos: ["noun"], gender: "f" },
  1288: { en: "Catholic", pos: ["adjective", "noun"], gender: "m" },
  1292: { en: "private", pos: ["adjective"] },
  1299: { pos: ["adjective"] },
  1301: { pt: "a ocasião", en: "occasion, opportunity", pos: ["noun"], gender: "f" },
  1304: { en: "general", pos: ["adjective", "noun"], gender: "m" },
  1305: { en: "to assemble, put together; ride (a horse)", pos: ["verb"] },
  1307: { pt: "científico", en: "scientific", pos: ["adjective"] },
  1320: { pt: "o/a jornalista", en: "journalist", pos: ["noun"], gender: "m/f" },
  1341: { pt: "a compra", en: "purchase", pos: ["noun"], gender: "f" },
  1346: { pt: "a ocasião", en: "occasion, opportunity", pos: ["noun"], gender: "f" },
  1351: { pt: "cotidiano", en: "daily, day-to-day", pos: ["adjective"] },
  1355: { pos: ["adjective"] },
  1368: { pos: ["noun"], gender: "m" },
  1369: { pos: ["noun"], gender: "f" },
  1370: { pos: ["noun"], gender: "f" },
  1371: { pos: ["noun"], gender: "f" },
  1372: { pos: ["noun"], gender: "f" },
  1373: { pos: ["noun"], gender: "f" },
  1375: { pt: "janeiro", en: "January", pos: ["noun"], gender: "m" },
  1376: { pt: "fevereiro", en: "February", pos: ["noun"], gender: "m" },
  1377: { pt: "março", en: "March", pos: ["noun"], gender: "m" },
  1378: { pt: "abril", en: "April", pos: ["noun"], gender: "m" },
  1379: { pt: "maio", en: "May", pos: ["noun"], gender: "m" },
  1380: { pt: "junho", en: "June", pos: ["noun"], gender: "m" },
  1381: { pt: "julho", en: "July", pos: ["noun"], gender: "m" },
  1382: { pt: "agosto", en: "August", pos: ["noun"], gender: "m" },
  1383: { pt: "setembro", en: "September", pos: ["noun"], gender: "m" },
  1384: { pt: "outubro", en: "October", pos: ["noun"], gender: "m" },
  1385: { pt: "novembro", en: "November", pos: ["noun"], gender: "m" },
  1386: { pt: "dezembro", en: "December", pos: ["noun"], gender: "m" },
  1388: { en: "autumn", pos: ["noun"], gender: "m" },
  1390: { pt: "o/a policial", en: "police officer; police", pos: ["noun", "adjective"], gender: "m/f" },
  1447: { en: "Italian", pos: ["adjective", "noun"], gender: "m" },
  1451: { pos: ["adjective"] },
  1457: { pos: ["numeral"] },
  1486: { en: "sex, gender", pos: ["noun"], gender: "m" },
  1499: { en: "African", pos: ["adjective", "noun"], gender: "m" },
  1501: { en: "complex", pos: ["adjective", "noun"], gender: "m" },
  1504: { pos: ["adverb"] },
  1516: { en: "thousand", pos: ["noun"], gender: "m" },
  1526: { en: "extreme", pos: ["adjective", "noun"], gender: "m" },
  1539: { pt: "a equipe", en: "team" },
  1544: { pt: "o esporte", en: "sport" },
  1548: { pt: "o gol", en: "goal" },
  1558: { en: "defender", pos: ["noun"], gender: "m" },
  1560: { en: "fighter, boxer", pos: ["noun"], gender: "m" },
  1561: { pos: ["noun"], gender: "m/f" },
  1562: { pos: ["noun"], gender: "m" },
  1563: { pos: ["noun"], gender: "m/f" },
  1564: { en: "footballer, soccer player", pos: ["noun"], gender: "m/f" },
  1606: { pt: "o príncipe", en: "prince" },
  1635: { pos: ["adjective"] },
  1645: { pt: "a exceção", en: "exception" },
  1650: { pt: "o crítico", en: "critic; critical", pos: ["noun", "adjective"], gender: "m" },
  1666: { en: "communist", pos: ["adjective", "noun"], gender: "m/f" },
  1668: { pt: "o/a representante", en: "representative", pos: ["noun"], gender: "m/f" },
  1674: { pt: "o coletivo", en: "collective; public transport", pos: ["noun", "adjective"], gender: "m" },
  1684: { pt: "o executivo", en: "executive", pos: ["noun", "adjective"], gender: "m" },
  1690: { pt: "o empregado", en: "employee; employed", pos: ["noun", "adjective"], gender: "m" },
  1701: { pos: ["adjective"] },
  1704: { pos: ["noun"], gender: "f" },
  1720: { en: "Russian", pos: ["adjective", "noun"], gender: "m" },
  1731: { pt: "o vazio", en: "emptiness; empty", pos: ["noun", "adjective"], gender: "m" },
  1744: { pos: ["numeral"], gender: null },
  1748: { pos: ["numeral"], gender: null },
  1749: { pt: "o fiscal", en: "tax inspector; tax, fiscal", pos: ["noun", "adjective"], gender: "m" },
  1752: { pos: ["numeral"], gender: null },
  1793: { pt: "o imóvel", en: "property, real estate; immobile", pos: ["noun", "adjective"], gender: "m" },
  1795: { pt: "o/a habitante", en: "inhabitant", pos: ["noun"], gender: "m/f" },
  1800: { en: "Japanese", pos: ["adjective", "noun"], gender: "m" },
  1805: { pt: "o móvel", en: "piece of furniture; mobile", pos: ["noun", "adjective"], gender: "m" },
  1819: { en: "narrow; strait", pos: ["adjective", "noun"], gender: "m" },
  1827: { pos: ["adjective"] },
  1828: { en: "socialist", pos: ["adjective", "noun"], gender: "m/f" },
  1861: { pt: "específico", en: "specific", pos: ["adjective"] },
  1874: { pos: ["interjection"], gender: null },
  1888: { pos: ["adjective"] },
  1896: { en: "brown-skinned; mulatto", pos: ["adjective", "noun"], gender: "m" },
  1898: { en: "adult", pos: ["adjective", "noun"], gender: "m" },
  1917: { pt: "o líquido", en: "liquid", pos: ["noun", "adjective"], gender: "m" },
  1947: { pt: "as férias", en: "vacation, holidays", pos: ["noun"], gender: "f", article: "as" },
  1972: { pos: ["adjective", "noun"], gender: "m" },
  1999: { pt: "o músico", en: "musician; musical", pos: ["noun", "adjective"], gender: "m" },
};

// --- English gloss normalization -------------------------------------------
const EN_TOKEN_FIXES = {
  posession: "possession",
  fullstop: "period",
  brazillian: "Brazilian",
  centre: "center",
  theatre: "theater",
  fulfil: "fulfill",
  colour: "color",
  recognise: "recognize",
  progamme: "program",
  ecomonic: "economic",
  metre: "meter",
  favour: "favor",
  aeroplane: "airplane",
  defence: "defense",
  triump: "triumph",
  specialise: "specialize",
  aquire: "acquire",
  organisation: "organization",
  utilise: "utilize",
  aluminium: "aluminum",
  neighbour: "neighbor",
  analyse: "analyze",
  occurence: "occurrence",
  millenium: "millennium",
  organise: "organize",
  resistence: "resistance",
  adnormal: "abnormal",
  behaviour: "behavior",
  organised: "organized",
  criticise: "criticize",
  honour: "honor",
  preciptiation: "precipitation",
  labourer: "laborer",
  muncipality: "municipality",
  propiertor: "proprietor",
  parlamentarian: "parliamentarian",
  negotation: "negotiation",
  entrepeneur: "entrepreneur",
  occuptation: "occupation",
  favourable: "favorable",
  judgement: "judgment",
  characterise: "characterize",
  publicise: "publicize",
  relection: "reflection",
  utilisation: "utilization",
  specialised: "specialized",
  provisionary: "provisional",
  humour: "humor",
  summarise: "summarize",
  mould: "mold",
  coloured: "colored",
  colourful: "colorful",
  authorise: "authorize",
  privilige: "privilege",
  authorisation: "authorization",
  odour: "odor",
  inahbit: "inhabit",
  flavour: "flavor",
  realise: "realize",
  assasination: "assassination",
  manoeuvre: "maneuver",
  janiero: "Janeiro",
  somone: "someone",
  epicentre: "epicenter",
  vocatiojn: "vocation",
  philisophical: "philosophical",
  neighbourhood: "neighborhood",
  cheque: "check",
  emphasise: "emphasize",
  vapour: "vapor",
  labour: "labor",
  politican: "politician",
  fibre: "fiber",
  outet: "outlet",
  apeal: "appeal",
  millimetre: "millimeter",
  guerilla: "guerrilla",
  guerrila: "guerrilla",
  privatisation: "privatization",
  gramme: "gram",
  eldery: "elderly",
  reigion: "religion",
  coloniser: "colonizer",
  adolesence: "adolescence",
  socialising: "socializing",
  politicaly: "politically",
  testminoy: "testimony",
  speciality: "specialty",
  surprse: "surprise",
  memorise: "memorize",
  recognised: "recognized",
  generalised: "generalized",
  mobilise: "mobilize",
  commercialisation: "commercialization",
  litre: "liter",
  tarriff: "tariff",
  particule: "particle",
  bookeeping: "bookkeeping",
  rumour: "rumor",
  spectre: "specter",
  regionalisation: "regionalization",
  favourite: "favorite",
  baptise: "baptize",
  preint: "print",
  complioment: "compliment",
  rpevail: "prevail",
  sombre: "somber",
  harbour: "harbor",
  scolarly: "scholarly",
  modernisation: "modernization",
  brownm: "brown",
  illiustration: "illustration",
  specialisation: "specialization",
  ancesotr: "ancestor",
  neice: "niece",
  govermental: "governmental",
  enmbrodiered: "embroidered",
  cohsion: "cohesion",
  colonisation: "colonization",
  colonising: "colonizing",
  aliogned: "aligned",
  banderiante: "bandeirante",
  civilised: "civilized",
  hospitalised: "hospitalized",
  globalisation: "globalization",
  catalogue: "catalog",
  mobilisation: "mobilization",
  harmonise: "harmonize",
  realisation: "realization",
  detailled: "detailed",
  accomodate: "accommodate",
  modernise: "modernize",
  pudle: "puddle",
  perptual: "perpetual",
  // Valid proper nouns / loanwords intentionally left alone: São, Paulo,
  // Grande, Sul, Galician, Pernambuco, fiancé(e), mardi, gras, lightbulb.
};

const TAG_DEFINITIONS = {
  m: { pos: ["noun"], gender: "m" },
  f: { pos: ["noun"], gender: "f" },
  "m/f": { pos: ["noun"], gender: "m/f" },
  mf: { pos: ["noun"], gender: "m/f" },
  nc: { pos: ["noun"], gender: "m/f" },
  nm: { pos: ["noun"], gender: "m" },
  n: { pos: ["noun"] },
  na: { pos: ["noun", "adjective"] },
  v: { pos: ["verb"] },
  mv: { pos: ["verb", "noun"] },
  "v/n": { pos: ["verb", "noun"] },
  adj: { pos: ["adjective"] },
  adv: { pos: ["adverb"] },
  num: { pos: ["numeral"] },
  prep: { pos: ["preposition"] },
  prp: { pos: ["preposition"] },
  conj: { pos: ["conjunction"] },
  pn: { pos: ["pronoun"] },
  "conj, adv": { pos: ["conjunction", "adverb"] },
  "adv, n": { pos: ["noun", "adverb"] },
  "n,adv": { pos: ["noun", "adverb"] },
  "adj/adv": { pos: ["adjective", "adverb"] },
};

function normalizeTokenCase(original, replacement) {
  if (!original || !replacement) return replacement;
  if (original[0] === original[0].toUpperCase() && original[0] !== original[0].toLowerCase()) {
    return replacement[0].toUpperCase() + replacement.slice(1);
  }
  return replacement;
}

function applyTokenFixes(text, fixes) {
  return text.replace(/[A-Za-zÀ-ÿ]+/g, (token) => {
    const replacement = fixes[token.toLowerCase()];
    return replacement ? normalizeTokenCase(token, replacement) : token;
  });
}

function owningLevelForRank(rank) {
  if (rank <= 500) return "A1";
  if (rank <= 1000) return "A2";
  if (rank <= 2000) return "B1";
  return "B2";
}

function tryParseTag(tag) {
  const cleaned = tag.trim().toLowerCase().replace(/\s+/g, " ");
  if (TAG_DEFINITIONS[cleaned]) return { key: cleaned, ...TAG_DEFINITIONS[cleaned] };
  // Handle comma/space variations like "conj,adv" or "adv,n".
  const normalized = cleaned.split(/\s*[,\/]\s*/).join(", ");
  if (TAG_DEFINITIONS[normalized]) return { key: normalized, ...TAG_DEFINITIONS[normalized] };
  return null;
}

function articleInfo(article) {
  switch (article) {
    case "o":
    case "um":
      return { gender: "m", plural: false };
    case "a":
    case "uma":
      return { gender: "f", plural: false };
    case "os":
      return { gender: "m", plural: true };
    case "as":
      return { gender: "f", plural: true };
    default:
      return null;
  }
}

const EN_TAG_REPLACEMENTS = [
  [/\s*\(\s*m\/f\s*\)/gi, " (masculine/feminine)"],
  [/\s*\(\s*adj\s*\)/gi, " (adjective)"],
  [/\s*\(\s*adv\s*\)/gi, " (adverb)"],
  [/\s*\(\s*n\s*\)/gi, " (noun)"],
  [/\s*\(\s*v\s*\)/gi, " (verb)"],
  [/\s*\(\s*f\s*\)/gi, " (feminine)"],
  [/\s*\(\s*m\s*\)/gi, " (masculine)"],
];

function cleanEnglish(raw, rank, changes) {
  let text = raw.trim();
  const override = RANK_OVERRIDES[rank]?.en;
  if (override) text = override;
  for (const [pattern, replacement] of EN_TAG_REPLACEMENTS) {
    text = text.replace(pattern, replacement);
  }
  text = applyTokenFixes(text, EN_TOKEN_FIXES);
  text = text.replace(/\s+/g, " ").trim();
  if (text !== raw.trim()) {
    changes.push({ field: "english", before: raw, after: text });
  }
  return text;
}

function cleanRow(raw, changes) {
  const rank = Number.parseInt(raw.rank, 10);
  const override = RANK_OVERRIDES[rank] ?? {};
  let working = raw.portuguese.trim();

  let pos = null;
  let gender = null;
  const notes = [];

  if (override.pt !== undefined) {
    working = override.pt;
    if (override.pos) pos = [...override.pos];
    if (override.gender !== undefined) gender = override.gender;
  } else {
    // Pull parenthesized markers out of the display string.
    const markers = [];
    working = working.replace(/\s*\(([^)]*)\)/g, (match, tag) => {
      const parsed = tryParseTag(tag);
      if (parsed) {
        markers.push(parsed);
        return "";
      }
      return match;
    });
    if (markers.length > 0) {
      pos = Array.from(new Set(markers.flatMap((marker) => marker.pos)));
      gender = markers.find((marker) => marker.gender)?.gender ?? null;
    }
    if (override.pos) pos = [...override.pos];
    if (override.gender !== undefined) gender = override.gender;
    // Remove any leftover quoted usage snippets from the display string.
    working = working.replace(/"[^"]*"/g, " ").replace(/\s+/g, " ").trim();
  }

  working = applyTokenFixes(working, PT_TOKEN_FIXES);
  working = working.replace(/\s+/g, " ").replace(/\s+([,.;:!?])/g, "$1").trim();

  // Extract a leading article for nouns / untagged noun phrases.
  let article = override.article !== undefined ? override.article : null;
  if (override.article === undefined && /^(o|a|os|as|um|uma)\s+/.test(working)) {
    const [candidate, ...rest] = working.split(" ");
    const info = articleInfo(candidate);
    if (info) {
      article = candidate;
      if (!pos) pos = ["noun"];
      if (!gender) gender = info.gender;
      working = working; // keep the article in the learner-facing display
    }
  }

  if (override.gender === null) gender = null;
  if (!pos) pos = [];

  // Clean up English gloss and token-fix the Portuguese display.
  const originalPt = raw.portuguese.trim();
  const originalEn = raw.english.trim();
  if (working !== originalPt) {
    changes.push({ field: "portuguese", before: originalPt, after: working });
  }
  const english = cleanEnglish(originalEn, rank, changes);
  if (override.note) notes.push(override.note);

  const record = {
    rank,
    portuguese: working,
    english,
    partOfSpeech: pos,
    article,
    gender,
    owningLevel: owningLevelForRank(rank),
  };
  if (notes.length > 0) record.notes = notes;
  if (changes.length > 0) {
    record.cleanup = changes;
  }
  return record;
}

const rawRows = parseCsv(fs.readFileSync(sourcePath, "utf8"));
if (rawRows.length !== 5000) {
  throw new Error(`Expected 5,000 CSV rows, found ${rawRows.length}`);
}
if (rawRows.some((row, index) => Number.parseInt(row.rank, 10) !== index + 1)) {
  throw new Error("CSV ranks must run 1..5000 in order.");
}

const rows = [];
const logEntries = [];
for (const raw of rawRows) {
  const changes = [];
  const record = cleanRow(raw, changes);
  rows.push(record);
  if (changes.length > 0 || record.notes) {
    logEntries.push({
      rank: record.rank,
      portuguese: record.portuguese,
      english: record.english,
      changes,
      notes: record.notes ?? [],
    });
  }
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(
  deckPath,
  JSON.stringify(
    {
      source: "5000_most_common_Portuguese_words.csv",
      total: rows.length,
      targetByLevel: { A1: 500, A2: 1000, B1: 2000, B2: 5000 },
      rows,
    },
    null,
    1,
  ) + "\n",
  "utf8",
);
fs.writeFileSync(
  logPath,
  JSON.stringify(
    {
      totalRows: rows.length,
      changedRows: logEntries.length,
      changes: logEntries.reduce((total, entry) => total + entry.changes.length, 0),
      entries: logEntries,
    },
    null,
    1,
  ) + "\n",
  "utf8",
);

console.log(`Deck built: ${rows.length} rows`);
console.log(`Cleanup log: ${logEntries.length} rows with changes or notes`);
const tagged = rows.filter((row) => row.partOfSpeech.length > 0).length;
console.log(`Rows with structured part of speech: ${tagged}`);
console.log(`Rows with article extracted: ${rows.filter((row) => row.article).length}`);
