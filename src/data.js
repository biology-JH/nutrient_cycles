// Lesson content for Cambridge IGCSE Biology 0610 · 19.3 Nutrient cycles.
// Text in [[double brackets]] is rendered as Traditional Chinese.

export const keyTerms = [
  { en: 'Nutrient cycle', zh: '養分循環', hint: 'The recycling of elements between organisms and the environment.', img: "/ppt-assets/flash/nutrient-cycle.jpg", alt: "Leaf litter and fallen leaves on a forest floor", credit: "Z3lvs \u00b7 CC0", creditUrl: "https://commons.wikimedia.org/wiki/File:Forest_floor_with_small_mushrooms_and_a_fallen_orange_maple_leaf,_Potawatomi_State_Park,_Wisconsin.jpg" },
  { en: 'Carbon cycle', zh: '碳循環', hint: 'The pathways carbon takes through living things, the air and rocks.', img: "/ppt-assets/flash/carbon-cycle.jpg", alt: "A cartoon diagram of the carbon cycle", credit: "Original: Kevin Saff Vector: FischX \u00b7 Public domain", creditUrl: "https://commons.wikimedia.org/wiki/File:Carbon_cycle-cute_diagram.svg" },
  { en: 'Photosynthesis', zh: '光合作用', hint: 'Light energy fixes CO₂ into glucose in chloroplasts.', img: "/ppt-assets/flash/photosynthesis.jpg", alt: "Sunlight falling on green leaves", credit: "Aurr123 \u00b7 CC BY-SA 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Sunlight_on_a_green_leaf_(India,_2016).jpg" },
  { en: 'Respiration', zh: '呼吸作用', hint: 'Glucose is broken down to release energy, CO₂ and water.', img: "/ppt-assets/flash/respiration.jpg", alt: "The word equation for cellular respiration", credit: "Christinelmiller \u00b7 CC BY-SA 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Cellular_Respiration_Simple.png" },
  { en: 'Decomposition', zh: '分解作用', hint: 'Bacteria and fungi break down dead matter and waste.', img: "/ppt-assets/flash/decomposition.jpg", alt: "Bracket fungi breaking down a fallen log", credit: "The Other 95% \u00b7 CC BY-SA 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Labagh_Woods_Bracket_Fungi_on_Fallen_Tree_II_2020-05-1816.jpg" },
  { en: 'Combustion', zh: '燃燒', hint: 'Burning fuel in oxygen releases carbon dioxide.', img: "/ppt-assets/flash/combustion.jpg", alt: "A match burning with a bright flame", credit: "Minja Klari\u0107 \u00b7 CC BY-SA 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Flames_of_fire_burning_wood_close-up_(2026)-bs.jpg" },
  { en: 'Fossil fuel', zh: '化石燃料', hint: 'Coal, oil or gas formed from buried remains over millions of years.', img: "/ppt-assets/flash/fossil-fuel.jpg", alt: "Lumps of black anthracite coal", credit: "ILoveAllTrees \u00b7 CC BY-SA 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Anthracite_(coal).jpg" },
  { en: 'Stomata', zh: '氣孔', hint: 'Pores in a leaf that let carbon dioxide diffuse in.', img: "/ppt-assets/flash/stomata.jpg", alt: "Microscope view of stomata in a leaf epidermis", credit: "Tian, M.; Yu, R.; Yang, W,; Guo, S.; Liu, S.; Du, H.; Liang, J.; Zhang, X. \u00b7 CC BY 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Upper_epidermal_stomata_of_a_melon_leaf_with_powdery_mildew.jpg" },
  { en: 'Nitrogen cycle', zh: '氮循環', hint: 'The pathways nitrogen takes between air, soil and organisms.', img: "/ppt-assets/flash/nitrogen-cycle.jpg", alt: "A diagram of the nitrogen cycle in soil", credit: "Roseramona \u00b7 CC BY-SA 3.0", creditUrl: "https://commons.wikimedia.org/wiki/File:The_Nitrogen_Cycle.png" },
  { en: 'Nitrogen fixation', zh: '固氮作用', hint: 'N₂ is converted into ammonium ions or nitrate.', img: "/ppt-assets/flash/nitrogen-fixation.jpg", alt: "Root nodules on a legume plant", credit: "Terraprima \u00b7 CC BY-SA 3.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Nitrogen-fixing_nodules_in_the_roots_of_legumes..JPG" },
  { en: 'Nitrification', zh: '硝化作用', hint: 'Ammonium is oxidised to nitrite, then to nitrate.', img: "/ppt-assets/flash/nitrification.jpg", alt: "A diagram showing nitrification in soil and water", credit: "Original: Lukas3 Vector: Mouagip \u00b7 CC BY 2.5", creditUrl: "https://commons.wikimedia.org/wiki/File:Aquarium-NitrogenCycle.svg" },
  { en: 'Denitrification', zh: '脫氮作用', hint: 'Nitrate is converted back to nitrogen gas.', img: "/ppt-assets/flash/denitrification.jpg", alt: "A waterlogged field where soil oxygen is low", credit: "John Haynes \u00b7 CC BY-SA 2.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Waterlogged_field_beside_The_Montgomery_Canal_-_geograph.org.uk_-_651058.jpg" },
  { en: 'Ammonium ion', zh: '銨離子', hint: 'NH₄⁺ — released by decomposers, oxidised by nitrifying bacteria.', img: "/ppt-assets/flash/ammonium-ion.jpg", alt: "A ball-and-stick model of the ammonium ion", credit: "Benjah-bmm27 \u00b7 Public domain", creditUrl: "https://commons.wikimedia.org/wiki/File:Ammonium-3D-balls.png" },
  { en: 'Nitrate ion', zh: '硝酸根離子', hint: 'NO₃⁻ — the form plant roots absorb.', img: "/ppt-assets/flash/nitrate-ion.jpg", alt: "Resonance structures of the nitrate ion", credit: "Pngbot \u00b7 CC BY-SA 3.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Nitrate_ion_resonance_structures.png" },
  { en: 'Deamination', zh: '脫氨基作用', hint: 'The liver removes the amino group from excess amino acids.', img: "/ppt-assets/flash/deamination.jpg", alt: "A simple illustration of the human liver", credit: "Courtesy of NIAID Ryan Kissinger \u00b7 Public domain", creditUrl: "https://commons.wikimedia.org/wiki/File:Human_Liver_(NIH_BioArt_230).png" },
  { en: 'Eutrophication', zh: '優養化', hint: 'Nitrate runoff causes an algal bloom and oxygen loss.', img: "/ppt-assets/flash/eutrophication.jpg", alt: "A green algal bloom on a lake", credit: "NOAA Great Lakes Environmental Research Laboratory \u00b7 CC BY-SA 2.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Algal_bloom_in_Lake_Erie,_Kelley%27s_Island_(8740853803).jpg" }
];

export const corePoints = [
  {
    n: 1,
    scope: 'Core',
    code: '19.3.1',
    syllabus: 'The carbon cycle · an overview',
    title: 'Energy flows. Matter cycles.',
    text: 'Energy enters an ecosystem as light and leaves as heat, so it must keep arriving. Carbon and nitrogen atoms are different: the same atoms are reused again and again. They pass between the air, the soil and living organisms in [[養分循環]] nutrient cycles.',
    example: 'The carbon in your breakfast was once in the air and in a plant — and it will return to the air again.',
    images: [{ src: '/ppt-assets/forest.jpg', alt: 'A forest ecosystem with trees, grass and a stream', caption: 'An ecosystem stores and recycles carbon' }],
    checks: [
      { q: 'Why can energy not be recycled in an ecosystem?', options: ['It is lost as heat at each transfer', 'It is stored in fossil fuels', 'It is destroyed by decomposers'], answer: 0, why: 'Most energy is lost as heat at each trophic level, so new light energy must keep arriving.' },
      { q: 'What percentage of the atmosphere is nitrogen gas?', options: ['About 0.04%', 'About 21%', 'About 78%'], answer: 2, why: 'Nitrogen is about 78%; oxygen about 21%; carbon dioxide about 0.04%.' },
      { q: 'In one sentence, explain why decomposers are essential to a nutrient cycle.', a: 'They break down dead organisms and waste, releasing mineral ions and carbon dioxide so the nutrients can be reused by producers.' }
    ]
  },
  {
    n: 2,
    scope: 'Core',
    code: '19.3.1',
    syllabus: 'The carbon cycle · photosynthesis',
    title: 'Photosynthesis: the way in',
    text: 'Carbon enters almost every food chain through [[光合作用]] photosynthesis. Carbon dioxide diffuses into a leaf through the stomata and is combined with water inside chloroplasts, using light energy, to make glucose. The carbon is now part of an organic molecule — and can be passed on.',
    equation: '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂',
    example: 'The glucose may be built into starch, cellulose, proteins or fats — all containing carbon.',
    images: [{ src: '/ppt-assets/chloroplast.jpg', alt: 'Electron micrograph showing chloroplasts inside a plant cell', caption: 'Chloroplasts: where carbon dioxide becomes glucose' }],
    checks: [
      { q: 'Which process removes carbon dioxide from the atmosphere?', options: ['Respiration', 'Photosynthesis', 'Combustion'], answer: 1, why: 'Photosynthesis fixes CO₂ into glucose. Respiration and combustion release CO₂.' },
      { q: 'Through which leaf structures does carbon dioxide enter?', options: ['Stomata', 'Root hairs', 'Xylem'], answer: 0, why: 'CO₂ diffuses through stomata into the air spaces of the leaf.' },
      { q: 'A leaf is kept in the dark for 24 hours. Explain why it stops removing CO₂ from the air.', a: 'Without light, photosynthesis stops, so no CO₂ is fixed into glucose. Respiration continues, so the leaf actually releases CO₂.' }
    ]
  },
  {
    n: 3,
    scope: 'Core',
    code: '19.3.1',
    syllabus: 'The carbon cycle · feeding',
    title: 'Feeding: carbon changes hands',
    text: 'Animals cannot photosynthesise, so they gain carbon by eating. Herbivores take in the organic molecules of plants; carnivores take in the organic molecules of other animals. Carbon moves along the food chain in this way.',
    example: 'Grass → zebra → lion. At each step some carbon becomes new biomass, and much of it is respired.',
    images: [
      { src: '/ppt-assets/zebra-grazing.jpg', alt: 'Two zebras grazing on grass', caption: 'Herbivores take carbon from producers' },
      { src: '/ppt-assets/lion-hunt.jpg', alt: 'A lion chasing an antelope', caption: 'Carnivores take carbon from other consumers' }
    ],
    checks: [
      { q: 'How does carbon first enter a food chain?', options: ['Feeding by herbivores', 'Photosynthesis by producers', 'Respiration by decomposers'], answer: 1, why: 'Producers fix carbon by photosynthesis; every other trophic level gains it by feeding.' },
      { q: 'A zebra eats grass. In what form does carbon enter the zebra?', options: ['Carbon dioxide', 'Organic molecules in plant tissue', 'Nitrate ions'], answer: 1, why: 'The zebra digests plant material and absorbs organic molecules such as glucose and amino acids.' },
      { q: 'Why do food chains rarely have more than five trophic levels?', a: 'Energy and biomass are lost at each transfer, mostly as heat from respiration, so too little remains to support many levels.' }
    ]
  },
  {
    n: 4,
    scope: 'Core',
    code: '19.3.1',
    syllabus: 'The carbon cycle · respiration',
    title: 'Respiration: carbon goes back',
    text: 'Every living cell respires. Aerobic [[呼吸作用]] respiration uses oxygen to break down glucose, releasing energy, carbon dioxide and water. Plants, animals and decomposers all return carbon dioxide to the air.',
    equation: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy',
    example: 'Plants respire day and night. In daylight photosynthesis is usually faster, so the plant has a net uptake of CO₂.',
    images: [{ src: '/ppt-assets/lungs.png', alt: 'Anatomical illustration of human lungs and airways', caption: 'Lungs: gas exchange for aerobic respiration' }],
    checks: [
      { q: 'Which gas is released by respiration?', options: ['Oxygen', 'Carbon dioxide', 'Nitrogen'], answer: 1, why: 'Respiration releases CO₂ as glucose is broken down.' },
      { q: 'Do plants respire at night?', options: ['No, only in daylight', 'Yes, but photosynthesis has stopped', 'No, only animals respire'], answer: 1, why: 'Respiration happens all the time; without light, photosynthesis stops, so CO₂ is released.' },
      { q: 'A potted plant is sealed in a clear box in the dark. Predict what happens to the CO₂ concentration and explain.', a: 'It rises: photosynthesis has stopped but respiration continues in the plant and in soil microorganisms.' }
    ]
  },
  {
    n: 5,
    scope: 'Core',
    code: '19.3.1',
    syllabus: 'The carbon cycle · decomposition',
    title: 'Decomposition: the recycling crew',
    text: 'Fungi and bacteria act as [[分解者]] decomposers. They break down dead organisms, fallen leaves and waste such as faeces and urine. As they respire, they release carbon dioxide and return mineral ions to the soil. Warm, moist, aerobic conditions speed the process.',
    example: 'A fallen log is slowly converted into carbon dioxide, water and mineral ions.',
    images: [{ src: '/ppt-assets/fungus-log.jpg', alt: 'Fungi growing on a decaying log', caption: 'Fungi decomposing a fallen log' }],
    checks: [
      { q: 'Which organisms carry out decomposition?', options: ['Bacteria and fungi', 'Green plants', 'Herbivores'], answer: 0, why: 'Decomposers are mainly bacteria and fungi; they feed saprotrophically on dead matter.' },
      { q: 'How does decomposition return carbon to the atmosphere?', options: ['Decomposers photosynthesise', 'Decomposers respire, releasing CO₂', 'Carbon is burned'], answer: 1, why: 'Decomposers respire as they break down organic matter, releasing CO₂.' },
      { q: 'Why does a compost heap heat up?', a: 'Decomposers respire rapidly, releasing energy as heat; warm, moist, aerobic conditions speed decomposition.' }
    ]
  },
  {
    n: 6,
    scope: 'Core',
    code: '19.3.1',
    syllabus: 'The carbon cycle · formation of fossil fuels',
    title: 'Fossil fuels: carbon in the bank',
    text: 'If dead organisms are buried in low-oxygen conditions, they cannot be fully decomposed. Over millions of years, heat and pressure change them into [[化石燃料]] fossil fuels — coal from plant remains, and oil and gas from marine organisms. Carbon is locked underground.',
    example: 'Peat bogs and muddy lake beds are low-oxygen places where fossilisation can begin.',
    images: [{ src: '/ppt-assets/rock-strata.png', alt: 'Layers of sedimentary rock containing fossil fuel deposits', caption: 'Rock strata: carbon buried over millions of years' }],
    checks: [
      { q: 'Why must remains be buried in low-oxygen conditions?', options: ['To stop them being fully decomposed', 'To let them photosynthesise', 'To add nitrogen to them'], answer: 0, why: 'Without oxygen, decomposers cannot break the remains down completely.' },
      { q: 'What two conditions turn buried remains into fossil fuels?', options: ['Light and water', 'Heat and pressure', 'Oxygen and cold'], answer: 1, why: 'Heat and pressure act over millions of years.' },
      { q: 'Coal formed mainly from…', options: ['Marine animals', 'Plant remains', 'Volcanic rock'], answer: 1, why: 'Coal formed from plant remains; oil and gas mainly from marine organisms.' }
    ]
  },
  {
    n: 7,
    scope: 'Core',
    code: '19.3.1',
    syllabus: 'The carbon cycle · combustion',
    title: 'Combustion: carbon returns fast',
    text: 'Burning fossil fuels or biomass in oxygen releases carbon dioxide. [[燃燒]] Combustion returns carbon that had been stored underground for millions of years to the atmosphere — much faster than the cycle can remove it.',
    example: 'Coal, oil and natural gas are burned in power stations, factories, homes and vehicles.',
    images: [{ src: '/ppt-assets/power-station.jpg', alt: 'A power station with cooling towers and chimneys at dusk', caption: 'Burning fossil fuel releases stored carbon as CO₂' }],
    checks: [
      { q: 'What is released when a fossil fuel burns in oxygen?', options: ['Nitrogen gas', 'Carbon dioxide', 'Nitrate ions'], answer: 1, why: 'Carbon in the fuel combines with oxygen to form CO₂.' },
      { q: 'Why does combustion increase atmospheric CO₂?', options: ['It creates new carbon', 'It returns stored carbon to the air quickly', 'It stops photosynthesis'], answer: 1, why: 'The carbon already existed underground; burning releases it fast.' },
      { q: 'Give one reason atmospheric CO₂ has risen since the industrial revolution.', a: 'Humans burn fossil fuels and clear forests, releasing stored carbon faster than photosynthesis can remove it.' }
    ]
  },
  {
    n: 8,
    scope: 'Core',
    code: '19.3.1',
    syllabus: 'The carbon cycle · all six processes',
    title: 'The carbon cycle, all six steps',
    text: 'Put the six processes together and carbon forms a loop. Photosynthesis removes CO₂; feeding moves carbon into animals; respiration returns CO₂ from plants, animals and decomposers; decomposition breaks down dead matter; some carbon becomes fossil fuels; combustion releases it. No carbon is used up — it changes form and location.',
    example: 'Photosynthesis is the only process in this list that removes CO₂ from the air; respiration and combustion are the two that release it.',
    images: [{ src: '/ppt-assets/carbon-cycle-art.png', alt: 'Circular carbon cycle illustration linking the atmosphere, biomass and soil', caption: 'The carbon cycle: atmosphere, biomass and soil', focal: true }],
    checks: [
      { q: 'Name two processes that release CO₂ into the atmosphere.', options: ['Respiration and combustion', 'Photosynthesis and feeding', 'Decomposition and photosynthesis'], answer: 0, why: 'Respiration and combustion both release CO₂; photosynthesis removes it.' },
      { q: 'Which single process removes CO₂ from the atmosphere?', options: ['Respiration', 'Photosynthesis', 'Combustion'], answer: 1, why: 'Photosynthesis is the only removal process in the Core list.' },
      { q: 'A carbon atom is in a dead leaf. Describe two possible routes back to the atmosphere.', a: 'It could be decomposed by fungi or bacteria, which respire and release CO₂; or it could be buried, form a fossil fuel and later be burned (combustion).' }
    ]
  }
];

export const extendedPoints = [
  {
    n: 9,
    scope: 'Extended',
    code: '19.3.2',
    syllabus: 'Nitrogen cycle · why nitrogen is needed',
    title: 'The 78% problem',
    text: 'Air is about 78% nitrogen gas, yet plants cannot use it. N₂ is unreactive: its two atoms are joined by a very strong triple bond. Living things need nitrogen for [[氨基酸]] amino acids, [[蛋白質]] proteins (including enzymes), DNA and [[葉綠素]] chlorophyll — so nitrogen must first be converted into a usable compound.',
    example: 'Only nitrogen-fixing bacteria and lightning can break the N₂ bond naturally.',
    images: [{ src: '/ppt-assets/amino-acid.png', alt: 'Ball-and-stick model of an amino acid showing its nitrogen group', caption: 'Every amino acid contains nitrogen' }],
    checks: [
      { q: 'Name three substances in living organisms that contain nitrogen.', options: ['Proteins, DNA and chlorophyll', 'Glucose, starch and cellulose', 'Water, oxygen and CO₂'], answer: 0, why: 'Proteins (and their amino acids), DNA and chlorophyll all contain nitrogen.' },
      { q: 'Why can plants not use nitrogen gas directly?', options: ['It is too small', 'Its triple bond makes it unreactive', 'It is not in the air'], answer: 1, why: 'The N≡N triple bond is very strong, so plants cannot convert N₂ themselves.' },
      { q: 'A plant has plenty of N₂ around its leaves but yellowing leaves. Suggest a reason.', a: 'It lacks usable nitrogen (nitrate) in the soil, so it cannot make enough chlorophyll — N₂ in the air is unreactive and cannot be used directly.' }
    ]
  },
  {
    n: 10,
    scope: 'Extended',
    code: '19.3.2',
    syllabus: 'Nitrogen cycle · nitrogen fixation by lightning and bacteria',
    title: 'Nitrogen fixation: opening the door',
    text: '[[固氮作用]] Nitrogen fixation converts N₂ into ammonium ions (NH₄⁺) or nitrates. Nitrogen-fixing bacteria do it — free-living in the soil, or living in [[根瘤]] root nodules of legumes such as peas, beans and clover, where they receive glucose and supply the plant with nitrogen. Lightning fixes N₂ in the air into nitrogen oxides, which dissolve in rain and reach the soil as nitrate.',
    example: 'This is the main natural route from the huge N₂ reservoir into living things.',
    images: [
      { src: '/ppt-assets/root-nodules.jpg', alt: 'Close-up of root nodules on a legume root', caption: 'Root nodules: nitrogen-fixing bacteria inside a legume', focal: true },
      { src: '/ppt-assets/lightning-storm.jpg', alt: 'Lightning during a thunderstorm', caption: 'Lightning fixes nitrogen in the air' }
    ],
    checks: [
      { q: 'What is nitrogen fixation?', options: ['N₂ → ammonium or nitrate', 'Nitrate → N₂', 'Protein → ammonium'], answer: 0, why: 'Fixation converts unreactive N₂ into a usable nitrogen compound.' },
      { q: 'Name the two natural agents of nitrogen fixation.', options: ['Bacteria and lightning', 'Fungi and sunlight', 'Plants and animals'], answer: 0, why: 'Nitrogen-fixing bacteria and lightning both convert N₂.' },
      { q: 'What do legume plants gain from bacteria in their root nodules?', options: ['Usable nitrogen', 'Glucose', 'Oxygen'], answer: 0, why: 'The bacteria fix N₂ into ammonium; the plant supplies glucose in return.' }
    ]
  },
  {
    n: 11,
    scope: 'Extended',
    code: '19.3.2',
    syllabus: 'Nitrogen cycle · absorption of nitrate ions and production of amino acids',
    title: 'Absorption: nitrate into the plant',
    text: 'Plant roots absorb nitrate ions (NO₃⁻) from the soil solution by [[主動運輸]] active transport, which uses energy from respiration. The nitrate is used to make amino acids, and amino acids are joined to make proteins. Magnesium is also needed for chlorophyll, but that is a separate syllabus point.',
    example: 'Nitrate → amino acids → proteins. No nitrate means stunted growth and pale leaves.',
    images: [{ src: '/ppt-assets/root-hair-nitrate.png', alt: 'Diagram of a root hair cell absorbing nitrate ions from the soil', caption: 'Root hair cells absorb nitrate by active transport', focal: true }],
    checks: [
      { q: 'How do root hair cells take up nitrate ions?', options: ['Diffusion only', 'Active transport', 'Photosynthesis'], answer: 1, why: 'Active transport uses energy from respiration to move nitrate into the root.' },
      { q: 'What do plants make from nitrate?', options: ['Amino acids, then proteins', 'Glucose, then starch', 'Carbon dioxide'], answer: 0, why: 'Nitrogen from nitrate is built into amino acids and then proteins.' },
      { q: 'Why does a plant with damaged root hairs grow poorly even if the soil contains nitrate?', a: 'Fewer root hairs mean less surface area for absorption by active transport, so less nitrate enters and fewer amino acids and proteins can be made.' }
    ]
  },
  {
    n: 12,
    scope: 'Extended',
    code: '19.3.2',
    syllabus: 'Nitrogen cycle · feeding and digestion of proteins',
    title: 'Feeding: protein passes along',
    text: 'Animals eat plants or other animals. The proteins in food are digested by proteases into amino acids, which are absorbed into the blood. The animal then rebuilds them into its own proteins — muscle, enzymes, antibodies and more.',
    example: 'Digestion turns “someone else’s protein” into amino acids that can be reassembled.',
    flow: [
      { label: 'Protein in food', sub: 'plant or animal' },
      { label: 'Digested by proteases', sub: 'in the gut' },
      { label: 'Amino acids absorbed', sub: 'into the blood' },
      { label: 'Animal proteins built', sub: 'muscle, enzymes' }
    ],
    checks: [
      { q: 'Why must proteins be digested before absorption?', options: ['They are too large to cross the gut wall', 'They contain no nitrogen', 'They cannot be respired'], answer: 0, why: 'Proteins are large molecules; they are broken into amino acids that can be absorbed.' },
      { q: 'What are absorbed amino acids used for?', options: ['Making new proteins', 'Making starch', 'Fixing nitrogen'], answer: 0, why: 'The animal reassembles amino acids into its own proteins.' }
    ]
  },
  {
    n: 13,
    scope: 'Extended',
    code: '19.3.2',
    syllabus: 'Nitrogen cycle · deamination',
    title: 'Deamination: nitrogen leaves the body',
    text: 'The body cannot store excess amino acids. In the liver, [[脫氨基作用]] deamination removes the nitrogen-containing amino group. The rest is respired for energy or stored as fat, while the amino group becomes ammonia and then [[尿素]] urea, which the kidneys excrete in urine. This returns nitrogen to the soil cycle.',
    example: 'Deamination is why urine contains nitrogen — and why it can act as fertiliser (and as a pollutant).',
    flow: [
      { label: 'Excess amino acids', sub: 'cannot be stored' },
      { label: 'Liver removes NH₂', sub: 'deamination' },
      { label: 'Ammonia → urea', sub: 'in the liver' },
      { label: 'Kidneys → urine', sub: 'excreted' }
    ],
    checks: [
      { q: 'Where does deamination happen?', options: ['Liver', 'Kidney', 'Lungs'], answer: 0, why: 'The liver removes the amino group from excess amino acids.' },
      { q: 'What nitrogen-containing waste is produced?', options: ['Urea', 'Glucose', 'Nitrate'], answer: 0, why: 'Ammonia is converted to urea, which the kidneys excrete.' },
      { q: 'What happens to the rest of the amino acid after deamination?', options: ['It is respired for energy or stored as fat', 'It is excreted unchanged', 'It becomes chlorophyll'], answer: 0, why: 'The carbon skeleton is used for energy or stored; only the amino group is removed.' }
    ]
  },
  {
    n: 14,
    scope: 'Extended',
    code: '19.3.2',
    syllabus: 'Nitrogen cycle · decomposition of protein to ammonium ions',
    title: 'Decomposition: back to ammonium',
    text: 'Decomposers — bacteria and fungi — break down the proteins in dead plants and animals, and the urea in animal waste. The nitrogen is released into the soil as ammonium ions (NH₄⁺). This step recycles nitrogen from dead matter into a form that nitrifying bacteria can use.',
    example: 'Dead matter + decomposers → NH₄⁺ in the soil.',
    images: [{ src: '/ppt-assets/petri-dish.jpg', alt: 'A petri dish containing many bacterial colonies', caption: 'Bacterial colonies: decomposers at work' }],
    checks: [
      { q: 'What do decomposers release from proteins in dead matter?', options: ['Ammonium ions', 'Nitrogen gas', 'Glucose'], answer: 0, why: 'Decomposition releases nitrogen as ammonium ions in the soil.' },
      { q: 'Which organisms carry out this step?', options: ['Bacteria and fungi', 'Nitrifying bacteria only', 'Plants'], answer: 0, why: 'Decomposers include bacteria and fungi.' },
      { q: 'Which nitrogen compound is found in urine and also broken down by decomposers?', options: ['Urea', 'Nitrate', 'Chlorophyll'], answer: 0, why: 'Decomposers break down urea as well as proteins.' }
    ]
  },
  {
    n: 15,
    scope: 'Extended',
    code: '19.3.2',
    syllabus: 'Nitrogen cycle · nitrification',
    title: 'Nitrification: ammonium to nitrate',
    text: '[[硝化作用]] Nitrification is a two-step oxidation carried out by nitrifying bacteria in the soil. First, ammonium ions are oxidised to nitrite ions (NO₂⁻); then other nitrifying bacteria oxidise nitrite to nitrate (NO₃⁻). Both steps need oxygen, so well-aerated soil nitrifies fastest.',
    equation: 'NH₄⁺ → NO₂⁻ → NO₃⁻   (nitrifying bacteria, O₂ required)',
    example: 'Nitrification turns ammonium from dead matter into the nitrate that roots can absorb.',
    flow: [
      { label: 'NH₄⁺', sub: 'ammonium' },
      { label: 'NO₂⁻', sub: 'nitrite' },
      { label: 'NO₃⁻', sub: 'nitrate' }
    ],
    checks: [
      { q: 'What is nitrification?', options: ['Ammonium → nitrite → nitrate', 'Nitrate → nitrogen gas', 'Nitrogen gas → ammonium'], answer: 0, why: 'Nitrifying bacteria oxidise ammonium to nitrite, then nitrate.' },
      { q: 'Why does nitrification need oxygen?', options: ['It is an oxidation carried out by aerobic bacteria', 'The bacteria photosynthesise', 'Oxygen is a product'], answer: 0, why: 'Nitrifying bacteria need aerobic conditions to oxidise the ions.' },
      { q: 'Which ion do plant roots absorb after nitrification?', options: ['Nitrate (NO₃⁻)', 'Nitrogen gas', 'Protein'], answer: 0, why: 'Roots absorb nitrate ions by active transport.' }
    ]
  },
  {
    n: 16,
    scope: 'Extended',
    code: '19.3.2',
    syllabus: 'Nitrogen cycle · denitrification',
    title: 'Denitrification: back to the air',
    text: '[[脫氮作用]] Denitrification converts nitrate ions back into nitrogen gas. Denitrifying bacteria do this in waterlogged, oxygen-poor (anaerobic) soil, where they use nitrate instead of oxygen. It reduces the nitrate available to plants — which is why waterlogged fields need drainage.',
    example: 'Rice paddies are waterlogged on purpose; denitrification there is one reason they need careful fertiliser management.',
    images: [{ src: '/ppt-assets/rice-paddy.jpg', alt: 'A flooded rice paddy with rice plants growing in water', caption: 'Waterlogged paddy soil: denitrification is favoured' }],
    checks: [
      { q: 'What is denitrification?', options: ['Nitrate → nitrogen gas', 'Nitrogen gas → ammonium', 'Ammonium → nitrate'], answer: 0, why: 'Denitrifying bacteria reduce nitrate to N₂ gas.' },
      { q: 'In what soil conditions does it happen fastest?', options: ['Waterlogged, oxygen-poor soil', 'Dry, well-aerated soil', 'Frozen soil'], answer: 0, why: 'Anaerobic conditions favour denitrifying bacteria.' },
      { q: 'Explain why draining a waterlogged field can increase the nitrate available to crops.', a: 'Drainage adds oxygen: nitrifying bacteria work faster (ammonium → nitrate) and denitrifying bacteria are inhibited (nitrate is not converted to N₂), so more nitrate remains for the crop.' }
    ]
  },
  {
    n: 17,
    scope: 'Extended',
    code: '19.3.3',
    syllabus: 'Roles of microorganisms · decomposition, nitrification, nitrogen fixation, denitrification',
    title: 'Four microbial jobs',
    text: 'Cambridge limits this objective to four roles: decomposition, nitrification, nitrogen fixation and denitrification. Learn each microbe by its starting material and product — not by its genus name. Generic names such as Rhizobium are not required.',
    roles: [
      ['Decomposers', 'bacteria and fungi', 'dead matter → NH₄⁺'],
      ['Nitrifying bacteria', 'aerobic soil', 'NH₄⁺ → NO₂⁻ → NO₃⁻'],
      ['Nitrogen-fixing bacteria', 'soil or root nodules', 'N₂ → NH₄⁺'],
      ['Denitrifying bacteria', 'waterlogged soil', 'NO₃⁻ → N₂']
    ],
    checks: [
      { q: 'Which microorganisms convert nitrate to nitrogen gas?', options: ['Denitrifying bacteria', 'Nitrifying bacteria', 'Decomposers'], answer: 0, why: 'Denitrifying bacteria reduce nitrate to N₂ in anaerobic soil.' },
      { q: 'Which microorganisms convert nitrogen gas to ammonium?', options: ['Nitrogen-fixing bacteria', 'Denitrifying bacteria', 'Nitrifying bacteria'], answer: 0, why: 'Nitrogen-fixing bacteria convert N₂ into ammonium ions.' },
      { q: 'Which process is NOT carried out by bacteria?', options: ['Lightning fixation', 'Nitrification', 'Denitrification'], answer: 0, why: 'Lightning fixes nitrogen physically; the other two are bacterial.' }
    ]
  },
  {
    n: 18,
    scope: 'Extended',
    code: '19.3.2',
    syllabus: 'Nitrogen cycle · putting the steps together',
    title: 'The nitrogen cycle, closed',
    text: 'Follow the loop: fixation adds usable nitrogen; nitrification makes nitrate; plants absorb it and build proteins; animals eat and digest those proteins; deamination and death return nitrogen to the soil; decomposers release ammonium; nitrification makes nitrate again. Denitrification returns N₂ to the air, closing the loop.',
    example: 'Soil conditions decide the balance: aerated soil favours nitrification; waterlogged soil favours denitrification.',
    checks: [
      { q: 'Which process returns N₂ to the atmosphere?', options: ['Denitrification', 'Nitrification', 'Decomposition'], answer: 0, why: 'Denitrification converts nitrate back to nitrogen gas.' },
      { q: 'Which two processes make nitrogen available to plants?', options: ['Nitrogen fixation and nitrification', 'Denitrification and deamination', 'Respiration and combustion'], answer: 0, why: 'Fixation and nitrification produce ammonium and nitrate that plants can use.' },
      { q: 'Describe the route of a nitrogen atom from N₂ in the air to a protein in a fox.', a: 'Fixation by bacteria (N₂ → NH₄⁺), nitrification (NH₄⁺ → NO₃⁻), absorption by a plant, amino acids → plant proteins, eaten by a herbivore, digested to amino acids, rebuilt into animal proteins; the fox eats the herbivore.' }
    ]
  },
  {
    n: 19,
    scope: 'Extended',
    code: '20.3.4',
    syllabus: 'Application · eutrophication (Supplement, Chapter 20)',
    title: 'When the cycle leaks: eutrophication',
    text: 'Fertilisers add nitrate to soil, but rain can wash it into streams and lakes. The extra nitrate causes an [[藻華]] algal bloom; the algae block light, so underwater plants die. Decomposers then multiply and respire, using up dissolved oxygen — and fish and other animals may suffocate. [[優養化]] Eutrophication is a Supplement application from 20.3, not part of 19.3 itself.',
    chain: ['Nitrate runoff', 'Algal bloom blocks the light', 'Underwater plants die; decomposers multiply', 'Oxygen falls; animals may suffocate'],
    images: [{ src: '/ppt-assets/algal-bloom.jpg', alt: 'Aerial view of a lake covered by a green algal bloom', caption: 'An algal bloom: too much nitrate in the water' }],
    checks: [
      { q: 'What causes the algal bloom?', options: ['Extra nitrate (and phosphate) in the water', 'Less sunlight', 'More oxygen'], answer: 0, why: 'Nitrate is a limiting nutrient; extra nitrate lets algae grow rapidly.' },
      { q: 'Why do fish die after the bloom?', options: ['Decomposers use up dissolved oxygen', 'Algae eat the fish', 'Nitrate poisons them directly'], answer: 0, why: 'Decomposers respire as they break down dead algae and plants, depleting oxygen.' },
      { q: 'How can farmers reduce eutrophication without losing yield?', a: 'Apply fertiliser at the right rate and time, avoid application before rain, use buffer strips or cover crops, and test soil so only the needed nitrate is added.' }
    ]
  }
];

export const carbonJourney = [
  {
    prompt: 'The atom is CO₂ floating past an oak leaf. How does it get inside?',
    options: ['It diffuses through a stoma for photosynthesis', 'The leaf eats it during feeding', 'It is absorbed by the roots as nitrate'],
    answer: 0,
    why: 'CO₂ diffuses through stomata into chloroplasts and is fixed into glucose by photosynthesis.'
  },
  {
    prompt: 'Now the carbon is in glucose inside the leaf. A caterpillar eats the leaf. Where is the carbon?',
    options: ['In the caterpillar, as organic molecules', 'Back in the air as CO₂', 'In the soil as nitrate'],
    answer: 0,
    why: 'Feeding transfers carbon along the food chain. The caterpillar digests and absorbs the plant’s organic molecules.'
  },
  {
    prompt: 'A bird eats the caterpillar. Later, the bird respires. What happens to the carbon?',
    options: ['It returns to the air as CO₂', 'It becomes nitrogen gas', 'It turns into nitrate in the soil'],
    answer: 0,
    why: 'Respiration breaks down glucose and releases CO₂ — the carbon is back in the atmosphere.'
  },
  {
    prompt: 'A leaf falls into a bog, is buried for millions of years, then dug up and burned. What happened?',
    options: ['It became fossil fuel; combustion released its carbon', 'It became nitrate; plants absorbed it', 'It became nitrogen gas; bacteria fixed it'],
    answer: 0,
    why: 'Buried remains form fossil fuels under heat and pressure; combustion returns the carbon to the air as CO₂.'
  }
];

export const nitrogenJourney = [
  {
    prompt: 'Air is 78% nitrogen. Which form can a plant’s roots actually absorb?',
    options: ['N₂ gas', 'Nitrate ions (NO₃⁻)', 'Protein'],
    answer: 1,
    why: 'Roots absorb nitrate ions by active transport. N₂ is unreactive and protein is too large.'
  },
  {
    prompt: 'Which two things can turn N₂ into a usable nitrogen compound?',
    options: ['Bacteria and lightning', 'Sunlight and water', 'Fungi and viruses'],
    answer: 0,
    why: 'Nitrogen-fixing bacteria and lightning both convert N₂ into ammonium or nitrate.'
  },
  {
    prompt: 'A farmer accidentally waterlogs a field. What happens to the nitrate?',
    options: ['Denitrifying bacteria convert it to N₂', 'Nitrifying bacteria make more nitrate', 'Plants absorb more nitrate'],
    answer: 0,
    why: 'In anaerobic soil, denitrifying bacteria use nitrate instead of oxygen and release N₂ — so nitrate falls.'
  }
];

export const nitrogenProcesses = {
  fixation: {
    title: 'Nitrogen fixation',
    equation: 'N₂ → NH₄⁺',
    tags: ['Nitrogen-fixing bacteria', 'Aerobic or anaerobic'],
    text: 'Bacteria convert unreactive nitrogen gas into ammonium ions. Some live free in the soil; others live in root nodules of legumes such as peas, beans and clover, receiving glucose from the plant in return. This is the main natural route from the N₂ reservoir into living things.'
  },
  lightning: {
    title: 'Lightning fixation',
    equation: 'N₂ + O₂ → nitrogen oxides → NO₃⁻ in rain',
    tags: ['Lightning', 'Not a microorganism'],
    text: 'The energy of lightning breaks the N₂ triple bond. Nitrogen oxides form, dissolve in rainwater and reach the soil as nitrate. It is a small but real input to the nitrogen cycle — and a favourite exam distinction.'
  },
  nitrification: {
    title: 'Nitrification',
    equation: 'NH₄⁺ → NO₂⁻ → NO₃⁻',
    tags: ['Nitrifying bacteria', 'Needs oxygen'],
    text: 'Two groups of nitrifying bacteria oxidise ammonium to nitrite, then nitrite to nitrate. The reactions are oxidations, so they need aerobic soil. Nitrate is the form plant roots absorb.'
  },
  absorption: {
    title: 'Absorption of nitrate',
    equation: 'NO₃⁻ (soil) → root hair cell → amino acids → proteins',
    tags: ['Plant roots', 'Active transport'],
    text: 'Root hair cells take up nitrate ions by active transport, using energy from respiration. The nitrogen is built into amino acids, which are joined into proteins. Magnesium is also needed for chlorophyll, but that belongs to a different syllabus point.'
  },
  feeding: {
    title: 'Feeding and digestion',
    equation: 'plant protein → amino acids → animal protein',
    tags: ['Animals', 'Proteases'],
    text: 'Animals eat plants or other animals. Proteases digest the proteins into amino acids, which are absorbed and rebuilt into the animal’s own proteins — muscle, enzymes, antibodies.'
  },
  deamination: {
    title: 'Deamination',
    equation: 'excess amino acid → NH₂ removed → ammonia → urea',
    tags: ['Liver', 'Kidneys excrete urea'],
    text: 'The liver removes the nitrogen-containing amino group from excess amino acids. The rest is respired or stored as fat. The amino group becomes ammonia, then urea, which the kidneys excrete in urine — returning nitrogen to the soil cycle.'
  },
  decomposition: {
    title: 'Decomposition',
    equation: 'protein / urea → NH₄⁺',
    tags: ['Bacteria and fungi', 'Warm, moist, aerobic'],
    text: 'Decomposers break down proteins in dead plants and animals, and urea in animal waste, releasing ammonium ions into the soil. This is the recycling step that feeds nitrification.'
  },
  denitrification: {
    title: 'Denitrification',
    equation: 'NO₃⁻ → N₂',
    tags: ['Denitrifying bacteria', 'Waterlogged, anaerobic'],
    text: 'In waterlogged, oxygen-poor soil, denitrifying bacteria use nitrate instead of oxygen and release nitrogen gas. Nitrate available to plants falls — which is why waterlogged fields are drained.'
  }
};

export const microbes = [
  { id: 'decomposers', name: 'Decomposers', sub: 'bacteria and fungi', job: 'Break down dead organisms and waste, releasing ammonium ions.' },
  { id: 'nitrifying', name: 'Nitrifying bacteria', sub: 'aerobic soil', job: 'Oxidise ammonium to nitrite, then nitrite to nitrate.' },
  { id: 'fixing', name: 'Nitrogen-fixing bacteria', sub: 'soil or root nodules', job: 'Convert nitrogen gas into ammonium ions.' },
  { id: 'denitrifying', name: 'Denitrifying bacteria', sub: 'waterlogged soil', job: 'Convert nitrate into nitrogen gas.' },
  { id: 'lightning', name: 'Lightning', sub: 'not a microorganism', job: 'Fix nitrogen gas into nitrogen oxides that reach the soil as nitrate.', trap: true }
];
