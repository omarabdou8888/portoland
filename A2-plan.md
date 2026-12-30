# A2 Revamp Plan — Draft

**Status:** Implemented on 2026-12-30 — see the verification summary in `Project-revamp.md`.  
**Companion files:** `Project-revamp.md` (source of truth), `data/vocabulary/a2-plan.json` (machine-readable rank map), `data/vocabulary/deck.json` (current cleaned deck).

---

## 1. Scope at a glance

| Item | Plan |
|---|---:|
| A2 band | Ranks **501–1,000** (500 rows) |
| Existing A2 grammar cards to tag | **4 rows** (564 `menor`, 648 `ninguém`, 661 `algo`, 675 `alguém`) |
| New rows to teach in vocabulary lessons | **496** |
| Vocabulary teaching lessons | **24** |
| Vocabulary checkpoints | **4** |
| Conversation unit | **5 lessons** (4 teaching + 1 review) |
| A2 total lessons | **55** = 22 grammar + 28 vocabulary-track + 5 conversation |
| A2 cumulative coverage after completion | **1,000 / 1,000** |
| Estimated new audio | ~600 clips (496 headwords + listen/conversation lines), ~7–8 MB |

Every one of the 500 A2-band ranks is assigned exactly once in this plan. The exact rank map is also in `data/vocabulary/a2-plan.json`; the current deck spelling/meaning applies until the cleanup pass in section 3 is approved and applied.

---

## 2. Changes to the A2 outline in `Project-revamp.md`

The band does not divide evenly into the draft outline, so the following adjustments are proposed:

1. **Lesson split is 6 / 7 / 4 / 7 instead of 6 / 6 / 6 / 6.**  
   `Project-revamp.md` assumed 24 lessons × 20 entries = 480, but the band needs 496 new rows after the 4 existing grammar cards. The plan keeps 24 teaching lessons but distributes the real content:
   - **A2-V1 Trabalho, estudo e profissões:** 6 lessons, 124 rows.
   - **A2-V2 Casa, cidade e serviços:** 7 lessons, 145 rows.
   - **A2-V3 Compras, comida e quantidades:** 4 lessons, 84 rows.
   - **A2-V4 Saúde, viagem e relações:** 7 lessons, 143 rows.

2. **A2-V2 gains one lesson: “Cultura, mídia e lazer.”**  
   Ranks 501–1,000 contain a substantial culture/media cluster (cinema, filme, televisão, revista, instrumento, cantar, espetáculo, personagem, série, etc.). It fits naturally under city life, services, and leisure.

3. **A2-V3 is refocused from “Compras, comida e restaurante” to “Compras, comida e quantidades.”**  
   The A2 band has only three food rows (`891 carne`, `955 leite`, `794 massa`) and essentially no restaurant-specific vocabulary. Restaurant ordering will be practised in `Conversa natural A2` and in the V3 checkpoint, using A1 food vocabulary plus A2 quantity/payment words; it does not need its own deck-vocabulary lesson.

4. **A2-V4 gets a seventh lesson: “Palavras para a vida em sociedade.”**  
   This is the landing place for the remaining high-frequency general verbs and social nouns in the band (e.g. `iniciar`, `dedicar`, `incluir`, `prever`, `reunião`, `crime`, `vitória`). Nothing is dropped to make the counts fit.

5. **Four existing A2 grammar vocabulary cards are tagged instead of retaught.**  
   - `na-rua-compras-3-2`: `menor` → `ranks: [564]`
   - `necessidades-opinioes-4-2`: `ninguém` → `ranks: [648]`, `algo` → `ranks: [661]`, `alguém` → `ranks: [675]`  
   These stay in the grammar track and count toward A2 band coverage, just as the 54 existing A1 cards do.

6. **V2 unit title stays “Casa, cidade e serviços”** in the roadmap, with its description expanded to mention culture and leisure. No existing unit or lesson IDs are renumbered.

---

## 3. Cleanup pass before authoring

These A2-band rows still have errors or misleading glosses. Each fix should be a `RANK_OVERRIDES` entry in `scripts/build-deck.mjs`, followed by `npm run deck` so `deck.json` and `cleanup-log.json` stay deterministic. Lesson items must use the cleaned Portuguese exactly, because the validator requires an exact match to the deck row.

| Rank | Current | Proposed | Reason |
|---:|---|---|---|
| 503 | `a costa` — coast, back (anatomy) | `a costa` — coast | Back (anatomy) is `as costas`; simplify to the travel sense used in A2. |
| 529 | `o principio` | `o princípio` — start, beginning; principle | Missing accent. |
| 545 | `entanto` — however, even though | `no entanto` — however | `entanto` is not used alone; teach the real connector. |
| 562 | `a reposta` | `a resposta` — response, answer | Typo. |
| 590 | `o espirito` | `o espírito` — spirit | Missing accent. |
| 602 | `tu` — you (singular) | `tu` — you (informal, regional) | Add pronoun POS and a register note (Brazilian regional usage). |
| 626 | `a calças` — trousers | `as calças` — trousers, pants | Plural article; structured article `as`, gender `f`. |
| 631 | `a camisola` — sweater (PT) Nightgown (BR) | `a camisola` — nightgown (BR); sweater (PT) | Lead with the Brazilian meaning; add a regional-usage note. |
| 646 | `cerca` — about, near, close by | `cerca de` — about, approximately | `cerca` alone is “fence”; the quantity phrase is `cerca de`. |
| 654 | `o televisão` | `a televisão` — television | Wrong gender/article. |
| 727 | `diante` — from then on, in front of | `diante` — in front of (diante de) | “From then on” belongs to `daí em diante`. |
| 758 | `metro` — meter, subway | `o metro` — meter (subway = `o metrô`) | Distinguish `metro` (meter) from `metrô` (subway). |
| 781 | `personagem` — character (literature) | `personagem` — character (in a story, film, etc.) | Add noun POS and `m/f` gender; clarify the gloss. |
| 857 | `caminhão` — lorry | `caminhão` — truck | Use US English consistently. |
| 858 | `foguete` — rocket, fast train | `foguete` — rocket | “Fast train” is not the standard Brazilian sense (`trem-bala`). |
| 860 | `ônibus` — Bus (BP) | `ônibus` — bus | Remove raw regional marker; set noun POS/gender. |
| 865 | `bonde` — tram (BP) | `bonde` — tram, streetcar (BR) | Normalize the Brazilian marker. |
| 888 | `vale` — valley, receipt | `vale` — voucher (BR); valley | In Brazil a `vale` is a voucher/allowance; “receipt” is `recibo`. |
| 935 | `dado` — datum, given | `dado` — data point; given | Natural English; add noun/adjective POS. |
| 937 | `torno` — turn, surroundings | `em torno de` — around | Teach the phrase learners actually use in the directions lesson. |
| 974 | `vento` — window | `vento` — wind | Mistranslation; “window” is `janela`. |
| 986 | `familiar` — relating to the family, family member | `familiar` — family (adjective); family member | Add adjective/noun POS. |
| 992 | `filho` — son, children | `filho` — son | Plural `filhos` = children. |
| 993 | `pai` — father, parents | `pai` — father | Plural `pais` = parents. |
| 995 | `neto` — grandson, grandchildren | `neto` — grandson | Plural `netos` = grandchildren. |

Additional cleanup batch (proposed, not yet applied):

- **POS/gender completion:** 103 A2-band rows currently have an empty `partOfSpeech` (many verbs, adjectives, adverbs, numbers, pronouns and a few nouns). Classify them in the deck override pass and mirror the POS/gender in lesson items.
- **Article normalization (optional, recommended):** ~175 A2 nouns currently have no article in `portuguese` (e.g. `informação`, `dificuldade`, `máquina`, `trabalhador`). Prefix the definite article (`a informação`, `a dificuldade`, `a máquina`, `o trabalhador`) using the existing gender metadata, so vocabulary cards display gender-bearing nouns consistently. Handle ambiguous rows explicitly (`capital` → `a capital` for the city sense; `polícia` → `a polícia`; `viajante` → `o/a viajante` or keep without article with `m/f`).

A1 rows are not touched by this pass; re-run `npm run coverage` afterward to confirm A1 remains 500/500 and A2 remains 0/500 until the new lessons land.

---

## 4. A2 vocabulary track — exact lesson map

Each teaching lesson follows the A1 vocabulary-lesson template: one silent `context` opening, 4–5 compact new-word `vocabBatch` blocks (5–6 items each), 3–4 practice steps (`fill`, `choice`, `match`, `listen`, `wordbank`, `type`), one recycled `vocabBatch` (`recycle: true`), and a short “use it” production step. Every new item has a headword audio clip.

### A2-V1 — Trabalho, estudo e profissões

Unit id: `a2-v1-trabalho-estudo-profissoes` · 6 teaching lessons + checkpoint · **124 rows**

- **`a2-v1-1-estudo-e-universidade` — Estudo e universidade** · 21 rows  
  *Can-do:* talk about courses, subjects, research, and university life.  
  *Anchors:* o curso, o conhecimento, o estudo, a educação, aprender, a universidade.  
  *Ranks:* 507, 528, 552, 561, 562, 595, 653, 681, 682, 683, 686, 690, 693, 706, 715, 745, 785, 786, 803, 905, 944

- **`a2-v1-2-sala-de-aula-e-aprendizagem` — Sala de aula e aprendizagem** · 20 rows  
  *Can-do:* understand and use everyday classroom and study vocabulary.  
  *Anchors:* a prova, a memória, a tarefa, a pergunta, repetir, concluir.  
  *Ranks:* 529, 584, 694, 722, 764, 765, 810, 871, 877, 881, 882, 890, 935, 950, 954, 962, 970, 975, 977, 979

- **`a2-v1-3-profissoes-e-cargos` — Profissões e cargos** · 21 rows  
  *Can-do:* talk about what people do for work and the roles they have.  
  *Anchors:* o médico, o diretor, o trabalhador, o escritor, a polícia, o emprego, o cargo, o chefe.  
  *Ranks:* 514, 527, 531, 540, 644, 695, 696, 710, 740, 743, 770, 775, 822, 823, 835, 837, 906, 981, 982, 983, 985

- **`a2-v1-4-empresa-carreira-e-economia` — Empresa, carreira e economia** · 21 rows  
  *Can-do:* describe a company, a project, and basic economic ideas.  
  *Anchors:* a experiência, a decisão, a informação, o resultado, a economia, a indústria, a organização.  
  *Ranks:* 523, 539, 541, 601, 609, 671, 698, 707, 774, 779, 791, 793, 795, 807, 825, 873, 886, 887, 907, 971, 980

- **`a2-v1-5-verbos-do-trabalho-e-da-criacao` — Verbos do trabalho e da criação** · 21 rows  
  *Can-do:* use verbs like aceitar, produzir, decidir, construir, garantir, and desenvolver at work.  
  *Anchors:* aceitar, lançar, produzir, decidir, construir, garantir, desenvolver, reduzir.  
  *Ranks:* 505, 516, 525, 526, 534, 557, 575, 587, 600, 700, 712, 717, 726, 732, 735, 739, 790, 799, 808, 815, 899

- **`a2-v1-6-comunicacao-e-vida-profissional` — Comunicação e vida profissional** · 20 rows  
  *Can-do:* use words for messages, opinions, published work, and cultural life.  
  *Anchors:* responder, compreender, publicar, a opinião, a comunicação, o conto, o título, histórico.  
  *Ranks:* 555, 569, 605, 610, 613, 655, 666, 672, 751, 673, 812, 659, 668, 946, 903, 537, 581, 688, 878, 939

- **`a2-v1-7-checkpoint` — Checkpoint: trabalho, estudo e profissões** · checkpoint  
  Context: first week at a new job / team meeting. Recycles the unit through listening, matching, fill/choice, and a short production dialogue. No new deck cards.

### A2-V2 — Casa, cidade e serviços

Unit id: `a2-v2-casa-cidade-servicos` · 7 teaching lessons + checkpoint · **145 rows**

- **`a2-v2-1-casa-objetos-e-materiais` — Casa, objetos e materiais** · 20 rows  
  *Can-do:* describe a home, everyday objects, materials, and basic technology.  
  *Anchors:* a porta, o quarto, a sala, o lar, a madeira, o ferro, a máquina, o sistema, o objeto.  
  *Ranks:* 553, 669, 896, 989, 720, 742, 643, 730, 591, 611, 915, 759, 709, 519, 577, 674, 511, 817, 583, 588

- **`a2-v2-2-cidade-servicos-e-cidadania` — Cidade, serviços e cidadania** · 21 rows  
  *Can-do:* talk about cities, public services, and basic civic life.  
  *Anchors:* a capital, a população, a eleição, a segurança, a justiça, a liberdade, o clube.  
  *Ranks:* 512, 538, 543, 556, 559, 662, 689, 704, 705, 728, 729, 800, 806, 814, 894, 900, 902, 914, 917, 967, 973

- **`a2-v2-3-direcoes-mapa-e-localizacao` — Direções, mapa e localização** · 21 rows  
  *Can-do:* ask for and give directions, read a map, and locate places.  
  *Anchors:* o passo, a direção, o norte, o sul, a esquerda, o mapa, a avenida, a entrada, a saída, o destino.  
  *Ranks:* 501, 502, 509, 517, 565, 608, 660, 670, 727, 766, 777, 937, 831, 832, 762, 768, 910, 976, 846, 838, 827

- **`a2-v2-4-verbos-do-dia-a-dia` — Verbos do dia a dia** · 21 rows  
  *Can-do:* use everyday verbs like tirar, fechar, levantar, preparar, cortar, juntar, and faltar.  
  *Anchors:* tirar, fechar, levantar, preparar, cortar, juntar, faltar, funcionar.  
  *Ranks:* 510, 582, 604, 657, 663, 680, 716, 731, 733, 738, 750, 754, 755, 756, 761, 778, 783, 784, 801, 813, 904

- **`a2-v2-5-palavras-para-descrever-e-comparar` — Palavras para descrever e comparar** · 21 rows  
  *Can-do:* describe and compare people, things, and situations.  
  *Anchors:* natural, comum, especial, igual, enorme, rápido, fácil, atual, moderno, curto.  
  *Ranks:* 508, 536, 542, 544, 546, 551, 563, 580, 586, 645, 649, 650, 678, 687, 692, 719, 721, 723, 724, 763, 798

- **`a2-v2-6-palavras-para-conectar-e-explicar` — Palavras para conectar e explicar** · 20 rows  
  *Can-do:* connect ideas and explain reasons with connectors and abstract nouns.  
  *Anchors:* portanto, o aspecto, a importância, o efeito, após, a mudança, porém, inclusive, aliás.  
  *Ranks:* 504, 515, 535, 573, 579, 592, 593, 597, 603, 667, 684, 737, 744, 788, 796, 818, 820, 874, 895, 943

- **`a2-v2-7-cultura-midia-e-lazer` — Cultura, mídia e lazer** · 21 rows  
  *Can-do:* talk about films, TV, music, books, and cultural life.  
  *Anchors:* a cultura, o cinema, o filme, a televisão, a revista, o instrumento, cantar, o espetáculo, o personagem.  
  *Ranks:* 549, 567, 589, 641, 642, 654, 658, 677, 685, 749, 760, 767, 776, 781, 804, 811, 866, 916, 933, 964, 984

- **`a2-v2-8-checkpoint` — Checkpoint: cidade, serviços e cultura** · checkpoint  
  Context: a day out in the city centre — asking for directions, finding a service, then choosing something to do in the evening. No new deck cards.

### A2-V3 — Compras, comida e quantidades

Unit id: `a2-v3-compras-comida-quantidades` · 4 teaching lessons + checkpoint · **84 rows**

- **`a2-v3-1-roupas-e-acessorios` — Roupas e acessórios** · 22 rows  
  *Can-do:* name clothes, shoes, and accessories and describe what someone is wearing.  
  *Anchors:* o vestuário, o traje, o vestido, a camisa, as calças, a saia, o casaco, o sapato, o chapéu, a luva.  
  *Ranks:* 615, 616, 617, 618, 619, 620, 621, 622, 623, 624, 625, 626, 627, 628, 629, 630, 632, 633, 634, 635, 638, 639

- **`a2-v3-2-cores-tamanho-e-descricoes` — Cores, tamanho e descrições** · 20 rows  
  *Can-do:* describe color, size, and the quality of clothes and products.  
  *Anchors:* a camisola, a gravata, o cinto, o tamanho, a cor, verde, preto, belo, moderno, largo.  
  *Ranks:* 631, 636, 637, 614, 566, 570, 679, 898, 826, 876, 883, 897, 824, 816, 870, 880, 923, 925, 929, 960

- **`a2-v3-3-compras-precos-e-pagamento` — Compras, preços e pagamento** · 21 rows  
  *Can-do:* shop for clothes and gifts, ask prices, and talk about payment.  
  *Anchors:* o preço, comprar, vender, o presente, o produto, o comércio, a venda, a moeda, o vale, o estilo.  
  *Ranks:* 521, 550, 558, 596, 599, 656, 701, 702, 711, 734, 736, 753, 773, 875, 884, 888, 912, 978, 708, 714, 913

- **`a2-v3-4-comida-numeros-e-quantidades` — Comida, números e quantidades** · 21 rows  
  *Can-do:* talk about food, counts, quantities, and simple measurements.  
  *Anchors:* o leite, a carne, a massa, dez, oito, sete, vinte, trinta, milhão, o metro, cerca de, a maioria.  
  *Ranks:* 513, 524, 554, 571, 585, 598, 646, 665, 746, 758, 772, 792, 802, 809, 928, 947, 958, 966, 891, 955, 794

- **`a2-v3-5-checkpoint` — Checkpoint: compras, comida e quantidades** · checkpoint  
  Context: shopping for an outfit and then buying groceries. Recycles prices, colors, sizes, quantities, and polite requests. No new deck cards.

### A2-V4 — Saúde, viagem e relações

Unit id: `a2-v4-saude-viagem-relacoes` · 7 teaching lessons + checkpoint · **143 rows**

- **`a2-v4-1-saude-corpo-e-bem-estar` — Saúde, corpo e bem-estar** · 20 rows  
  *Can-do:* talk about health, symptoms, medical visits, and how you feel.  
  *Anchors:* a saúde, sofrer, a doença, doente, o hospital, grave, a operação, o peso, a idade, o medo.  
  *Ranks:* 533, 548, 572, 576, 590, 691, 713, 725, 769, 789, 867, 909, 919, 926, 953, 963, 522, 568, 936, 956

- **`a2-v4-2-emocoes-desejos-e-intencoes` — Emoções, desejos e intenções** · 20 rows  
  *Can-do:* express feelings, preferences, intentions, and abstract ideas.  
  *Anchors:* gostar, o amor, preferir, desejar, o sentimento, a atitude, o objetivo, a intenção, imaginar, admitir.  
  *Ranks:* 547, 652, 664, 676, 872, 879, 893, 918, 771, 780, 782, 885, 892, 901, 911, 924, 931, 934, 940, 945

- **`a2-v4-3-familia-e-relacoes` — Família e relações** · 20 rows  
  *Can-do:* talk about family members, marriage, and relationships.  
  *Anchors:* o filho, o pai, a irmã, o neto, o parente, a esposa, o tio, o avô, o sobrinho, o casamento, o divórcio, a adoção.  
  *Ranks:* 606, 647, 699, 821, 868, 922, 986, 987, 988, 990, 991, 992, 993, 994, 995, 996, 997, 998, 999, 1000

- **`a2-v4-4-meios-de-transporte` — Meios de transporte** · 21 rows  
  *Can-do:* name vehicles and talk about how people get around.  
  *Anchors:* o carro, o automóvel, o avião, o navio, o barco, o trem, o caminhão, a bicicleta, o ônibus, o táxi, dirigir, andar, correr.  
  *Ranks:* 578, 851, 852, 853, 854, 855, 856, 857, 858, 859, 860, 861, 862, 863, 864, 865, 640, 518, 520, 757, 829

- **`a2-v4-5-viagem-aeroporto-e-rotas` — Viagem, aeroporto e rotas** · 21 rows  
  *Can-do:* plan a trip and talk about airports, routes, and travel.  
  *Anchors:* a viagem, o porto, o voo, o aeroporto, a pista, o trânsito, a estrada, a navegação, o viajante, viajar.  
  *Ranks:* 503, 506, 530, 574, 703, 741, 787, 828, 830, 833, 834, 836, 839, 840, 841, 842, 843, 844, 845, 847, 848

- **`a2-v4-6-movimento-natureza-e-tempo` — Movimento, natureza e tempo** · 20 rows  
  *Can-do:* talk about movement, weather, nature, and time in everyday stories.  
  *Anchors:* fugir, subir, viajar, a natureza, o sol, a árvore, a ilha, o vento, frio, a manhã, o minuto, juntar, abandonar, vencer.  
  *Ranks:* 747, 797, 889, 972, 594, 752, 819, 932, 957, 974, 949, 849, 850, 908, 965, 938, 930, 951, 959, 961

- **`a2-v4-7-palavras-para-a-vida-em-sociedade` — Palavras para a vida em sociedade** · 21 rows  
  *Can-do:* use general verbs and social vocabulary to talk about plans, meetings, and everyday life.  
  *Anchors:* a senhora, tu, o contato, o motivo, o favor, a reunião, o crime, a vitória, iniciar, dedicar, incluir, prever, notar, julgar.  
  *Ranks:* 532, 545, 560, 602, 607, 612, 651, 697, 718, 748, 805, 869, 920, 921, 927, 941, 942, 948, 952, 968, 969

- **`a2-v4-8-checkpoint` — Checkpoint: saúde, viagem e relações** · checkpoint  
  Context: a family trip — one person feels unwell, the group checks travel details, and they talk about family plans. Recycles health, family, and travel vocabulary. No new deck cards.

### Checkpoint shape (all four)

Each checkpoint mirrors the A1 checkpoint pattern: a silent `context` dialogue, at least two recycled `vocabBatch` blocks (`recycle: true`, 5–6 items each, no ranks), and at least four practice steps (`fill`, `choice`, `match`, `listen`, `wordbank`, `type`). No new deck cards.

---

## 5. Conversation unit — `Conversa natural A2`

Unit id: `a2-conversa-natural`, track `conversation`, 4 teaching lessons + 1 review. No deck cards; each lesson has context dialogue, 3–5 core chunks as `vocab` steps (with `pt`, `en`, `example`, `exampleEn`), register notes, and at least three practice steps. A1 chunks are recycled rather than introduced from scratch.

| Lesson | Focus | Target chunks |
|---|---|---|
| `a2-conv-1-construcoes-do-dia-a-dia` | Verb constructions and collocations | `dar certo`, `ficar sabendo`, `ter vontade de`, `tomar banho`, `prestar atenção`, `perder tempo` |
| `a2-conv-2-na-verdade-nem-acredito` | Fillers, reactions, and first Brazilian slang with register notes | `na verdade`, `Nem acredito!`, `Nossa!`, `Que isso!`, `Cara`; recycle `tipo`, `então`, `assim` |
| `a2-conv-3-concordar-discordar-explicar` | Qualified disagreement, clarification, explanation, comparison | `Não concordo muito...`, `O que você quer dizer?`, `Ou seja`, `quer dizer que...`, `Por outro lado`, `enquanto isso...` |
| `a2-conv-4-contando-e-imaginando` | Cause/effect, storytelling, and hypotheticals (expanding A1) | new: `portanto`, `devido a...`, `depois disso`; recycle and extend `Por isso`, `De repente`, `No final...`, `E se...?` |
| `a2-conv-5-review` | Review | recycle all four lessons in listening, matching, fill/choice, and a short production dialogue |

Register notes to include explicitly:
- `Cara`, `Nossa!`, `Que isso!` are informal; fine with friends and classmates, not in formal emails.
- `na verdade` often softens a correction; compare with `tipo` and `assim` from A1.
- `Não concordo muito...` is softer than `Discordo`; `O que você quer dizer?` repairs misunderstandings politely.

---

## 6. Implementation workflow for A2

1. **Deck cleanup pass.** Add the approved A2 `RANK_OVERRIDES` to `scripts/build-deck.mjs`; decide on POS/gender completion and optional article normalization; run `npm run deck`; review `cleanup-log.json`; run `npm run coverage` to confirm A1 is still 500/500.
2. **Tag existing A2 grammar cards.** Add `ranks` to the four existing `vocab` steps listed in section 2.
3. **Create the four vocabulary units** under `lib/lessons/` with `unit.ts`, `index.ts`, and lesson files; register them in `lib/lessons/index.ts`, `lib/levels.ts` (`a2Units` after the four grammar units, before conversation), and `lib/unitTheme.ts`.
4. **Author vocabulary lessons and checkpoints** using the A1 `vocabBatch` / `context` conventions; each new item includes `pt` (exact cleaned deck row), `en`, `partOfSpeech`, `gender` where relevant, and `ranks`.
5. **Author `Conversa natural A2`** (4 teaching + 1 review) with no deck ranks.
6. **Audio.** Run `npm run audio` to collect and synthesize new headwords, listen sentences, and conversation examples. Expect ~600 new clips / ~7–8 MB; verify manifest count matches spoken phrases.
7. **Validate.** Run `npm run coverage`, `npm run validate`, `npm run typecheck`, `npm run lint`, `npm run build`. Only after all checks pass, add `"A2"` to `completedLevels` in `data/vocabulary/status.json` (then re-run validation/coverage).
8. **Manual QA.** Check A2 level page shows three tracks with grammar units first, then Vocabulário em uso A2-V1–V4, then Conversa natural A2; spot-check a V1 lesson, each checkpoint type, and a conversation lesson in the browser.
9. **Docs and commit.** Update `README.md` counts/roadmap, the progress log in `Project-revamp.md`, and commit.

Definition of done is the same as `Project-revamp.md`: 1,000/1,000 cumulative mapped, no unmapped A2 rows, no markup/POS noise in learner text, audio for every new headword and required spoken exercise, existing grammar lessons/progress intact, and all checks passing.

---

## 7. Decisions to confirm before implementation

1. **Approve the 6 / 7 / 4 / 7 lesson split** (24 teaching lessons + 4 checkpoints) and the exact rank map in `data/vocabulary/a2-plan.json`.
2. **Approve adding “Cultura, mídia e lazer” as the seventh A2-V2 lesson** and refocusing A2-V3 as “Compras, comida e quantidades” (restaurant practice moves to conversation/checkpoint).
3. **Approve the cleanup table in section 3**, and decide whether to include the optional article normalization for ~175 A2 nouns and the POS/gender completion pass.
4. **Approve tagging the 4 existing A2 grammar cards** instead of creating new cards for those ranks.
5. **Approve the ~600-clip / ~7–8 MB audio estimate** for A2.
