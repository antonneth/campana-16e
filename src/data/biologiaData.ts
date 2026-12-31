import { SubjectConfig } from '../types/campaign';

export function buildBiologiaSubject(): SubjectConfig {
  return {
    subjectId: 'biologia',
    subjectName: 'Biología',
    shortCode: 'BIO',
    priorityLabel: 'MEDIA',
    studyMode: 'chill_reading',
    generalInfo:
      '14 presentaciones oficiales URV (Moodle) divididas en 3 bloques: **Parte I** (Origen de la vida, Procariotas, Evolución, Biodiversidad y Virus), **Parte II** (Botánica y Ecología) y **Parte III** (Histología y Zoología Animal).\nExamen: **18 ene (08:00)** — **ÚNICA CONVOCATORIA** (aprobar a la primera y cerrar).',
    doctrineNote: 'Modo Chill: lectura serena y resúmenes de alta densidad sin cronómetro de 15m.',
    calendarRuleNote: '2–3 bloques por semana solo hasta el 18 ene.',
    weight: 14,
    firstExamDate: '2027-01-18',
    onlyFirstCall: true,
    requiresMandatoryBriefing: false,
    accentHex: '#EC4899',
    formulaSheet: [],
    bookChapters: [
      // =========================================================================
      // PART I: ORIGIN, EVOLUTION, PROKARYOTES & VIRUSES
      // =========================================================================
      {
        id: 'bio-p1-1',
        title: 'Part I · 1. Origin of Life & Evolutionary Classification',
        status: 'pending',
        notes: `### Early Earth & Origin of Organic Molecules
- **Stromatolites (~3,500 Mya):** Layered sedimentary structures built by filamentous cyanobacteria trapping sediment — earliest fossil evidence of ancient microorganisms.
- **Early energy sources:** Solar UV radiation, volcanic heat, natural radioactivity, electric discharges.
- **Early atmosphere:** Simple inorganic molecules ($\\text{CO}_2, \\text{H}_2\\text{O}, \\text{H}_2, \\text{NH}_3$). Life is built on **reduced organic molecules** (proteins, sugars, lipids).
- **Reduction of $\\text{CO}_2$** into simple organics (formate, formaldehyde) is **endergonic** (requires energy input, stored in chemical bonds).

### 3 Theories on the Origin of Life
1. **Panspermia:** Life (or organic precursors) arrived from space via comets/meteorites.
2. **Primordial Soup** (classical 20th-century model):
   - **Miller & Urey (1953):** Simulated early Earth gases + electric sparks $\\to$ amino acids (**glycine, alanine**).
   - **Joan Oró (1959):** Synthesized **adenine** from hydrogen cyanide ($\\text{HCN}$).
3. **Iron-Sulfur World (Günter Wächtershäuser):** Life originated at deep-sea hydrothermal vents, powered by chemical energy rather than sunlight ($\\text{H}_2\\text{S} + \\text{FeS} + \\text{CO} \\to$ amino acids, peptides, sugars, bases $+ \\text{PO}_4^{3-} \\to \\text{AMP/ATP} \\to \\text{RNA}$).
   - *Black smokers (1977):* Problem — too hot and very little $\\text{CO}$ ($\\text{CO}_2$ is too stable to reduce easily).
   - *Alkaline hydrothermal vents (2000):* Moderate temperature (~60 °C), porous rocky microcavities rich in $\\text{H}_2$ and $\\text{CO}_2$. A **natural pH / proton gradient** between alkaline vent fluids and acidic seawater drives $\\text{CO}_2$ reduction inside inorganic compartments (early protocells).

### What Is Life? Universal Molecular Signatures
- **Key definitions:** Autonomous self-constructing system capable of open-ended evolution (Ruiz-Mirazo); system with **inheritance + metabolism** (Ayala); an **emergent property** requiring continuous flows of matter and energy.
- **Universal molecular traits (shared since LUCA — Last Universal Common Ancestor):**
  - Only **D-sugars** and **L-amino acids**; only **20 amino acids** out of ~500 in nature.
  - **DNA genome** and **universal genetic code**; conserved core metabolic pathways.
  - **Plasma membrane** boundary defining individuality.
  - **Universal energy pattern:** Redox reactions $\\to$ **proton gradient** across a membrane $\\to$ **ATP synthase** $\\to$ **ATP** (universal energy currency; human cell ~10 million ATP/s, *E. coli* ~50 billion ATP/division).

### Natural Selection & Taxonomic Hierarchy
- **Natural selection:** Non-random, environment-driven differential survival and reproduction of individuals with favorable alleles. Accumulated divergence leads to **speciation**.
- **Taxonomic hierarchy (broad $\\to$ specific):** Domain $\\to$ Kingdom $\\to$ Phylum / Division $\\to$ Class $\\to$ Order $\\to$ Family $\\to$ Genus $\\to$ Species ($\to$ Subspecies).
  - *Examples:* Dog (*Canis lupus familiaris* — Eukarya, Animalia, Chordata, Mammalia, Carnivora, Canidae); Olive tree (*Olea europaea* — Plantae, Magnoliophyta, Magnoliopsida, Lamiales, Oleaceae); Tiger (*Panthera tigris* — Felidae).`,
      },
      {
        id: 'bio-p1-2',
        title: 'Part I · 2. Prokaryotes: Archaea, Bacteria & Microbial Genetics',
        status: 'pending',
        notes: `### Three-Domain System (Carl Woese, 1990)
- **"Prokaryote"** has **no taxonomic value** — encompasses two distinct domains based on **rRNA** (evolutionary chronometer): **Bacteria** and **Archaea** (plus **Eukarya**).
- **Archaea:** Considered the oldest organisms; unicellular, no nucleus/organelles, **cell wall lacks peptidoglycan**, distinct biochemistry and RNA markers. Often **extremophiles**:
  - *Methanogens:* $\\text{H}_2 + \\text{CO}_2 \\to \\text{CH}_4$ (wetlands).
  - *Halophiles:* Require very high salt concentrations.
  - *Thermoacidophiles:* Thrive in hot, acidic, sulfur-rich habitats.
- **Bacteria (eubacteria):** Most known prokaryotes. Typical size **0.5–5 µm**; shapes: **coccus** (spheres), **bacillus** (rods), **spirillum** (spirals).
  - *Beneficial roles:* $\\text{N}_2$-fixing root bacteria in legumes, cellulose digestion in ruminant rumen, vitamin synthesis in human colon, food fermentation (cheese/dairy), antibiotics, enzymes, recombinant pharmaceuticals (insulin).

### Cell Wall, Gram Staining & Surface Structures
- **Cell wall:** Rigid layer outside plasma membrane preventing **osmotic lysis**.
- **Peptidoglycan (murein):** Mesh of alternating **NAG** (*N*-acetylglucosamine) and **NAM** (*N*-acetylmuramic acid) cross-linked by short peptides (tri-, tetra-, or pentapeptides).
- **Gram-positive vs. Gram-negative (Hans Christian Gram, 1884):**
  - *Gram-positive:* Thick peptidoglycan layer + **teichoic / lipoteichoic acids** (polyol phosphates adding rigidity; lipoteichoic anchored to membrane, wall-teichoic bound to peptidoglycan). **No outer membrane** $\\to$ **more susceptible** to penicillins & cephalosporins (which block peptide cross-linking).
  - *Gram-negative:* Thin peptidoglycan + **outer LPS (lipopolysaccharide) membrane** $\\to$ blocks penicillin/cephalosporin access.
- **Surface & internal structures:**
  - **Capsule:** Adherence to hosts/surfaces, protection from phagocytosis & antimicrobials, prevents desiccation, carbohydrate reserve (dextrans).
  - **Flagella** (locomotion), **Fimbriae & Pili** (adherence / conjugation).
  - **Inclusion bodies (storage granules):** Glycogen (glucose), polyphosphate / volutin (metachromatic), **PHB** (poly-$\\beta$-hydroxybutyrate, C & energy), sulfur globules (in $\\text{H}_2\\text{S}$-rich environments).

### Binary Fission, Bacterial Genomes & Horizontal Gene Transfer
- **Binary fission:** Cell splits into two progeny cells, each with a copy of the chromosome.
- **Bacterial genome:** Single **circular dsDNA** chromosome in the **nucleoid** (no histones), bidirectional replication, **85–95% coding**, **no introns**, functionally related genes co-transcribed in **operons**, 20–70% GC.
- **Plasmids:** Small independent circular dsDNA (<30 genes), non-essential for basic survival, confer special traits (antibiotic resistance, unique metabolism, bacteriocins). Example: *Borrelia burgdorferi* has 17 plasmids.
- **Genotypic variation mechanisms:**
  1. **Point mutations:** Substitution, addition, deletion $\\to$ *silent*, *missense*, or *nonsense*.
  2. **Mobile Genetic Elements (MGE).**
  3. **Horizontal Gene Transfer (HGT):**
     - **Conjugation:** Cell-to-cell contact via **sex pilus** encoded by **F plasmid** (donor $\\to$ recipient becomes donor; **Hfr strain** mobilizes chromosomal DNA).
     - **Transformation:** Uptake of free environmental DNA by genetically **competent** cells.
     - **Transduction:** Transfer of bacterial DNA via a **bacteriophage**.
  - *Fate of incoming DNA:* Degradation, autonomous replication (plasmid), or integration by **homologous recombination**.

### Microbial Metabolism (4 Nutritional Types)
| Type | Energy Source | Carbon Source | Metabolic Pathways |
| :--- | :--- | :--- | :--- |
| **Photoautotrophs** | Sunlight | Inorganic ($\\text{CO}_2$) | Oxygenic or anoxygenic photosynthesis |
| **Photoheterotrophs** | Sunlight | Organic | Photosynthetic metabolism (organic C) |
| **Chemoautotrophs** | Oxidation of inorganic compounds | Inorganic ($\\text{CO}_2$) | Respiratory metabolism |
| **Chemoheterotrophs** | Oxidation of organic compounds | Organic | Respiratory metabolism or fermentation |`,
      },
      {
        id: 'bio-p1-3',
        title: 'Part I · 3. Evolution: Theories, Evidence & Mechanisms',
        status: 'pending',
        notes: `### Historical Theories of Evolution: Lamarck vs. Darwin
- **Lamarck's Theory (Use and Disuse & Inheritance of Acquired Traits):**
  - Recognized that species change over time as adaptations to the environment.
  - **Law of Use and Disuse:** Organs used frequently develop/strengthen; unused organs weaken/disappear during an organism's **lifetime**.
  - Claimed these **acquired traits** are passed to offspring (later disproven by genetics).
- **Darwin's Theory (Descent with Modification by Natural Selection):**
  - Modern organisms descended from ancient ancestors through slow, gradual accumulation of heritable adaptations.
  - **Natural selection:** Individuals with heritable variations better suited to their environment survive and reproduce more successfully, shifting allele frequencies in the **population** across generations.

### Evidences of Evolution
- **Anatomical & Fossil Evidence:**
  - *Homologous structures:* Shared ancestry, different functions (divergent evolution).
  - *Analogous structures:* Similar function, different evolutionary origin (convergent evolution).
  - *Vestigial structures:* Reduced remnants of organs functional in ancestors.
- **Embryology:** Shared developmental stages across related taxa reflect common ancestry.
- **Molecular Tools:**
  - **Protein sequence comparisons** and **DNA / RNA sequence comparisons** — the most direct quantitative measure of evolutionary relatedness (universal genetic code and conserved genes).

### Mechanisms Driving Evolution
1. **Mutation:** Ultimate source of new genetic variation (random).
2. **Recombination & Horizontal Gene Transfer (HGT):** Reshuffling and acquisition of genetic combinations.
3. **Genetic Drift:** Random fluctuations in allele frequencies (especially strong in small populations; chance-driven).
4. **Natural Selection:** Non-random adaptive filtering by the environment.
5. **Migration (Gene Flow) or Isolation:** Movement of alleles between populations, or restriction of gene flow enabling divergence.`,
      },
      {
        id: 'bio-p1-4',
        title: 'Part I · 4. Biodiversity, Speciation & Phylogenetic Trees',
        status: 'pending',
        notes: `### Speciation: How New Species Arise
- **Biodiversity = Evolutionary mechanisms + Speciation.**
- **Speciation** occurs when a subgroup within a species diverges genetically and phenotypically until it can no longer interbreed with the original population.

| Mode of Speciation | Geographic Context | Mechanism |
| :--- | :--- | :--- |
| **Allopatric** | Geographic barrier splits population | Physical isolation stops gene flow; isolated groups diverge independently |
| **Peripatric** | Geographic isolation with a **much smaller** peripheral group | Strong genetic drift (founder effect) + selection in small isolated population |
| **Sympatric** | **Same** geographic location | Reproductive isolation evolves without physical barriers (ecological/behavioral/genetic split) |
| **Parapatric** | **Continuous** range, no extrinsic barrier | Non-random mating (individuals mate mostly with immediate geographic neighbors) $\\to$ **hybrid zones** |

### Phylogenetic Trees
- Visual hypotheses of evolutionary relationships showing **common ancestors (nodes)**, **lineages (branches)**, and **divergence order** (e.g., phylogeny of lactic acid bacteria, *Citrus* genus, and Hominins).

### Case Study: Phylogeny of the Genus *Homo*
- **Chimpanzee (*Pan troglodytes*):** Outgroup; lineage diverged from human line **~6–7 Mya**.
- ***Australopithecus afarensis* (3.9–3.0 Mya):** Key transition to efficient **bipedalism**; ancestor of later australopithecines (*A. africanus*, *A. garhi*).
- ***Australopithecus garhi* (~2.5 Mya):** Possible descendant of *A. afarensis*.
- ***Homo habilis* (2.4–1.4 Mya, Africa):** "The handy man"; first simple stone tools; larger brain than *Australopithecus*; likely evolved from *A. africanus*.
- ***Homo erectus* (1.9 Mya – ~100 kya):** Spread out of Africa into Asia & Europe; used **fire** and complex tools; ancestor of both *H. sapiens* and *H. neanderthalensis*.
- ***Homo neanderthalensis* (400–40 kya, Europe & W. Asia):** Cold-adapted, strong/muscular; coexisted with *H. sapiens*.
- ***Homo sapiens* (~300 kya, Africa $\\to$ worldwide):** Advanced language, culture, abstract thinking; only surviving *Homo* species.`,
      },
      {
        id: 'bio-p1-5',
        title: 'Part I · 5. Viruses, Retroviruses & Bacteriophages',
        status: 'pending',
        notes: `### Nature, Size & Structure of Viruses
- **Definition:** Acellular, submicroscopic genetic elements that are **obligate intracellular parasites** — replicate only inside a permissive host cell (relying on host energy, metabolic intermediates, and ribosomes).
- **Why non-living?** Not cells; no nucleus, organelles, or cytoplasm; no independent metabolism, growth, energy production, or self-reproduction.
- **Size:** **20–300 nm** (invisible under light microscope). Range from **Poliovirus (28 nm, ~ribosome)** to **Smallpox (200 nm, ~smallest bacteria)**.
- **Virion (extracellular form):** Nucleic acid genome + protein **capsid** (shapes: *helical*, *icosahedral/polyhedral*, *spherical*, or *complex*).
- **Viral envelope (in enveloped viruses):** Outer phospholipid bilayer stolen from host membrane during replication/release, studded with virally encoded **glycoproteins (spikes)** essential for **host recognition/attachment** and release.
- **Host specificity:** Determined by affinity between viral surface proteins and host receptors (specialists vs. generalists). Infect bacteria (**bacteriophages**), animals, plants (via cell-wall abrasions/parasites), and fungi.

### Viral Genomes & Baltimore Classification
- Genome: **DNA or RNA** (very rarely both at different stages), **ss or ds**, **linear or circular**, small (**4 to ~350 genes**).
- **ssRNA polarity:**
  - **Plus-sense (+):** Same base sequence as viral mRNA (can be translated directly).
  - **Minus-sense (−):** Complementary to viral mRNA (requires viral RNA-dependent RNA polymerase).
- **Baltimore classification:** Groups viruses (Classes I–VII) by genome type and pathway to mRNA synthesis.

### General Viral Replication Cycle (5 Steps)
1. **Attachment (adsorption)** to host surface receptors.
2. **Penetration** (entry / injection of genome).
3. **Synthesis** of viral nucleic acids and proteins using redirected host machinery.
4. **Assembly (maturation)** of capsids and genome packaging.
5. **Release** of new virions (lysis or budding).

### Retroviruses (Class VI) — HIV Example
- **Genome:** Two identical copies of **+ssRNA**, replicating via a **dsDNA intermediate**.
- **Reverse transcriptase:** Copies viral RNA $\\to$ RNA-DNA hybrid $\\to$ dsDNA, which integrates into host chromosomal DNA as a **provirus** (nucleus) and is transcribed into viral mRNA and new RNA genomes.
- **HIV antiretroviral targets:** **NRTI** (nucleoside reverse transcriptase inhibitor), **NNRTI** (non-nucleoside RT inhibitor), **INSTI** (integrase strand transfer inhibitor).

### Bacteriophages & Bacterial Defenses
- Head-and-tail dsDNA viruses infecting bacteria; key models for virology, gene transfer, and medicine.
- **Lytic cycle (virulent phages):** Attachment $\\to$ DNA entry & host DNA degradation $\\to$ synthesis $\\to$ assembly $\\to$ **host cell lysis & death**.
- **Lysogenic cycle (temperate phages):** Phage DNA integrates into bacterial chromosome as a **prophage** and replicates passively with host cell division; environmental stress triggers excision and switch to the lytic cycle.
- **Bacterial defenses:** **Restriction enzymes** (cut foreign phage DNA) and the **CRISPR-Cas** adaptive immune system.`,
      },

      // =========================================================================
      // PART II: PLANT BIOLOGY & ECOLOGY
      // =========================================================================
      {
        id: 'bio-p2-1',
        title: 'Part II · 6. Introduction to the Plant World & Plant Cell',
        status: 'pending',
        notes: `### Levels of Organization & Land Colonization (~470 Mya, Ordovician)
- **Hierarchy:** Life starts at the **cell** $\\to$ tissues $\\to$ organs $\\to$ systems $\\to$ individual $\\to$ population $\\to$ community $\\to$ ecosystem $\\to$ biosphere.
- **4 Key adaptations from water to land:**
  1. **Waxy cuticle:** Waterproof barrier preventing desiccation.
  2. **Stomata:** Pores regulating gas exchange ($\\text{CO}_2, \\text{O}_2, \\text{H}_2\\text{O}$ vapor).
  3. **Conductive (vascular) tissues:** Internal transport enabling vertical growth.
  4. **Protected spores:** Coated in resistant **sporopollenin**.
- **Evolutionary sequence of innovations:** Protected embryo (liverworts) $\\to$ Stomata (mosses/hornworts) $\\to$ Vascular tissue (lycopods) $\\to$ Megaphylls (ferns) $\\to$ Seeds (gymnosperms) $\\to$ Flowers & fruits (angiosperms).

### Comparison of the Four Main Plant Groups
| Feature | Bryophytes | Pteridophytes | Gymnosperms | Angiosperms |
| :--- | :--- | :--- | :--- | :--- |
| **Vascular tissue** | No (non-vascular) | Yes (cormophyte) | Yes | Yes |
| **Seeds** | No (spores) | No (spores) | Yes (**naked**, cones) | Yes (**inside fruit**) |
| **Water for fertilization** | Yes (swimming sperm) | Yes | No (wind pollen) | No (pollinators / wind) |
| **Examples** | Mosses, liverworts, hornworts | Ferns, horsetails, lycopods | Pines, cedars, cypresses | Roses, wheat, tomatoes |
- *Evolutionary trend:* Decreasing dependence on water for reproduction + better seed protection and dispersal.

### Plant Cell vs. Animal Cell & Specialized Organelles
- **Distinctive plant features:** Cellulose **cell wall**, **chloroplasts**, large **central vacuole**, **glyoxysomes**, and scattered **MTOCs** (rich in $\\gamma$-tubulin; **no centrioles** in most plants).
- **Cell wall layers:**
  - *Middle lamella:* Shared pectin/protein glue formed first after division.
  - *Primary wall:* Thin, flexible (cellulose microfibrils + hemicellulose + pectin) in all growing/living cells; communicates via **plasmodesmata**.
  - *Secondary wall:* Thick, rigid (layers S1–S3, often **lignified**), formed *inside* primary wall after growth stops (xylem, fibers); communicates via **pits** (gaps in secondary wall).
- **Chloroplasts & Plastids (Endosymbiotic Theory — Lynn Margulis):**
  - Derived from engulfed photosynthetic **cyanobacterium**. Evidence: **circular DNA**, **double membrane**, **70S ribosomes**, **binary fission**.
  - *Structure & Photosynthesis:* $6\\,\\text{CO}_2 + 6\\,\\text{H}_2\\text{O} + \\text{light} \\to \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\,\\text{O}_2$. **Thylakoids/grana** = light-dependent reactions (ATP, NADPH, $\\text{O}_2$); **Stroma** = **Calvin cycle** ($\\text{CO}_2$ fixation $\\to$ glucose).
  - *Plastid types:* **Proplastid** (precursor), **etioplast** (dark-grown), **gerontoplast** (senescent), **chromoplast** (orange/red/yellow pigments), **leucoplasts** (colorless storage: *amyloplast* = starch, *elaioplast* = lipids, *proteinoplast* = proteins).
- **Central Vacuole (~90% of mature volume):** Bounded by **tonoplast**; holds **cell sap**. Functions: storage (anthocyanins, reserves), **turgor pressure** (loss $\\to$ wilting/**plasmolysis**), hydrolytic digestion, defense (alkaloids, tannins), low-energy cell expansion.
- **Peroxisomes & Glyoxysomes:** No DNA/ribosomes. **Peroxisomes** do detoxification (catalase breaks down $\\text{H}_2\\text{O}_2$), $\\beta$-oxidation, and **photorespiration** (with chloroplasts & mitochondria when Rubisco fixes $\\text{O}_2$ instead of $\\text{CO}_2$). **Glyoxysomes** (oil-rich germinating seeds) convert lipids $\\to$ acetyl-CoA $\\to$ succinate (**glyoxylate cycle**) $\\to$ sugars until photosynthesis starts.`,
      },
      {
        id: 'bio-p2-2',
        title: 'Part II · 7. Plant Histology: Meristems & Permanent Tissues',
        status: 'pending',
        notes: `### Meristematic (Embryonic) Tissues
- **Meristematic cells:** Small, tightly packed, thin primary wall only, **large central nucleus**, small vacuoles, **proplastids**, active mitosis.
- **Primary meristems (growth in length):**
  - *Apical meristems:* Tips of shoots and roots.
  - *Intercalary meristems:* Base of internodes in grasses (Poaceae: wheat, maize, rice).
- **Secondary / lateral meristems (growth in thickness):**
  - *Vascular cambium:* Ring (fascicular + interfascicular) dividing periclinally to form **secondary xylem (wood) inside** and **secondary phloem outside** (plus anticlinal divisions to widen the ring).
  - *Phellogen (cork cambium):* In outer cortex; produces **phellem (cork, dead suberized cells) outside** and **phelloderm (living parenchyma) inside** $\\to$ together = **periderm (bark)**.

### Protective Tissues
1. **Epidermis (primary):** Single layer of tightly joined living cells + waterproof **cuticle** (cutin + wax; thin in humid habitats, thick in arid/sunny habitats).
   - **Stomata:** Pore flanked by two **guard cells** (turgid $\\to$ open; flaccid $\\to$ closed).
   - **Trichomes (hairs):** Protection, reduced transpiration, secretion (glandular), absorption (**root hairs**).
2. **Periderm (secondary):** Replaces epidermis in older stems/roots. Gas exchange occurs through **lenticels** (loose filling tissue in cork).
3. **Endodermis (roots):** Single layer around vascular cylinder with a waterproof suberin **Casparian strip** blocking apoplastic flow between cells, forcing water/minerals through cell membranes for selective uptake.

### Simple Permanent Tissues (One Cell Type)
- **Parenchyma:** Living, thin primary wall, versatile:
  - *Chlorenchyma:* Photosynthetic (**palisade** = upper, packed; **spongy** = lower, air spaces).
  - *Aerenchyma:* Large air spaces (aquatic plants, buoyancy & $\\text{O}_2$ transport).
  - *Aquiferous:* Large vacuoles + mucilage (cacti, succulents).
  - *Storage* (starch/lipids/proteins) & *Conducting* (accompanies vascular bundles).
- **Collenchyma (flexible support in growing organs):** **Living** cells with unevenly thickened **non-lignified** primary walls (cellulose + pectin). 4 types: **angular** (corners, most common), **lamellar** (parallel walls), **annular** (uniformly round), **lacunar** (next to air spaces).
- **Sclerenchyma (rigid support):** **Dead** at maturity with very thick **lignified** secondary walls.
  - *Fibres:* Long, narrow, pointed (caps around vascular bundles; strength + flexibility).
  - *Sclereids (stone cells):* Short, irregular/star-shaped (hardness in seed coats, fruit flesh).

### Complex Conductive & Secretory/Excretory Tissues
- **Xylem (water & minerals, unidirectional upward):** Dead hollow tubes with lignified walls (annular/spiral patterns).
  - *Tracheids:* Long, narrow, pointed; side-wall pits only (slower, safer).
  - *Vessel elements (tracheae):* Short, wide; end-wall **perforation plates** (faster, embolism risk).
- **Phloem (sucrose, organics, hormones; bidirectional source $\\to$ sink):** **Living** cells.
  - *Sieve tube elements* (end **sieve plates**) & *sieve cells* (side sieve areas) supported via plasmodesmata by **companion / albuminous cells**.
- **Vascular bundle arrangements:**
  - *Open collateral* (with cambium $\\to$ dicot stems), *Closed collateral* (no cambium $\\to$ monocot stems/leaves), *Radial/alternate* (roots).
- **Secretory vs. Excretory tissues:**
  - *External secretory:* Glandular trichomes (mint, lavender), stinging hairs (nettle), floral/extrafloral nectaries.
  - *Internal secretory:* Resin canals (pine), laticifers (latex in poppy/fig/rubber), oil cavities (citrus peel).
  - *Excretory:* Salt glands/bladders (halophytes), **calcium oxalate crystals** (druses, prisms, needle-like raphides) deterring herbivores.`,
      },
      {
        id: 'bio-p2-3',
        title: 'Part II · 8. Plant Organography: Root, Stem, Leaf, Flower, Fruit & Seed',
        status: 'pending',
        notes: `### Monocots vs. Dicots Overview
| Feature | Monocots | Dicots |
| :--- | :--- | :--- |
| **Seed** | 1 cotyledon (*scutellum*); food in **endosperm** | 2 large cotyledons holding food |
| **Root system** | Fibrous (adventitious); ring of vascular bundles + **central pith** | Taproot; **star-shaped xylem**, phloem between arms, no pith |
| **Stem bundles** | Scattered, closed (no cambium, no secondary growth) | Ring, open (cambium $\\to$ secondary growth & **annual rings**: light spring wood + dark summer wood) |
| **Leaf** | Parallel venation, **isobilateral**, **bulliform cells**, stomata both sides | Reticulate (net) venation, **dorsiventral** (palisade + spongy), stomata mainly lower |
| **Flower parts** | Multiples of 3 | Multiples of 4 or 5 |

### Vegetative Organs: Root, Stem & Leaf
- **Root:** Anchorage, absorption, transport, storage, symbiosis (mycorrhizae, *Rhizobium* nodules), sensing (gravi-/hydrotropism).
  - *Tip zones (bottom $\\to$ top):* **Root cap** (mucilage) $\\to$ **Cell division** (apical meristem) $\\to$ **Elongation** $\\to$ **Maturation** (root hairs).
  - *Primary layers (outside $\\to$ inside):* Epidermis $\\to$ Cortex $\\to$ Endodermis (Casparian strip) $\\to$ **Pericycle** (forms lateral roots) $\\to$ Vascular cylinder.
  - *Modifications:* Storage (carrot), aerial (orchids), support, contractile, haustorial (mistletoe), nodulated (legumes), mycorrhizal.
- **Stem:** Nodes, internodes, apical & axillary buds; herbaceous vs. woody.
  - *Modifications:* **Corm** (saffron), **bulb** (onion), **rhizome** (iris), **tuber** (potato), **stolon** (strawberry), thorn, tendril (grapevine), **cladode** (prickly pear).
- **Leaf:** Limited growth, **no secondary growth**. Adaxial (upper) & abaxial (lower) faces.
  - *Phyllotaxy:* Alternate, opposite, whorled. *Blade:* Simple, pinnately or palmately compound.
  - *Conifer needle:* Xeromorphic — thin surface, tough hypodermis, resin ducts, **sunken stomata**, transfusion tissue.
  - *Modifications:* Spines (barberry), tendrils (pea), **phyllodes** (acacia), cataphylls (onion scales), succulent (aloe), insectivorous (Venus flytrap), aquatic, fenestrated (*Monstera*), bracts (bougainvillea).

### Reproductive Organs: Flower, Inflorescences, Fruit & Seed
- **Flower classification:**
  - *Sex:* Hermaphrodite vs. unisexual; **monoecious** (both sexes on same plant: maize, oak) vs. **dioecious** (separate plants: willow, holly).
  - *Perianth (calyx + corolla):* **Heterochlamydeous** (distinct sepals/petals: rose) vs. **homochlamydeous** (identical tepals: tulip); free (**dialy-**) vs. fused (**gamo-**).
  - *Symmetry:* **Actinomorphic** (radial), **zygomorphic** (bilateral), asymmetric.
  - *Ovary position:* **Superior**, **half-inferior**, **inferior** (relative to receptacle attachment).
- **Gametogenesis & Double Fertilization:**
  - *Anther histology:* Exothecium, endothecium (dehiscence), **tapetum** (nourishes pollen), pollen sacs.
  - *Microsporogenesis:* Microsporocyte ($2n$) $\\xrightarrow{\\text{meiosis}}$ 4 microspores ($n$) $\\xrightarrow{\\text{mitosis}}$ mature pollen grain (**vegetative cell** = pollen tube + **generative cell** $\\to$ 2 sperm cells).
  - *Megagametogenesis:* Megaspore mother cell ($2n$) $\\xrightarrow{\\text{meiosis}}$ 1 surviving megaspore ($n$) $\\xrightarrow{3\\text{ mitoses}}$ **8-nucleate embryo sac**: 1 **egg cell**, 2 **synergids** (guide tube), 1 **central cell** (2 polar nuclei), 3 **antipodals**.
  - **Double fertilization:** Sperm 1 ($n$) + Egg ($n$) $\\to$ **Zygote ($2n$) $\\to$ Embryo**; Sperm 2 ($n$) + Central cell ($2n$) $\\to$ **Endosperm ($3n$)** (seed food).
- **Inflorescences:**
  - *Racemose (indeterminate, bottom opens first):* Raceme, spike, catkin, panicle, umbel, corymb, capitulum (sunflower).
  - *Cymose (determinate, terminal opens first):* Monochasium, dichasium, pleiochasium.
  - *Special:* Cyathium (spurge), glomerule (hydrangea), **spadix + spathe** (anthurium).
- **Fruits (from ovary wall = pericarp: epicarp + mesocarp + endocarp):**
  - *Simple dry dehiscent:* Legume (pea), follicle, siliqua, silicula, capsule (poppy).
  - *Simple dry indehiscent:* Achene (strawberry "seeds"), nut (hazelnut), **caryopsis** (fused coat: wheat/maize), samara (maple), cypsela (sunflower).
  - *Simple fleshy:* **Drupe** (stony endocarp: peach, olive), **berry** (tomato, grape), **pome** (hypanthium flesh: apple), **hesperidium** (citrus), **pepo** (hard rind: pumpkin).
  - *Compound / Infructescences:* **Aggregate** (1 flower, many ovaries: raspberry), **multiple** (fused nearby flowers), **sorosis** (pineapple), **syconium** (fig), **panicle** (maize ear).
- **Seed:** Seed coat (testa) + embryo (**cotyledons**, **plumule/shoot apex**, **hypocotyl**, **radicle/root apex**) + endosperm. Functions: dormancy/survival, dispersal, reserves, protection, genetic diversity.`,
      },
      {
        id: 'bio-p2-4',
        title: 'Part II · 9. Sexual Life Cycles of Plants',
        status: 'pending',
        notes: `### Core Vocabulary & Three General Sexual Life Cycles
- **Mitosis** preserves ploidy ($n \\to n$ or $2n \\to 2n$); **Meiosis** halves ploidy ($2n \\to 4 \\times n$).
- **Gamete ($n$):** Fuses with another gamete (fertilization $\\to$ $2n$ **zygote**). **Spore ($n$):** Grows *alone* into a new haploid organism without fusion.

| Cycle Type | Dominant / Main Phase | Where Meiosis Occurs | Examples |
| :--- | :--- | :--- | :--- |
| **Haplont** | Haploid ($n$); zygote is the *only* $2n$ cell | Immediately after fertilization (zygotic) | Unicellular algae, many protists, some fungi |
| **Diplont** | Diploid ($2n$); gametes are the *only* $n$ cells | To form gametes (gametic) | Animals |
| **Haplo-diplont** | **Alternation of generations** ($2n$ sporophyte + $n$ gametophyte) | In the **sporophyte** to produce haploid spores ($n$) | Nearly all plants, multicellular algae |

### Evolution of the Haplo-diplont Cycle Across Plant Groups
1. **Bryophytes (Mosses) — Gametophyte ($n$) dominant:**
   - Visible green plant = **gametophyte ($n$)** with antheridia (sperm) and archegonia (eggs).
   - **Water required** for sperm to swim to egg.
   - Zygote grows into a small, short-lived **sporophyte ($2n$)** (seta + capsule/sporangium) **attached to and dependent on** the gametophyte. Meiosis in capsule $\\to$ wind-dispersed spores ($n$).
2. **Pteridophytes (Ferns) — Sporophyte ($2n$) dominant, two independent plants:**
   - Large fern with roots/stems/fronds = **sporophyte ($2n$)**; makes spores ($n$) by meiosis in sporangia under fronds.
   - Spore germinates into a tiny, independent, heart-shaped **gametophyte ($n$) = prothallus**.
   - **Water still required** for fertilization; young sporophyte grows into an independent adult.
3. **Gymnosperms (Conifers) — Sporophyte ($2n$) dominant, microscopic dependent gametophytes:**
   - Woody tree = **sporophyte ($2n$)** producing cones.
   - Male cones $\\to$ microspores ($n$) $\\to$ **pollen grains** (male gametophyte, wind-dispersed). Female cones $\\to$ ovules containing megaspore ($n$) $\\to$ female gametophyte inside ovule.
   - **No liquid water needed** for fertilization $\\to$ **naked seed ($2n$)** dispersed from cone.
4. **Angiosperms (Flowering Plants) — Sporophyte ($2n$) dominant, extremely reduced gametophytes:**
   - Male gametophyte = **pollen grain** (anthers); Female gametophyte = **embryo sac** (inside ovule of ovary).
   - Pollination (animals, wind, water) $\\to$ **no liquid water needed** $\\to$ **Double fertilization** ($2n$ embryo + $3n$ endosperm).
   - **Ovule $\\to$ Seed**; **Ovary $\\to$ Fruit** (enhanced protection and dispersal).

### Master Evolutionary Trend
- From Bryophytes $\\to$ Angiosperms: **Sporophyte ($2n$) dominance increases**, **gametophyte ($n$) shrinks** from dominant plant to microscopic dependent tissue, **water dependence for fertilization disappears**, and dispersal shifts from **spores ($n$)** to **naked seeds** to **seeds inside fruits**.`,
      },
      {
        id: 'bio-p2-5',
        title: 'Part II · 10. Ecology and Ecosystems',
        status: 'pending',
        notes: `### Core Definitions & Ecosystem Components
- **Ecology:** Multidisciplinary science studying relationships among organisms and between organisms and abiotic factors.
- **Ecosystem = Biotope** (physical/abiotic environment: water, soil, temperature, light) **+ Biocoenosis** (community of living organisms) + matter/energy exchanges.
  - *Natural ecosystem:* Open, autonomous, self-regulating system. *Artificial ecosystem:* Human-designed, requires constant intervention, lower complexity.
- **Population:** Individuals of the **same species** in an area capable of interbreeding. **Community:** All coexisting, interacting populations of different species.
- **Habitat:** *Where* a species lives (physical/temporal space + abiotic factors). **Ecological niche:** *Role/function* of a species (resource use, tolerances, interactions, spatial/temporal segmentation).

### Functional Groups, Energy Flow & Ecological Pyramids
- **Producers (autotrophs, 1st trophic level):** Base of ecosystem energy.
  - *Photoautotrophs:* Light + $\\text{CO}_2$ (plants, algae, cyanobacteria).
  - *Chemoautotrophs:* Inorganic oxidation ($\\text{H}_2\\text{S}, \\text{Fe}^{2+}, \\text{NH}_4^+$) + $\\text{CO}_2$ (nitrifying bacteria, archaea).
- **Consumers (heterotrophs):** Primary (herbivores), secondary (primary carnivores), tertiary+, omnivores.
- **Detritivores** (earthworms, millipedes: ingest & fragment detritus) & **Decomposers** (fungi, bacteria: chemically break down detritus and recycle nutrients).
- **Unidirectional energy flow & 10% Rule:** Energy enters from the Sun and flows one-way; **~80–90% is lost as heat** (respiration/metabolism) at each step. Only **~10% (10–20%)** transfers up $\\to$ limits food chains to **4–6 trophic levels**.
  - $\\text{Trophic Efficiency (\\%)} = \\frac{\\text{Production}_{\\text{upper}}}{\\text{Production}_{\\text{lower}}} \\times 100$.
- **Food chain** (single linear path; arrows point **food $\\to$ consumer**) vs. **Food web** (interconnected network of chains).
- **3 Ecological Pyramids:**
  1. **Pyramid of Energy:** Always **upright** (cannot be inverted; measures flow, $\\text{kJ}\\cdot\\text{m}^{-2}\\cdot\\text{yr}^{-1}$).
  2. **Pyramid of Biomass:** Standing stock ($\\text{g}\\cdot\\text{m}^{-2}$); upright on land, often **inverted in aquatic ecosystems** (rapidly renewing phytoplankton support larger zooplankton biomass).
  3. **Pyramid of Numbers:** Most variable (upright, inverted — 1 tree supporting thousands of insects, diamond, or irregular); ignores body mass/metabolism.

### $r/K$ Survival Strategies & Logistic Growth
- **Logistic growth equation:** $\\frac{dN}{dt} = r\\,N\\left(1 - \\frac{N}{K}\\right)$, where $N$ = population size, $r$ = intrinsic growth rate, $K$ = carrying capacity.
- **$r$-strategy ("fast and many" — quantity over quality):** Unstable/unpredictable environments, low competition, high fecundity, early maturity, short lifespan, minimal parental care, high juvenile mortality (mice, mosquitoes, pioneer/invasive species).
- **$K$-strategy ("slow and careful" — quality over quantity):** Stable/saturated environments near $K$, intense competition, low fecundity, late maturity, high parental care, large body, long life (elephants, whales, humans, oaks; vulnerable to overexploitation & rapid climate change).

### Intra- and Interspecific Relationships
- **Intraspecific (same species):** Competition (regulates density near $K$), cooperation (eusocial societies, colonies, families), cannibalism.
- **Interspecific (different species):**
  - *Negative / exploitative:* **Predation** (predator–prey cycles), **parasitism** (usually does not kill host immediately), **interspecific competition** (**competitive exclusion principle**), **apparent competition** (shared predator), **intraguild predation** (predators compete *and* eat each other).
  - *Positive / neutral:* **Mutualism** (+/+ obligatory or facultative), **symbiosis** (close physical association), **commensalism** (+/0).`,
      },

      // =========================================================================
      // PART III: ANIMAL BIOLOGY & ZOOLOGY
      // =========================================================================
      {
        id: 'bio-p3-1',
        title: 'Part III · 11. Animal Tissues: Epithelial, Connective, Muscle & Nervous',
        status: 'pending',
        notes: `### Kingdom Animalia & Levels of Organization
- **Animal traits:** Eukaryotic, multicellular, **heterotrophic**, active movement (at least as larvae), sensory organs & digestive system, aerobic respiration, limited adult growth, sexual reproduction (some parthenogenesis).
- **Hierarchy:** Cells $\\to$ Tissues $\\to$ Organs (e.g., small intestine combines all 4 tissue types) $\\to$ Organ systems $\\to$ Organism.

### 1. Epithelial Tissue
- **Features:** Tightly joined cells, minimal ECM, rests on a **basal lamina**, **avascular** (fed by diffusion), **polarized** (apical vs. basal). Functions: protection, absorption, secretion, sensation.
- **Lining epithelia** (by layers $\\times$ cell shape):
  - *Simple squamous:* Lung alveoli. *Simple cuboidal:* Kidney tubules. *Simple columnar:* Stomach, intestine.
  - *Pseudostratified columnar:* Trachea. *Transitional:* Urinary bladder.
  - *Stratified squamous:* Skin, esophagus. *Stratified cuboidal:* Sweat gland ducts. *Stratified columnar:* Salivary gland ducts.
- **Glandular epithelia:**
  - *Exocrine:* Secrete via a **duct** onto surfaces/cavities (sweat, salivary, gastric glands).
  - *Endocrine:* **Ductless**; release **hormones** directly into blood (pituitary, thyroid, adrenal).

### 2. Connective Tissue (Cells + ECM = Fibers + Ground Substance)
- **Proper connective:** Fibroblasts + collagen/elastin fibers + gelatinous ground substance (tendons, ligaments, dermis, cornea, umbilical cord).
- **Adipose:** Large **adipocytes** storing lipids (energy, insulation, endocrine leptin). *White fat* vs. *brown fat* (**UCP-1 / thermogenin** uncouples mitochondrial proton gradient to generate **heat** instead of ATP).
- **Cartilaginous:** **Chondrocytes** + collagen + elastic watery matrix; **avascular**:
  - *Hyaline:* Glassy matrix, perichondrium (trachea, bronchi, ribs, nose, joint surfaces).
  - *Fibrocartilage:* Dense collagen resisting compression (intervertebral discs, pubic symphysis, knee menisci).
  - *Elastic:* Rich in elastic fibers (external ear, epiglottis, larynx, Eustachian tube).
- **Osseous (Bone):** Calcified ECM (collagen = flexibility + Ca salts = hardness); cells in **lacunae**.
  - *4 Cell types:* **Osteoprogenitor** (stem), **Osteoblast** (builds matrix), **Osteocyte** (mature, maintains matrix), **Osteoclast** (multinucleated, resorbs bone for remodeling).
  - *Compact bone:* Dense **osteons** around **Haversian canals** (outer shell, long-bone shafts). *Spongy bone:* Porous **trabeculae** filled with **red bone marrow** (bone ends, vertebrae, flat bones).
- **Blood:** Fluid matrix (**plasma**) + **erythrocytes** ($\\text{O}_2$ via hemoglobin), **leukocytes** (immunity, 5 types), **platelets** (clotting).

### 3. Muscle Tissue (Actin & Myosin Sliding Filaments)
| Type | Striations | Control | Cell Structure | Location |
| :--- | :--- | :--- | :--- | :--- |
| **Skeletal** | Striated | Voluntary (somatic) | Long **multinucleated** fibers, peripheral nuclei | Attached to bones |
| **Smooth** | Non-striated | Involuntary (autonomic) | Spindle-shaped, **1 central nucleus** | Gut, vessels, bladder, uterus |
| **Cardiac** | Striated | Involuntary (pacemaker + autonomic) | Branched cardiomyocytes, **intercalated discs**, 1–2 central nuclei | Heart wall |

### 4. Nervous Tissue
- **Neurons:** **Dendrites** (receive) $\\to$ **Soma** (cell body) $\\to$ **Axon** (conducts impulse; myelin speeds conduction) $\\to$ **Axon terminals** (synapse).
- **Neuroglia (glial cells):**
  - *CNS (brain & spinal cord):* **Oligodendrocytes** (myelin around several axons), **Astrocytes** (metabolic support, ion balance, blood–brain barrier), **Microglia** (immune defense).
  - *PNS (nerves & ganglia):* **Schwann cells** (myelin around 1 axon segment).`,
      },
      {
        id: 'bio-p3-2',
        title: 'Part III · 12. Animal Classification & Embryonic Development',
        status: 'pending',
        notes: `### Six Major Criteria for Animal Classification
1. **Presence of true tissues:**
   - **Parazoa:** No true tissues or organs; loose cellular aggregation (Porifera / sponges).
   - **Eumetazoa:** True tissues derived from embryonic germ layers (all other animals).
2. **Body symmetry:**
   - **Asymmetrical:** No plane of symmetry (most sponges).
   - **Radial:** Multiple planes around a central axis; slow-moving/sessile animals sensing all directions (cnidarians, adult echinoderms).
   - **Bilateral:** Single plane (left/right) + **cephalization** (anterior concentration of sensory organs); actively moving animals (arthropods, molluscs, vertebrates).
3. **Number of germ layers:**
   - **Diploblastic (2 layers):** Ectoderm + endoderm, separated by jelly-like *mesoglea* (cnidarians, ctenophores).
   - **Triploblastic (3 layers):** Ectoderm + **mesoderm** + endoderm (allows complex organs and organ systems).
4. **Body cavity (in triploblasts):**
   - **Acoelomate:** No cavity; solid mesoderm fills space (Platyhelminthes).
   - **Pseudocoelomate:** Cavity *not* fully lined by mesoderm (mesoderm one side, endoderm other; persistent blastocoel) (Nematoda, Rotifera).
   - **Coelomate:** True **coelom** completely lined by mesoderm (provides organ space, independent movement, internal transport) (annelids, molluscs*, arthropods*, echinoderms, chordates; *reduced).
5. **Embryonic development (Protostomes vs. Deuterostomes):**

| Feature | Protostomes | Deuterostomes |
| :--- | :--- | :--- |
| **Blastopore fate** | Becomes the **mouth** (anus second) | Becomes the **anus** (mouth second) |
| **Cleavage** | **Spiral** & **determinate** | **Radial** & **indeterminate** |
| **Coelom formation** | **Schizocoelous** (mesoderm masses split) | **Enterocoelous** (archenteron folds) |
| **Main phyla** | Molluscs, annelids, arthropods | Echinoderms, chordates |

6. **Presence of backbone:** **Vertebrates** (a subphylum of Chordata) vs. **Invertebrates** (practical label only, *not* a true evolutionary clade).

### Stages of Embryonic & Post-Embryonic Development
- **1. Cleavage:** Rapid mitoses of zygote without overall size increase $\\to$ **morula** (solid ball of blastomeres) $\\to$ **blastula** (hollow ball with **blastocoel**).
- **2. Gastrulation:** Reorganizes blastula into **gastrula**, forming the **germ layers** and the **archenteron** (primitive gut opening at the **blastopore**).
- **3. Organogenesis (Germ layer fates):**
  - *Ectoderm:* Epidermis, hair, nails, **nervous system**, sense organs.
  - *Mesoderm:* **Muscles**, **skeleton**, **circulatory**, **excretory**, and **reproductive** systems.
  - *Endoderm:* Lining of **digestive & respiratory tracts**, lungs, liver, pancreas, endocrine glands.
- **4. Post-embryonic development:**
  - *Indirect:* Distinct larval stage $\\to$ **metamorphosis** (amphibians, echinoderms, marine invertebrates; often external fertilization).
  - *Direct:* No larva; juveniles resemble adults (reptiles, birds, mammals, snails).
  - *Mixed:* Often internal fertilization, larva hatches from egg and may metamorphose (many insects, crustaceans).`,
      },
      {
        id: 'bio-p3-3',
        title: 'Part III · 13. Invertebrates: Body Plans, Circulation & Phyla',
        status: 'pending',
        notes: `### Circulatory Systems in Animals
- **No circulatory system (diffusion):** Porifera, Cnidaria, Ctenophora, Platyhelminthes, Rotifera, Nematoda, Echinodermata.
- **Open circulation** (blood flows into cavities/lacunae, then returns to heart): **Molluscs (except cephalopods)**, **Arthropods**, hemichordates, tunicates.
- **Closed circulation** (blood always stays inside vessels): **Annelids**, **cephalopods**, cephalochordates, **vertebrates**.

### Phylogenetic Overview & Key Invertebrate Phyla
- **Porifera (Sponges):** Asymmetrical, Parazoa (no tissues/organs), acoelomate, aquatic filter feeders via **choanocytes** and canal systems; spicule skeleton; totipotent cells (asexual) + hermaphrodites.
- **Cnidaria (Jellyfish, corals, anemones):** Radial, diploblastic, acoelomate. **Gastrovascular cavity** (1 opening), stinging cells (**cnidocytes / nematocytes**). Two forms: sessile **polyp** (asexual budding) & free-swimming **medusa** (sexual). Classes: Hydrozoa, Scyphozoa, Cubozoa, Anthozoa.
- **Ctenophora (Comb jellies):** Radial, diploblastic, marine, move via **ciliated combs**, capture prey with sticky **colloblasts** (no stinging cells).
- **Platyhelminthes (Flatworms):** Bilateral, triploblastic, **acoelomate**, Protostomia/Spiralia. Incomplete gut (1 opening), ladder-like nervous system, excretory system, no circulatory/respiratory organs. Examples: planarians, trematodes, tapeworms (*Taenia*).
- **Rotifera (Rotifers):** Microscopic **pseudocoelomates** (Spiralia), complete gut, ciliated **corona** for swimming/feeding, direct development.
- **Annelida (Segmented worms):** Coelomate (Spiralia), **metameric segmentation**, **setae** (bristles), **closed circulation**, paired **nephridia** per segment. Groups: Oligochaetes, Polychaetes, Leeches.
- **Mollusca:** Coelomate (Spiralia), soft body with muscular **foot**, **mantle** (secretes shell, houses gills/lung), complete gut with **radula**, open circulation (**closed in cephalopods**). Classes: Gastropods (snails), Bivalves (clams), Cephalopods (octopus, squid), Chitons.
- **Nematoda (Roundworms):** Most numerous **pseudocoelomates**; **Ecdysozoa** (tough cuticle moulted to grow), complete gut, direct development; includes parasites (*Anisakis*). *(Note: Rotifers & Nematodes were formerly grouped as "Aschelminthes" but belong to different clades: Spiralia vs. Ecdysozoa.)*
- **Arthropoda:** Coelomate **Ecdysozoa**; segmented body, **jointed appendages**, **exoskeleton** grown by **moulting (ecdysis)**, dorsal brain + ventral nerve cord, gills or **tracheae**, open circulation. Groups: Chelicerates, Myriapods, Crustaceans, Hexapods.
- **Echinodermata:** **Deuterostomes** (Ambulacraria), coelomate, marine. **Bilateral larvae $\\to$ pentaradial adults**; calcareous ($\\text{CaCO}_3$) endoskeleton, **water vascular system** (locomotion, feeding, respiration via tube feet & dermal gills), high regeneration. Classes: Asteroids (sea stars), Ophiuroids, Echinoids (urchins), Holothuroids (cucumbers).
- **Hemichordata & Invertebrate Chordates:**
  - *Hemichordata* (acorn worms): Marine deuterostomes (Ambulacraria), **no true notochord**, open circulation.
  - *Chordata* (4 defining traits: **notochord**, **dorsal hollow nerve cord**, **pharyngeal slits**, **post-anal tail**): **Cephalochordata** (amphioxus — keeps all 4 traits as adult, closed circulation) and **Tunicata** (sea squirts — larva has all 4, sessile adult loses notochord, open circulation).`,
      },
      {
        id: 'bio-p3-4',
        title: 'Part III · 14. Vertebrates: Chordata to Mammalia',
        status: 'pending',
        notes: `### Craniata (Vertebrates): Body Plan, Respiration & Reproduction
- **Chordata 4 features:** Notochord, dorsal hollow nerve cord, pharyngeal gill slits, post-anal tail.
- **Craniata:** Chordates with a **skull**, cartilaginous/bony endoskeleton (vertebral column usually replaces notochord), bilateral symmetry, **closed circulation** with a heart.
- **Respiration evolution:** Cutaneous diffusion (amphioxus, amphibian larvae) $\\to$ **Gills** (vascular lamellae in fishes) $\\to$ **Lungs** (alveoli) $\\to$ **Lungs with air sacs** (birds only: sacs ventilate, lungs exchange gas).
- **Reproductive modes:**
  - *Oviparous:* External eggs, yolk-fed (fishes, amphibians, most reptiles, birds, monotremes).
  - *Ovoviviparous:* Eggs retained inside mother, yolk-fed, no placenta (some sharks & reptiles).
  - *Viviparous:* Internal development nourished via **placenta** (placentals; rudimentary in marsupials).

### Evolutionary Clades & Vertebrate Groups
- *Clade progression:* Chordata (notochord) $\\to$ Craniata (skull) $\\to$ **Gnathostomata** (jaws) $\\to$ **Osteichthyes** (bony skeleton) $\\to$ **Sarcopterygii** (lobed fins) $\\to$ **Tetrapoda** (4 limbs) $\\to$ **Amniota** (amniotic egg: splits into **Synapsida** [mammals] and **Sauropsida** [reptiles + birds]).
  - *Note:* "Fishes" are **not a monophyletic group** (tetrapods evolved within lobe-finned fishes); **birds are Archosaur reptiles** (closest living relatives: crocodilians).

| Group | Skeleton | Breathing | Thermoregulation | Reproduction | Distinctive Feature |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Cyclostomata** (hagfishes, lampreys) | Cartilage; notochord persists | Gills in pouches | Ectotherm | Oviparous | **Jawless**, no paired fins; hagfish slime / parasitic lampreys |
| **Chondrichthyes** (sharks, rays, chimaeras) | Cartilage (often calcified) | Gills (separate slits) | Ectotherm | Internal fert.; ovi-/ovovivi-/viviparous | Jaws, **no swim bladder** (lipid-rich liver for buoyancy) |
| **Actinopterygii** (ray-finned fishes) | Bone | Gills | Ectotherm | Mostly oviparous | Largest vertebrate group; **rayed fins**, scales, **swim bladder** |
| **Sarcopterygii** (coelacanths, lungfishes) | Bone | Gills (+ lungs in Dipnoi) | Ectotherm | Oviparous / ovoviviparous | **Lobed fins with internal bones** (tetrapod ancestors) |
| **Amphibia** (Anura, Urodela, Gymnophiona) | Bone | Skin, larval gills, lungs | Ectotherm | Shell-less eggs in water; metamorphosis | Permeable moist skin; **no amniotic egg** (caecilians are legless tetrapods) |
| **Non-avian Reptiles** (Testudines, Squamata, Crocodylia) | Bone | Lungs | Ectotherm | Internal fert.; oviparous or ovoviviparous | Keratinized **scaly skin**, **amniotic egg** (land reproduction) |
| **Aves** (birds) | Light bone | **Lungs + air sacs** | **Endotherm** | Oviparous; hard-shelled amniotic eggs | **Feathers** (define living birds), wings |
| **Mammalia** (Monotremes, Marsupials, Placentals) | Bone | Lungs + **diaphragm** | **Endotherm** | Internal fert.; mostly viviparous | **Hair**, **mammary glands (milk)**, 4-chambered heart |

### Mammalian Subgroups (Synapsida)
1. **Monotremata** (platypus, echidna): Lay eggs; young drink milk from mammary patches (no nipples).
2. **Marsupialia** (kangaroos, koalas, opossums): Rudimentary placenta; birth to underdeveloped young finishing growth in a pouch.
3. **Placentalia** (humans, whales, elephants, bats): Well-developed placenta; long gestation, highly developed newborns.`,
      },
    ],
    topics: [
      {
        id: 'biologia-general-urv',
        title: '1. Evolution, Microbes, Plant Biology, Ecology & Zoology (14 Decks)',
        briefing: {
          whatIs:
            'Recorrido completo por los 14 temas oficiales de Biología URV en Modo Chill: Parte I (Origen de la vida, Procariotas, Evolución, Biodiversidad y Virus), Parte II (Botánica, Histología, Organografía, Ciclos de Vida y Ecología) y Parte III (Tejidos Animales, Clasificación, Invertebrados y Vertebrados).',
          meaning:
            'Dominar tablas comparativas, clasificaciones taxonómicas, estructuras histológicas y tendencias evolutivas sin presión de cronómetro.',
          usedFor: 'Asegurar la única convocatoria del 18 de enero leyendo y resumiendo capítulo a capítulo.',
          examples: [
            'Parte I: LUCA, Gram+ vs Gram−, HGT (conjugación/transformación/transducción), ciclo lítico vs lisogénico.',
            'Parte II: Briofitas → Angiospermas, xilema vs floema, doble fecundación, pirámides ecológicas y estrategias r/K.',
            'Parte III: 4 tejidos animales, protóstomos vs deuteróstomos, invertebrados y clados de vertebrados.',
          ],
        },
        exercises: [],
      },
    ],
  };
}
