# B1 Revamp Plan

**Status:** Implemented on 2026-12-30 — see the verification summary in `Project-revamp.md`.  
**Companion files:** `Project-revamp.md` (source of truth), `data/vocabulary/b1-plan.json` (machine-readable rank map), `data/vocabulary/deck.json` (current cleaned deck).

---

## 1. Scope at a glance

| Item | Plan |
|---|---:|
| B1 band | Ranks **1,001–2,000** (1,000 rows) |
| Existing B1 grammar cards to tag | **0 rows** |
| New rows to teach in vocabulary lessons | **1,000** |
| Vocabulary teaching lessons | **40** |
| Vocabulary checkpoints | **8** |
| Conversation unit | **5 lessons** (4 teaching + 1 review) |
| B1 total lessons | **78** = 25 grammar + 48 vocabulary-track + 5 conversation |
| B1 cumulative coverage after completion | **2,000 / 2,000** |
| Estimated new audio | ~1,100 clips (1,000 headwords + listen/dialogue lines), ~12–14 MB |

Every one of the 1,000 B1-band ranks is assigned exactly once in this plan. The exact rank map is also in `data/vocabulary/b1-plan.json`; the current deck spelling/meaning applies until the cleanup pass in section 3 is approved and applied. Lesson sizes average 25 rows and range from 19 to 31.

---

## 2. Changes to the B1 outline in `Project-revamp.md`

The band does not divide evenly into the draft outline, so the following adjustments are proposed:

1. **Teaching-lesson split is 5 / 5 / 5 / 6 / 5 / 5 / 5 / 4 instead of 5 per unit.**  
   The outline's 40 teaching lessons and 8 checkpoints are kept, but distributed to match the actual bands:
   - **B1-V1 Trabalho, dinheiro e sociedade:** 5 lessons, 130 rows.
   - **B1-V2 Educação, cultura, mídia e esporte:** 5 lessons, 125 rows.
   - **B1-V3 Saúde, ciência, tecnologia e materiais:** 5 lessons, 134 rows.
   - **B1-V4 Cidade, viagem e meio ambiente:** 6 lessons, 135 rows.
   - **B1-V5 Relações, emoções e caráter:** 5 lessons, 125 rows.
   - **B1-V6 Verbos de ação, mudança e avaliação:** 5 lessons, 125 rows.
   - **B1-V7 Adjetivos e advérbios de nuance:** 5 lessons, 112 rows.
   - **B1-V8 Conectores, opinião e discurso:** 4 lessons, 114 rows.

   With checkpoints included, the vocabulary track is 6 / 6 / 6 / 7 / 6 / 6 / 6 / 5 = 48 lessons.

2. **B1-V2 is expanded to “Educação, cultura, mídia e esporte.”**  
   Ranks 1,532–1,572 are a dense 41-row sports cluster (plus `futebol`, `seleção`, `técnico`, `mundial`). That needs two lessons (“Esporte e competição” and “Esportes, jogos e lazer”). Education, reading, and writing share one lesson; arts and media each keep one.

3. **B1-V3 is expanded to “Saúde, ciência, tecnologia e materiais.”**  
   Ranks 1,167–1,197 are a 31-row materials cluster (`ouro`, `barro`, `plástico`, `metal`, `vidro`, `petróleo`, …, `pérola`). It needs two lessons (“Materiais e substâncias” and “Materiais, medidas e objetos”). The health cluster in this band is modest (about one lesson), so science, technology, and materials fill the rest.

4. **B1-V4 gains two time lessons.**  
   Ranks 1,348–1,388 contain a large time/calendar block: weekdays, months, seasons, parts of the day, and duration words. B1-V4 therefore has six lessons:
   - Cidade, território e vida urbana
   - Viagem, transporte e rotas
   - Natureza, paisagem e agricultura
   - Clima, tempo e fenômenos
   - Dias, meses e datas
   - Horas, duração e tempo

5. **B1-V7 and B1-V8 take the remaining abstract vocabulary.**  
   B1-V7 collects adjectives and adverbs by function (description, degree, evaluation, origin/relation, adverbs). B1-V8 has four lessons: discourse markers; opinion/argument; society, objects and practical life; and general verbs for arguing and narrating. That keeps lesson loads realistic without dropping any row.

6. **No existing B1 grammar cards match the B1 band.**  
   All 160 existing B1 grammar `vocab` steps are conversational chunks (`teremos`, `seja que`, `ficar sabendo`, `pelo visto`, …). None equals a rank 1,001–2,000 row, so **all 1,000 B1-band rows are taught as new vocabulary cards**. The only exact deck matches in the B1 grammar track belong to other levels (`mas` 57 and `porque` 90 in A1; `aparentemente` 2,371 and `porquê` 2,787 in B2) and are left untouched.

---

## 3. Cleanup pass before authoring

These B1-band rows still have errors, European forms, wrong POS/gender, or misleading glosses. Each fix should be a `RANK_OVERRIDES` entry in `scripts/build-deck.mjs`, followed by `npm run deck` so `deck.json` and `cleanup-log.json` stay deterministic. Lesson items must use the cleaned Portuguese exactly, because the validator requires an exact match to the deck row. Existing B1 overrides already in the script (1,002, 1,011, 1,131, 1,205, 1,362, 1,365, 1,588, 1,652, 1,848, 1,928) stay as they are.

| Rank | Current | Proposed | Reason |
|---:|---|---|---|
| 1015 | `mamãe` — Mum (BP) | `a mamãe` — mom, mum (BR) | Remove raw regional marker; add noun POS/article. |
| 1017 | `corrente` — current, chain (`-`) | noun f — chain; electric current | Missing POS; split the two common noun senses and note the adjective `corrente` = current. |
| 1027 | `longe` — far (adjective) | adverb — far | `longe` is an adverb, not an adjective. |
| 1038 | `técnico` — technical, coach, technician (`-`) | adjective — technical; noun (o técnico) — coach, technician | Missing POS and mixed senses. |
| 1065 | `físico` — physical, physicist (`-`) | adjective — physical; noun (o físico) — physicist | Missing POS and mixed senses. |
| 1084 | `religioso` — religious (`-`) | adjective — religious | Missing POS. |
| 1085 | `nove` — nine (`-`) | numeral — nine | Missing POS. |
| 1092 | `ideal` — ideal (`-`) | adjective — ideal | Missing POS. |
| 1104 | `cobrir` — to cover (`-`) | verb — to cover | Missing POS. |
| 1123 | `sítio` — site, place, small farm (BR) | `o sítio` — small farm; place; website | Remove raw regional marker; lead with the Brazilian rural sense. |
| 1138 | `média` — average (`-`) | noun f (a média) — average | Missing POS/gender. |
| 1139 | `exterior` — outside, exterior (`-`) | noun m (o exterior) — exterior, outside | Missing POS/gender. |
| 1154 | `moral` — moral, ethics, morale (`-`) | noun f (a moral) — morale, ethics; adjective — moral | Missing POS; split noun/adjective. |
| 1213 | `espanhol` — Spanish (`-`) | adjective — Spanish; noun — Spaniard | Missing POS. Apply the same pattern to 1236 `alemão`, 1288 `católico`, 1447 `italiano`, 1499 `africano`, 1720 `russo`, 1800 `japonês`. |
| 1244 | `diário` — diary, journal, daily (noun f) | `o diário` — diary, journal; adjective — daily | Wrong gender: `o diário` is masculine. |
| 1276 | `fazenda` — farm, fabric | `a fazenda` — farm, estate | In Brazil `fazenda` is a farm/estate; “fabric” is `tecido`. |
| 1301 / 1346 | `ocasião` — occasion, chance, opportunity / `ocasião` — occasion | One shared card `a ocasião` — occasion, opportunity | Exact same-sense duplicate: merge into one card and map both ranks (both in `b1-v5-4-convivencia-e-relacoes-sociais`). |
| 1305 | `montar` — to assemble, ride (horse) (`-`) | verb — to assemble, put together; ride (a horse) | Missing POS; natural gloss. |
| 1307 | `cientifico` | `científico` — scientific | Missing accent. |
| 1341 | `compra` — purchase (verb) | `a compra` — purchase (noun f) | Wrong POS: `compra` is the noun “purchase”; the verb is `comprar`. |
| 1351 | `quotidiano` — day-to-day | `cotidiano` — daily, day-to-day | European spelling; Brazilian form is `cotidiano`. |
| 1368–1373 | `domingo` … `sexta-feira` — no POS | noun (o domingo; a segunda-feira, …) | Missing POS; days of the week need noun metadata (`-feira` days are feminine). 1374 `sábado` is already noun m. |
| 1375–1386 | `Janeiro` … `Dezembro` — no POS | `janeiro` … `dezembro` — noun m, lowercase | Months are common nouns and lowercase in Portuguese. |
| 1388 | `outono` — Autumn (`-`) | `o outono` — autumn | Missing POS; lowercase English gloss. |
| 1390 | `policial` — Police | `o/a policial` — police officer; adjective — police | Add noun m/f sense and article. |
| 1457 | `quinze` — fifteen (noun f) | numeral — fifteen | Wrong POS. Apply to 1481 `cem` (already numeral), 1744 `doze`, 1748 `quarenta`, 1752 `cinquenta` (currently noun f), and 1085 `nove`. |
| 1486 | `sexo` — gender, sex (`-`) | noun m (o sexo) — sex, gender | Missing POS. |
| 1516 | `milhar` — thousand (`-`) | noun m (um milhar) — thousand | Missing POS. |
| 1539 | `equipa` — team | `a equipe` — team | European form; Brazilian is `equipe`. |
| 1544 | `desporto` — sport | `o esporte` — sport | European form; Brazilian is `esporte`. |
| 1548 | `golo` — goal | `o gol` — goal | European form; Brazilian is `gol`. |
| 1606 | `príncipe` — Prince | `o príncipe` — prince | Lowercase gloss; add article. |
| 1645 | `excepção` — exception | `a exceção` — exception | European spelling; Brazilian is `exceção`. |
| 1650 | `crítico` — critic, critical (`-`) | noun (o crítico) — critic; adjective — critical | Missing POS. |
| 1668 | `representante` — representative (`-`) | noun m/f (o/a representante) — representative | Missing POS/gender. |
| 1684 | `executivo` — executive (branch) (`-`) | noun (o executivo) — executive; adjective — executive | Missing POS. |
| 1690 | `empregado` — employee, employed (`-`) | noun (o empregado) — employee; adjective — employed | Missing POS. |
| 1701 | `plástico` — plastic (`-`) | adjective — plastic | Missing POS. Same form as noun 1169 `plástico`; keep separate POS cards (noun material vs adjective), or merge to one shared card if preferred. |
| 1704 | `juventude` — youth (`-`) | noun f (a juventude) — youth | Missing POS. |
| 1731 | `vazio` — empty, emptiness (`-`) | adjective — empty; noun (o vazio) — emptiness | Missing POS. |
| 1749 | `fiscal` — fiscal, customs inspector (`-`) | adjective — tax, fiscal; noun (o fiscal) — tax inspector | Missing POS. |
| 1793 | `imóvel` — real estate, immobile (`-`) | noun m (o imóvel) — property, real estate; adjective — immobile | Missing POS. |
| 1795 | `habitante` — inhabitant (`-`) | noun m/f (o/a habitante) — inhabitant | Missing POS. |
| 1805 | `móvel` — piece of furniture (`-`) | noun m (o móvel) — piece of furniture; adjective — mobile | Missing POS. |
| 1819 | `estreito` — straight, narrow, strait (`-`) | adjective — narrow; noun — strait | `estreito` does not mean “straight”; add POS. |
| 1861 | `especifico` | `específico` — specific | Missing accent. |
| 1874 | `ai` — oh, ouch, ow (`-`) | interjection — oh, ouch, ow | Missing POS. |
| 1888 | `úmido` — humid (`-`) | adjective — humid, damp | Missing POS. |
| 1896 | `mulato` — mulatto (`-`) | adjective/noun — brown-skinned; mulatto | Missing POS. |
| 1898 | `adulto` — adult (`-`) | adjective/noun — adult | Missing POS. |
| 1917 | `líquido` — liquid (`-`) | noun m (o líquido) — liquid; adjective — liquid | Missing POS. |
| 1947 | `féria` — vacation, holidays | `as férias` — vacation, holidays | Brazilian usage is plural `férias`. |
| 1972 | `quadrado` — square, squared (`-`) | adjective/noun — square; squared | Missing POS. |
| 1999 | `músico` — musician, musical (`-`) | noun m (o músico) — musician; adjective — musical | Missing POS. |

Additional cleanup batch (proposed, not yet applied):

- **POS/gender completion:** 85 B1-band rows currently have an empty `partOfSpeech` (many nationalities, numerals, days/months, adjectives, and a few verbs such as `cobrir` and `montar`). Classify every one in the deck override pass and mirror the POS/gender in lesson items.
- **Article normalization (optional, recommended):** ~543 B1 nouns currently have no article in `portuguese` (e.g. `avó`, `tia`, `pensamento`, `parede`, `cliente`). Prefix the definite article (`a avó`, `o pensamento`, `a parede`) using the existing gender metadata, as the A1 deck does and the A2 cleanup started, so vocabulary cards display gender-bearing nouns consistently. Handle `m/f` rows explicitly (`o/a policial`, `o/a representante`, `o/a habitante`) and compounds like `o cunhado / a cunhada` (already handled at 1002 and 1011).

A1/A2 rows are not touched by this pass; re-run `npm run coverage` afterward to confirm A1 and A2 remain 500/500 while B1 remains 0/1,000 mapped until the new lessons land.

---

## 4. B1 vocabulary track — exact lesson map

Each teaching lesson follows the A1/A2 vocabulary-lesson template: one silent `context` opening, compact new-word `vocabBatch` blocks (5–6 items each), 3–4 practice steps (`fill`, `choice`, `match`, `listen`, `wordbank`, `type`), one recycled `vocabBatch` (`recycle: true`), and a short “use it” production step. Every new item has a headword audio clip and uses the cleaned deck row exactly. B1 examples and practice recycle B1 grammar (subjunctive, conditionals, connectors, reported speech) where natural.

### B1-V1 — Trabalho, dinheiro e sociedade

Unit id: `b1-v1-trabalho-dinheiro-sociedade` · 5 teaching lessons + checkpoint · **130 rows**

- **`b1-v1-1-profissoes-e-carreira` — Profissões e carreira** · 25 rows  
  *Can-do:* Talk about jobs, roles, workplaces, and professional life.  
  *Anchors:* setor, funcionário, profissão, secretário, engenheiro.  
  *Ranks:* 1090, 1096, 1205, 1258, 1332, 1344, 1347, 1350, 1354, 1390, 1437, 1446, 1626, 1660, 1668, 1681, 1690, 1735, 1810, 1857, 1900, 1907, 1925, 1938, 1944

- **`b1-v1-2-dinheiro-renda-e-consumo` — Dinheiro, renda e consumo** · 26 rows  
  *Can-do:* Talk about income, prices, spending, debt, and the economy.  
  *Anchors:* renda, dívida, juro, imposto, propriedade.  
  *Ranks:* 1150, 1232, 1245, 1248, 1273, 1392, 1449, 1450, 1480, 1481, 1520, 1528, 1578, 1584, 1604, 1621, 1636, 1718, 1756, 1764, 1781, 1789, 1801, 1908, 1974, 1995

- **`b1-v1-3-empresas-comercio-e-industria` — Empresas, comércio e indústria** · 29 rows  
  *Can-do:* Describe companies, commerce, products, and industry.  
  *Anchors:* comercial, seguro, café, financeiro, vantagem.  
  *Ranks:* 1037, 1110, 1115, 1116, 1121, 1127, 1140, 1160, 1214, 1253, 1257, 1259, 1260, 1302, 1311, 1323, 1341, 1409, 1414, 1484, 1503, 1591, 1599, 1619, 1707, 1724, 1736, 1812, 1919

- **`b1-v1-4-politica-governo-e-cidadania` — Política, governo e cidadania** · 25 rows  
  *Can-do:* Discuss government, elections, citizenship, and public life.  
  *Anchors:* revolução, governador, candidato, regime, assembleia.  
  *Ranks:* 1056, 1095, 1098, 1122, 1130, 1135, 1159, 1224, 1234, 1285, 1580, 1583, 1625, 1633, 1634, 1666, 1683, 1684, 1689, 1811, 1821, 1828, 1906, 1930, 1934

- **`b1-v1-5-direito-justica-e-instituicoes` — Direito, justiça e instituições** · 25 rows  
  *Can-do:* Talk about law, justice, courts, the military, and institutions.  
  *Anchors:* exército, ministério, união, arma, advogado.  
  *Ranks:* 1016, 1026, 1047, 1049, 1050, 1111, 1145, 1230, 1261, 1293, 1314, 1413, 1420, 1425, 1439, 1455, 1456, 1489, 1518, 1609, 1611, 1662, 1682, 1695, 1729

- **`b1-v1-6-checkpoint` — Checkpoint: trabalho, dinheiro e sociedade** · checkpoint  
  Context: recycles the unit through a silent dialogue, at least two recycled `vocabBatch` blocks, listening, matching, fill/choice, and a short production task. No new deck cards.

### B1-V2 — Educação, cultura, mídia e esporte

Unit id: `b1-v2-educacao-cultura-midia-esporte` · 5 teaching lessons + checkpoint · **125 rows**

- **`b1-v2-1-educacao-leitura-e-escrita` — Educação, leitura e escrita** · 25 rows  
  *Can-do:* Talk about school, university, reading, writing, and study.  
  *Anchors:* aula, aluno, literário, leitura, artigo.  
  *Ranks:* 1024, 1054, 1062, 1067, 1072, 1134, 1136, 1206, 1219, 1244, 1279, 1296, 1298, 1307, 1308, 1312, 1426, 1471, 1532, 1573, 1623, 1665, 1692, 1711, 1715

- **`b1-v2-2-artes-musica-e-espetaculo` — Artes, música e espetáculo** · 25 rows  
  *Can-do:* Talk about art, music, film, performance, and cultural life.  
  *Anchors:* pintura, disco, exposição, fotografia, tradição.  
  *Ranks:* 1033, 1039, 1088, 1118, 1125, 1132, 1208, 1254, 1266, 1268, 1399, 1401, 1427, 1451, 1452, 1453, 1506, 1576, 1585, 1617, 1641, 1688, 1814, 1931, 1999

- **`b1-v2-3-midia-noticias-e-comunicacao` — Mídia, notícias e comunicação** · 25 rows  
  *Can-do:* Talk about news, media, communication, and messages.  
  *Anchors:* linguagem, impressão, anunciar, notícia, transmitir.  
  *Ranks:* 1046, 1101, 1106, 1143, 1267, 1270, 1280, 1320, 1395, 1406, 1407, 1465, 1469, 1473, 1508, 1577, 1613, 1673, 1722, 1726, 1743, 1834, 1892, 1897, 1978

- **`b1-v2-4-esporte-e-competicao` — Esporte e competição** · 25 rows  
  *Can-do:* Talk about matches, competitions, training, and results.  
  *Anchors:* futebol, exercício, estratégia, corrida, tiro.  
  *Ranks:* 1291, 1533, 1534, 1535, 1536, 1537, 1538, 1539, 1540, 1541, 1542, 1543, 1544, 1545, 1546, 1547, 1548, 1549, 1550, 1552, 1553, 1554, 1555, 1556, 1572

- **`b1-v2-5-esportes-jogos-e-lazer` — Esportes, jogos e lazer** · 25 rows  
  *Can-do:* Name sports, players, equipment, and leisure activities.  
  *Anchors:* festa, cavalo, técnico, bola, par.  
  *Ranks:* 1018, 1035, 1038, 1250, 1290, 1357, 1470, 1551, 1557, 1558, 1559, 1560, 1561, 1562, 1563, 1564, 1565, 1566, 1567, 1568, 1569, 1570, 1571, 1947, 1952

- **`b1-v2-6-checkpoint` — Checkpoint: educação, cultura, mídia e esporte** · checkpoint  
  Context: recycles the unit through a silent dialogue, at least two recycled `vocabBatch` blocks, listening, matching, fill/choice, and a short production task. No new deck cards.

### B1-V3 — Saúde, ciência, tecnologia e materiais

Unit id: `b1-v3-saude-ciencia-tecnologia-materiais` · 5 teaching lessons + checkpoint · **134 rows**

- **`b1-v3-1-saude-corpo-e-medicina` — Saúde, corpo e medicina** · 25 rows  
  *Can-do:* Talk about health, the body, symptoms, treatment, and wellbeing.  
  *Anchors:* pesar, físico, cara, tratamento, cuidado.  
  *Ranks:* 1025, 1065, 1078, 1200, 1247, 1325, 1430, 1438, 1441, 1486, 1616, 1698, 1708, 1728, 1740, 1783, 1788, 1796, 1836, 1845, 1866, 1874, 1890, 1949, 1963

- **`b1-v3-2-ciencia-teoria-e-pesquisa` — Ciência, teoria e pesquisa** · 29 rows  
  *Can-do:* Discuss science, research, methods, and abstract concepts.  
  *Anchors:* hipótese, reação, domínio, concepção, conceito.  
  *Ranks:* 1102, 1198, 1255, 1271, 1277, 1287, 1299, 1329, 1338, 1403, 1421, 1445, 1459, 1482, 1496, 1501, 1511, 1513, 1529, 1530, 1592, 1607, 1649, 1655, 1806, 1813, 1939, 1958, 1988

- **`b1-v3-3-tecnologia-maquinas-e-inovacao` — Tecnologia, máquinas e inovação** · 25 rows  
  *Can-do:* Talk about technology, machines, devices, and innovation.  
  *Anchors:* fixar, substituir, utilizar, elétrico, gerar.  
  *Ranks:* 1076, 1093, 1120, 1227, 1294, 1318, 1405, 1412, 1475, 1531, 1589, 1612, 1685, 1750, 1754, 1785, 1786, 1802, 1853, 1905, 1964, 1979, 1980, 1984, 1985

- **`b1-v3-4-materiais-e-substancias` — Materiais e substâncias** · 25 rows  
  *Can-do:* Name metals, materials, and raw substances.  
  *Anchors:* ouro, barro, plástico, metal, vidro.  
  *Ranks:* 1167, 1168, 1169, 1170, 1171, 1172, 1173, 1174, 1175, 1176, 1177, 1178, 1179, 1180, 1181, 1182, 1183, 1184, 1185, 1186, 1187, 1188, 1189, 1190, 1191

- **`b1-v3-5-materiais-medidas-e-objetos` — Materiais, medidas e objetos** · 30 rows  
  *Can-do:* Use numbers, measurements, and everyday object words.  
  *Anchors:* corrente, metade, parede, caixa, mesa.  
  *Ranks:* 1017, 1043, 1048, 1052, 1064, 1066, 1085, 1138, 1192, 1193, 1194, 1195, 1196, 1197, 1457, 1516, 1701, 1702, 1744, 1748, 1752, 1766, 1833, 1847, 1903, 1917, 1935, 1972, 1986, 1997

- **`b1-v3-6-checkpoint` — Checkpoint: saúde, ciência e tecnologia** · checkpoint  
  Context: recycles the unit through a silent dialogue, at least two recycled `vocabBatch` blocks, listening, matching, fill/choice, and a short production task. No new deck cards.

### B1-V4 — Cidade, viagem e meio ambiente

Unit id: `b1-v4-cidade-viagem-meio-ambiente` · 6 teaching lessons + checkpoint · **135 rows**

- **`b1-v4-1-cidade-territorio-e-vida-urbana` — Cidade, território e vida urbana** · 25 rows  
  *Can-do:* Describe cities, neighbourhoods, territory, and urban life.  
  *Anchors:* ponte, sítio, comunidade, chão, torre.  
  *Ranks:* 1074, 1123, 1141, 1233, 1241, 1269, 1331, 1416, 1433, 1442, 1443, 1488, 1497, 1594, 1628, 1629, 1677, 1709, 1714, 1742, 1771, 1794, 1795, 1946, 1966

- **`b1-v4-2-viagem-transporte-e-rotas` — Viagem, transporte e rotas** · 22 rows  
  *Can-do:* Plan trips and talk about transport, routes, and arrivals.  
  *Anchors:* conduzir, roda, transporte, distância, trás.  
  *Ranks:* 1031, 1097, 1146, 1157, 1217, 1252, 1282, 1418, 1431, 1434, 1440, 1500, 1575, 1627, 1773, 1776, 1790, 1863, 1869, 1916, 1940, 1987

- **`b1-v4-3-natureza-paisagem-e-agricultura` — Natureza, paisagem e agricultura** · 24 rows  
  *Can-do:* Describe landscapes, plants, farming, and the natural world.  
  *Anchors:* ramo, planta, jardim, praia, céu.  
  *Ranks:* 1034, 1080, 1129, 1238, 1243, 1394, 1400, 1458, 1462, 1464, 1467, 1705, 1719, 1745, 1755, 1757, 1770, 1779, 1837, 1843, 1849, 1868, 1902, 1962

- **`b1-v4-4-clima-tempo-e-fenomenos` — Clima, tempo e fenômenos** · 23 rows  
  *Can-do:* Talk about weather, climate, seasons, and natural phenomena.  
  *Anchors:* verão, quente, seco, estação, chuva.  
  *Ranks:* 1103, 1216, 1228, 1274, 1330, 1387, 1388, 1587, 1644, 1876, 1877, 1878, 1879, 1880, 1881, 1882, 1883, 1884, 1885, 1886, 1887, 1888, 1889

- **`b1-v4-5-dias-meses-e-datas` — Dias, meses e datas** · 20 rows  
  *Can-do:* Name the days of the week and the months; talk about dates.  
  *Anchors:* véspera, domingo, segunda-feira, terça-feira, quarta-feira.  
  *Ranks:* 1367, 1368, 1369, 1370, 1371, 1372, 1373, 1374, 1375, 1376, 1377, 1378, 1379, 1380, 1381, 1382, 1383, 1384, 1385, 1386

- **`b1-v4-6-horas-duracao-e-tempo` — Horas, duração e tempo** · 21 rows  
  *Can-do:* Tell time, describe parts of the day, and talk about duration.  
  *Anchors:* data, durar, atraso, intervalo, quotidiano.  
  *Ranks:* 1070, 1113, 1348, 1349, 1351, 1352, 1353, 1358, 1359, 1360, 1361, 1362, 1363, 1364, 1365, 1366, 1389, 1522, 1656, 1691, 1751

- **`b1-v4-7-checkpoint` — Checkpoint: cidade, viagem e meio ambiente** · checkpoint  
  Context: recycles the unit through a silent dialogue, at least two recycled `vocabBatch` blocks, listening, matching, fill/choice, and a short production task. No new deck cards.

### B1-V5 — Relações, emoções e caráter

Unit id: `b1-v5-relacoes-emocoes-carater` · 5 teaching lessons + checkpoint · **125 rows**

- **`b1-v5-1-familia-e-relacoes` — Família e relações** · 25 rows  
  *Can-do:* Talk about family members, couples, and relationships.  
  *Anchors:* avó, o cunhado / a cunhada, tia, noiva, genro.  
  *Ranks:* 1001, 1002, 1003, 1004, 1005, 1006, 1007, 1008, 1009, 1010, 1011, 1012, 1013, 1014, 1015, 1075, 1156, 1163, 1225, 1281, 1436, 1461, 1485, 1610, 1841

- **`b1-v5-2-emocoes-e-sentimentos` — Emoções e sentimentos** · 25 rows  
  *Can-do:* Express feelings, desires, hopes, and emotional states.  
  *Anchors:* preocupar, gosto, desejo, prazer, alma.  
  *Ranks:* 1041, 1203, 1212, 1272, 1278, 1404, 1423, 1429, 1466, 1487, 1602, 1659, 1664, 1667, 1808, 1825, 1855, 1872, 1895, 1909, 1920, 1950, 1957, 1960, 1968

- **`b1-v5-3-carater-e-personalidade` — Caráter e personalidade** · 25 rows  
  *Can-do:* Describe character, personality, attitudes, and behaviour.  
  *Anchors:* responsável, caráter, independente, legal, ativo.  
  *Ranks:* 1063, 1158, 1313, 1324, 1435, 1463, 1509, 1512, 1597, 1618, 1635, 1713, 1727, 1733, 1777, 1780, 1816, 1827, 1831, 1844, 1848, 1861, 1867, 1898, 1926

- **`b1-v5-4-convivencia-e-relacoes-sociais` — Convivência e relações sociais** · 25 rows  
  *Can-do:* Talk about community, social ties, values, and belonging.  
  *Anchors:* membro, ajuda, vizinho, ocasião, colega.  
  *Ranks:* 1202, 1239, 1300, 1301, 1316, 1336, 1346, 1510, 1527, 1600, 1601, 1614, 1620, 1630, 1646, 1653, 1670, 1687, 1706, 1768, 1787, 1829, 1859, 1870, 1871

- **`b1-v5-5-conflitos-sociedade-e-valores` — Conflitos, sociedade e valores** · 25 rows  
  *Can-do:* Discuss conflict, power, society, and cultural roles.  
  *Anchors:* índio, lutar, violência, corte, padre.  
  *Ranks:* 1036, 1091, 1108, 1131, 1137, 1166, 1242, 1322, 1342, 1408, 1432, 1495, 1515, 1590, 1593, 1606, 1645, 1671, 1679, 1686, 1704, 1798, 1856, 1921, 1983

- **`b1-v5-6-checkpoint` — Checkpoint: relações, emoções e caráter** · checkpoint  
  Context: recycles the unit through a silent dialogue, at least two recycled `vocabBatch` blocks, listening, matching, fill/choice, and a short production task. No new deck cards.

### B1-V6 — Verbos de ação, mudança e avaliação

Unit id: `b1-v6-verbos-acao-mudanca-avaliacao` · 5 teaching lessons + checkpoint · **125 rows**

- **`b1-v6-1-verbos-de-acao-cotidiana` — Verbos de ação cotidiana** · 25 rows  
  *Can-do:* Use everyday action verbs for routines and practical tasks.  
  *Anchors:* atender, aplicar, cuidar, completar, pegar.  
  *Ranks:* 1022, 1029, 1051, 1053, 1071, 1082, 1109, 1114, 1148, 1161, 1201, 1211, 1221, 1222, 1237, 1284, 1319, 1345, 1393, 1417, 1454, 1477, 1517, 1608, 1657

- **`b1-v6-2-verbos-de-mudanca-e-transformacao` — Verbos de mudança e transformação** · 25 rows  
  *Can-do:* Use verbs of change, transformation, and cause and effect.  
  *Anchors:* melhorar, afastar, aproximar, refletir, alcançar.  
  *Ranks:* 1019, 1042, 1069, 1105, 1126, 1144, 1165, 1204, 1209, 1256, 1328, 1340, 1579, 1624, 1632, 1638, 1643, 1648, 1669, 1680, 1696, 1716, 1778, 1782, 1791

- **`b1-v6-3-verbos-de-avaliacao-e-comunicacao` — Verbos de avaliação e comunicação** · 25 rows  
  *Can-do:* Use verbs for agreeing, comparing, suggesting, and assessing.  
  *Anchors:* respeitar, concordar, costumar, citar, enfrentar.  
  *Ranks:* 1045, 1086, 1100, 1124, 1153, 1223, 1226, 1229, 1246, 1249, 1251, 1263, 1264, 1295, 1333, 1337, 1343, 1397, 1410, 1424, 1448, 1472, 1491, 1498, 1502

- **`b1-v6-4-verbos-de-influencia-e-conflito` — Verbos de influência e conflito** · 25 rows  
  *Can-do:* Use verbs of influence, defence, opposition, and control.  
  *Anchors:* impor, dispor, exercer, proteger, atribuir.  
  *Ranks:* 1087, 1107, 1112, 1334, 1335, 1476, 1514, 1595, 1598, 1615, 1640, 1642, 1725, 1753, 1763, 1772, 1775, 1799, 1803, 1804, 1815, 1817, 1820, 1992, 2000

- **`b1-v6-5-verbos-formais-e-abstratos` — Verbos formais e abstratos** · 25 rows  
  *Can-do:* Recognise formal and abstract verbs in discussion and writing.  
  *Anchors:* necessitar, prejudicar, resistir, inspirar, reclamar.  
  *Ranks:* 1767, 1769, 1822, 1824, 1840, 1851, 1854, 1891, 1893, 1899, 1901, 1911, 1912, 1922, 1927, 1932, 1941, 1945, 1948, 1951, 1967, 1973, 1976, 1991, 1998

- **`b1-v6-6-checkpoint` — Checkpoint: verbos em ação** · checkpoint  
  Context: recycles the unit through a silent dialogue, at least two recycled `vocabBatch` blocks, listening, matching, fill/choice, and a short production task. No new deck cards.

### B1-V7 — Adjetivos e advérbios de nuance

Unit id: `b1-v7-adjetivos-adverbios-nuance` · 5 teaching lessons + checkpoint · **112 rows**

- **`b1-v7-1-adjetivos-de-descricao-e-qualidade` — Adjetivos de descrição e qualidade** · 25 rows  
  *Can-do:* Describe appearance, texture, size, and physical qualities.  
  *Anchors:* profundo, vermelho, direto, semelhante, amarelo.  
  *Ranks:* 1023, 1032, 1044, 1151, 1152, 1262, 1286, 1468, 1474, 1478, 1479, 1494, 1507, 1574, 1586, 1631, 1712, 1731, 1761, 1818, 1819, 1896, 1943, 1956, 1961

- **`b1-v7-2-adjetivos-de-intensidade-e-grau` — Adjetivos de intensidade e grau** · 25 rows  
  *Can-do:* Express degree, comparison, sufficiency, and intensity.  
  *Anchors:* suficiente, absoluto, determinado, pior, fundamental.  
  *Ranks:* 1068, 1077, 1133, 1162, 1275, 1310, 1327, 1356, 1391, 1490, 1492, 1526, 1588, 1651, 1784, 1842, 1846, 1875, 1904, 1914, 1923, 1928, 1933, 1975, 1993

- **`b1-v7-3-adjetivos-de-avaliacao-e-julgamento` — Adjetivos de avaliação e julgamento** · 19 rows  
  *Can-do:* Judge, evaluate, and qualify people, things, and ideas.  
  *Anchors:* longe, armado, interno, ideal, conhecido.  
  *Ranks:* 1027, 1059, 1089, 1092, 1119, 1154, 1231, 1304, 1355, 1402, 1415, 1444, 1519, 1605, 1650, 1652, 1654, 1699, 1732

- **`b1-v7-4-adjetivos-de-origem-e-relacao` — Adjetivos de origem e relação** · 19 rows  
  *Can-do:* Use nationalities, origins, and relational adjectives.  
  *Anchors:* religioso, exterior, espanhol, alemão, católico.  
  *Ranks:* 1084, 1139, 1213, 1236, 1288, 1292, 1447, 1499, 1596, 1647, 1674, 1720, 1749, 1793, 1800, 1805, 1823, 1989, 1990

- **`b1-v7-5-adverbios-de-modo-tempo-e-intensidade` — Advérbios de modo, tempo e intensidade** · 24 rows  
  *Can-do:* Use adverbs of manner, time, frequency, and intensity precisely.  
  *Anchors:* simplesmente, cedo, novamente, totalmente, rapidamente.  
  *Ranks:* 1142, 1147, 1210, 1265, 1283, 1297, 1396, 1411, 1422, 1460, 1493, 1504, 1523, 1524, 1678, 1703, 1717, 1721, 1747, 1792, 1860, 1862, 1969, 1981

- **`b1-v7-6-checkpoint` — Checkpoint: descrever com nuance** · checkpoint  
  Context: recycles the unit through a silent dialogue, at least two recycled `vocabBatch` blocks, listening, matching, fill/choice, and a short production task. No new deck cards.

### B1-V8 — Conectores, opinião e discurso

Unit id: `b1-v8-conectores-opiniao-discurso` · 4 teaching lessons + checkpoint · **114 rows**

- **`b1-v8-1-conectores-e-marcadores-do-discurso` — Conectores e marcadores do discurso** · 25 rows  
  *Can-do:* Link and organise ideas with connectors and discourse markers.  
  *Anchors:* sujeito, entretanto, abaixo, perante, ligação.  
  *Ranks:* 1040, 1055, 1117, 1149, 1218, 1220, 1398, 1419, 1428, 1505, 1521, 1581, 1637, 1639, 1658, 1675, 1693, 1700, 1734, 1738, 1759, 1835, 1864, 1865, 1910

- **`b1-v8-2-opiniao-argumento-e-debate` — Opinião, argumento e debate** · 29 rows  
  *Can-do:* Give opinions, build arguments, and take part in debates.  
  *Anchors:* pensamento, limite, procura, escolha, oposição.  
  *Ranks:* 1020, 1021, 1060, 1061, 1073, 1079, 1083, 1094, 1199, 1207, 1235, 1309, 1315, 1326, 1525, 1582, 1622, 1697, 1723, 1737, 1741, 1758, 1760, 1765, 1809, 1913, 1954, 1965, 1994

- **`b1-v8-3-sociedade-objetos-e-vida-pratica` — Sociedade, objetos e vida prática** · 29 rows  
  *Can-do:* Use abstract and practical nouns to talk about society and daily life.  
  *Anchors:* estrutura, uso, nota, sonho, cruz.  
  *Ranks:* 1028, 1030, 1057, 1128, 1155, 1164, 1240, 1276, 1317, 1321, 1339, 1730, 1774, 1832, 1838, 1839, 1850, 1918, 1924, 1929, 1937, 1942, 1953, 1955, 1959, 1970, 1977, 1982, 1996

- **`b1-v8-4-verbos-para-argumentar-e-narrar` — Verbos para argumentar, narrar e avaliar** · 31 rows  
  *Can-do:* Use general verbs to narrate, explain, evaluate, and argue.  
  *Anchors:* causar, importar, compor, cobrir, conter.  
  *Ranks:* 1058, 1081, 1099, 1104, 1215, 1289, 1303, 1305, 1306, 1483, 1603, 1661, 1663, 1672, 1676, 1694, 1710, 1739, 1746, 1762, 1797, 1807, 1826, 1830, 1852, 1858, 1873, 1894, 1915, 1936, 1971

- **`b1-v8-5-checkpoint` — Checkpoint: conectar, opinar e argumentar** · checkpoint  
  Context: recycles the unit through a silent dialogue, at least two recycled `vocabBatch` blocks, listening, matching, fill/choice, and a short production task. No new deck cards.

### Checkpoint shape (all eight)

Each checkpoint mirrors the A1/A2 checkpoint pattern: a silent `context` dialogue, at least two recycled `vocabBatch` blocks (`recycle: true`, 5–6 items each, no ranks), and at least four practice steps (`fill`, `choice`, `match`, `listen`, `wordbank`, `type`). No new deck cards.

---

## 5. Conversation unit — `Conversa natural B1`

Unit id: `b1-conversa-natural`, track `conversation`, 4 teaching lessons + 1 review. No deck cards; each lesson has a context dialogue, 3–5 core chunks as `vocab` steps (with `pt`, `en`, `example`, `exampleEn`), register notes, and at least three practice steps. A1/A2 chunks are recycled and extended rather than introduced from scratch.

| Lesson | Focus | Target chunks |
|---|---|---|
| `b1-conv-1-idiomas-e-proverbios` | Common idioms and proverbs; when they sound natural vs. literary | e.g. `dar com a cara na porta`, `deixa pra lá`, `na hora H`, `pôr a mão na massa`, `quem não arrisca não petisca`; register notes for each |
| `b1-conv-2-girias-e-registro` | Brazilian slang with clear register and context labels | e.g. `mó` (muito), `demorou`, `fechou`, `tô ligado`, `na moral`, `bagulho`; recycle `cara`, `Nossa!`, `Que isso!` from A2; note informal-only usage |
| `b1-conv-3-construcoes-e-colocacoes` | Expanded verb constructions and collocations | new: `levar a sério`, `fazer questão de`, `dar conta de`, `cair na real`, `valer a pena`; recycle `dar certo`, `ficar sabendo`, `ter vontade de`, `tomar banho`, `prestar atenção`, `perder tempo` |
| `b1-conv-4-opiniao-hipoteses-e-narrativa` | Extended functional language: hypotheticals, storytelling, explanation, comparison, cause/effect, softened disagreement, clarification | new/extended: `caso...`, `imagine que...`, `de repente`, `depois disso`, `no final...`, `ou seja`, `quer dizer que...`, `por outro lado`, `enquanto isso...`, `por isso`, `portanto`, `devido a...`; softened disagreement and qualified opinions; checking understanding |
| `b1-conv-5-review` | Review | recycle all four lessons in listening, matching, fill/choice, and a short production dialogue |

Register notes to include explicitly:
- Idioms and proverbs are often informal or regional; label where each sounds natural and where it sounds literary or dated.
- Slang is for conversation with friends and peers — not for formal emails, interviews, or first meetings; give the neutral alternative for each slang item.
- `caso...` and `devido a...` are more formal than `se...` and `por isso`; practise softening disagreement (`Não concordo muito...`, `Entendo, mas...`).

---

## 6. Implementation workflow for B1

1. **Deck cleanup pass.** Add the approved B1 `RANK_OVERRIDES` to `scripts/build-deck.mjs`; decide on POS/gender completion and optional article normalization; run `npm run deck`; review `cleanup-log.json`; run `npm run coverage` to confirm A1 and A2 are still 500/500 and B1 is 0/1,000 until the new lessons land.
2. **Existing grammar cards.** None to tag (0 matches in the B1 band). Leave the five B1 grammar units and their existing vocabulary steps unchanged.
3. **Create the eight vocabulary units** under `lib/lessons/` with `unit.ts`, `index.ts`, and lesson files; register them in `lib/lessons/index.ts`, `lib/levels.ts` (`b1Units` after the five grammar units, before the conversation unit), and `lib/unitTheme.ts`.
4. **Author 40 teaching lessons and 8 checkpoints** using the A1/A2 `vocabBatch` / `context` conventions; each new item includes `pt` (exact cleaned deck row), `en`, `partOfSpeech`, `gender` where relevant, and `ranks`. Checkpoints have no new deck cards.
5. **Author `Conversa natural B1`** (4 teaching + 1 review) with no deck ranks.
6. **Audio.** Run `npm run audio` to collect and synthesize new headwords, listen sentences, and conversation examples. Expect ~1,100 new clips / ~12–14 MB; verify manifest count matches spoken phrases.
7. **Validate.** Run `npm run coverage`, `npm run validate`, `npm run typecheck`, `npm run lint`, `npm run build`. Only after all checks pass, add `"B1"` to `completedLevels` and set `currentLevel` to `"B1"` in `data/vocabulary/status.json` (then re-run validation/coverage).
8. **Manual QA.** Check the B1 level page shows three tracks with grammar units first, then Vocabulário em uso B1-V1–V8, then Conversa natural B1; spot-check a vocabulary lesson, each checkpoint type, the conversation lessons, and existing B1 grammar lessons.
9. **Docs and commit.** Update `README.md` counts/roadmap, the progress log in `Project-revamp.md`, and commit and push to `origin main`.

Definition of done is the same as `Project-revamp.md`: 2,000/2,000 cumulative mapped, no unmapped B1 rows, no markup/POS noise in learner text, audio for every new headword and required spoken exercise, existing grammar lessons/progress intact, and all checks passing.

---

## 7. Decisions to confirm before implementation

1. **Approve the 5 / 5 / 5 / 6 / 5 / 5 / 5 / 4 teaching-lesson split** (40 teaching lessons + 8 checkpoints) and the exact rank map in `data/vocabulary/b1-plan.json`.
2. **Approve the unit focus adjustments:** B1-V2 adds “e esporte” (two sports lessons; education, reading and writing share one lesson), B1-V3 adds “e materiais” (two materials/measures lessons), B1-V4 gains two time lessons, and B1-V8 has four teaching lessons.
3. **Approve teaching all 1,000 B1 rows as new cards** (no existing B1 grammar card matches the B1 band).
4. **Approve the cleanup table in section 3**, and decide whether to include the POS/gender completion pass (85 rows) and optional article normalization for ~543 B1 nouns. Also confirm merging the duplicate `ocasião` rows (1301 + 1346) onto one card and treating `plástico` (1169 noun / 1701 adjective) as separate POS cards.
5. **Approve the ~1,100-clip / ~12–14 MB audio estimate** for B1.
