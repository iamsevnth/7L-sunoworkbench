/**
 * Dedicated sonic lineage groups for distinct EDM / bass / trap sibling sub-genres so
 * closely related genres (riddim vs wobble vs tearout vs brostep vs deathstep; drumstep vs DnB;
 * future house vs future beats; EDM trap vs trap rap) preserve their unmistakable sonic signatures
 * while still offering 3–4 genuinely distinct variations per sub-genre.
 */
import type { GenreArchetype } from "./archetypes.ts";

/* ------------------------------------------------------------------------------------------ */
/* Riddim (minimal stomping repetition, two-note motifs, silent gaps; zero wobble/LFO/wub)    */
/* ------------------------------------------------------------------------------------------ */
export const RIDDIM_ARCHETYPES: GenreArchetype[] = [
  {
    id: "riddim-minimal-stomp",
    family: "riddim",
    label: "Minimal Two-Note Stomp",
    signals: /minimal|stomp|two[- ]?note|clean|classic|bouncy|groove/i,
    pocket: [
      "sparse half-time riddim stomp locking heavy kicks with crisp claps on beat three",
      "hypnotic minimal stomp groove with punchy kicks, dry claps, and open rhythmic pockets",
    ],
    verseMotion: [
      "dry sub pulses and restrained percussive ticks set up wide minimal tension",
      "sparse echoing synth hits and clipped hi-hat ticks leave stark open space",
    ],
    liftAction: [
      "a stark silent gap and tight clap pickup drop cleanly into a repeating two-note motif",
      "a crisp bar of silence snaps straight into a hypnotic quarter-note stomp drop",
    ],
    leadAction: [
      "a repetitive two-note squared synth motif hammers rhythmically across open silent gaps",
      "clipped metallic quarter-note stabs repeat hypnotically over the sparse stomp",
    ],
    bassAction: [
      "squared choppy bass pulses hammer in a minimal two-note pattern with clean silent gaps",
      "clean centered sub punches lock tightly under every repeating quarter-note bass hit",
    ],
    vocalDelivery: [
      "clipped rhythmic chant accents punctuating the silent gaps before each drop",
      "dry shouted one-shot vocal chops triggering right before the beat-three clap",
    ],
    mixSpace: [
      "dry punchy transients, surgical silent gaps, massive centered mono sub",
      "clean uncrowded midrange, tight clap crack, stark stereo motif focus",
    ],
  },
  {
    id: "riddim-metallic-chug",
    family: "riddim",
    label: "Metallic Trench Stomp",
    signals: /metallic|dark|trench|heavy|underground|gritty|cyber/i,
    pocket: [
      "heavy underground half-time stomp with metallic clap layers and dry kick thump",
      "raw stripped stomp beat driving deep kicks and sharp offbeat rim clicks",
    ],
    verseMotion: [
      "dark metallic pings and ticking hats build underground club tension",
      "hollow resonant synth pulses echo across sparse sub groundwork",
    ],
    liftAction: [
      "a sudden silent cut and dry snare hit slam into a relentless repeating stomp drop",
      "stripped percussive ticks pause for a beat before slamming into the main motif",
    ],
    leadAction: [
      "hollow metallic two-note synth patterns bounce with hypnotic underground swing",
      "phase-shifted resonant stabs repeat in tight syncopated clusters between claps",
    ],
    bassAction: [
      "hollow metallic bass pulses chug in repeating quarter-note phrases over clean sub",
      "choppy squared sub-and-mid bass hits lock in hypnotic call-and-response motifs",
    ],
    vocalDelivery: [
      "short dry vocal one-shots slicing cleanly into the pre-drop silent pocket",
      "pitched dark chant fragments accenting every fourth bar of the stomp",
    ],
    mixSpace: [
      "surgical dry headroom, tight centered sub weight, crisp metallic midrange bite",
      "stark contrast between silent gaps and heavy hits, punchy snare snap",
    ],
  },
  {
    id: "riddim-bouncy-swing",
    family: "riddim",
    label: "Swung Flow Stomp",
    signals: /swing|swung|bounce|bouncy|funky|playful|groove|briddim/i,
    pocket: [
      "swung half-time stomp with bouncy kick placement and crisp snappy claps",
      "groovy stripped stomp drums pairing bouncy offbeat hats with punchy beat-three claps",
    ],
    verseMotion: [
      "bouncy muted synth plucks and crisp open hats establish playful club momentum",
      "minimal rhythmic clicks and filtered chord echoes tease the swung groove",
    ],
    liftAction: [
      "a playful one-beat silent fakeout launches into a bouncy repeating motif drop",
      "tight percussion stops snap straight into an infectious swung stomp drop",
    ],
    leadAction: [
      "bouncy formant-filtered two-note synth hooks hop briskly across the swung groove",
      "tight rubbery repeating stabs dance playfully between crisp clap accents",
    ],
    bassAction: [
      "bouncy choppy bass stabs lock with a clean sub floor in a tight repeating groove",
      "swung quarter-note bass motifs punctuate the pockets with punchy low-end clarity",
    ],
    vocalDelivery: [
      "playful chopped vocal one-shots bouncing right across the silent pockets",
      "rhythmic hype callouts dropping crisply before each swung beat-three clap",
    ],
    mixSpace: [
      "snappy dry clap punch, clean bouncy sub weight, crisp wide percussion detail",
      "tight rhythmic separation, uncluttered silent gaps, punchy forward midrange",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* Wobble Bass (rounded LFO wobble movement; zero two-note/stomp/silent gaps/riddim)          */
/* ------------------------------------------------------------------------------------------ */
export const WOBBLE_ARCHETYPES: GenreArchetype[] = [
  {
    id: "wobble-deep-lfo",
    family: "wobble",
    label: "Deep Rounded LFO",
    signals: /deep|dark|rounded|classic|sub|hypnotic|night/i,
    pocket: [
      "steady half-time dubstep groove pairing deep rounded kicks with crisp snares and airy hats",
      "fluid half-time drums locking warm kicks, snappy snares, and swung hi-hat subdivisions",
    ],
    verseMotion: [
      "warm filtered pads and echoing synth chimes open spacious nocturnal verses",
      "subtle sub swells and dub-delayed plucks build low-end anticipation",
    ],
    liftAction: [
      "rising filter sweeps and crisp hat rolls glide smoothly into a heavy LFO wobble drop",
      "swelling noise risers open smoothly into a deep rolling wobble bass drop",
    ],
    leadAction: [
      "warm resonant synth arpeggios weave smoothly above the rolling low-end modulation",
      "airy dub-delayed synth chords float over fluid rhythmic filter sweeps",
    ],
    bassAction: [
      "rounded LFO wobble bass pulses smoothly in shifting triplet and eighth-note filter sweeps",
      "deep warm wobble bass rolls through expressive LFO rate changes over clean sine sub",
    ],
    vocalDelivery: [
      "smooth spaced-out vocal chops floating gently above the rolling wobble motion",
      "cool soulful vocal phrases drifting cleanly over the deep LFO bass floor",
    ],
    mixSpace: [
      "massive clean centered sub, warm rounded low-mid wobble body, crisp stereo snare",
      "spacious dub-delay atmosphere, smooth uncluttered highs, tight low-end control",
    ],
  },
  {
    id: "wobble-bouncy-triplet",
    family: "wobble",
    label: "Triplet Rate-Switch Wobble",
    signals: /triplet|bouncy|kinetic|club|energetic|fast|playful/i,
    pocket: [
      "lively half-time club drums with snappy claps, bouncy kicks, and shuffling hi-hats",
      "punchy syncopated half-time drums propelled by crisp rim taps and bright hats",
    ],
    verseMotion: [
      "bright rhythmic synth plucks and crisp shaker patterns build lively club energy",
      "filtered chord bounces and tight drum fills prime the floor",
    ],
    liftAction: [
      "accelerating snare builds and rising pitch sweeps launch into a bouncy LFO wobble drop",
      "snappy drum fills open cleanly into an energetic triplet wobble bass drop",
    ],
    leadAction: [
      "bright glassy synth hooks bounce cheerfully between shifting LFO bass accents",
      "energetic chopped synth stabs trade lively call-and-response with the modulated low end",
    ],
    bassAction: [
      "elastic LFO wobble bass flips cleanly between quarter-note and triplet filter swells",
      "bouncy modulated wobble bass grooves tightly around the punchy half-time kick",
    ],
    vocalDelivery: [
      "upbeat chopped vocal phrases riding cleanly over the triplet wobble bounce",
      "crisp rhythmic vocal throws echoing smoothly across the wide stereo field",
    ],
    mixSpace: [
      "punchy upfront snare snap, tight rounded wobble midrange, clean mono sub foundation",
      "lively wide stereo modulation, crisp bright hi-hats, controlled club low end",
    ],
  },
  {
    id: "wobble-acid-filter",
    family: "wobble",
    label: "Resonant Acid Wobble",
    signals: /acid|resonant|squelch|weird|psychedelic|experimental/i,
    pocket: [
      "rolling half-time breakbeat-tinged drums with crisp snares and tight ghost percussion",
      "nimble half-time percussion pairing dry kicks with crisp syncopated hi-hat work",
    ],
    verseMotion: [
      "bubbling resonant filter sequences and airy pads drift across a hypnotic intro",
      "evolving analog synth textures and sparse percussion build psychedelic pull",
    ],
    liftAction: [
      "sweeping resonant filter climbs launch directly into a squelchy LFO wobble drop",
      "swirling phaser sweeps break cleanly into a fluid acid-filter wobble drop",
    ],
    leadAction: [
      "resonant acid-tinted synth leads twist playfully above the swirling LFO modulation",
      "liquid filter-swept synth textures shimmer across the stereo image",
    ],
    bassAction: [
      "squelchy resonant LFO wobble bass bends fluidly across shifting filter cutoffs",
      "saturated liquid wobble bass glides with dynamic LFO rate modulation over pure sub",
    ],
    vocalDelivery: [
      "psychedelic delayed vocal chops weaving cleanly through the resonant filter sweeps",
      "airy whispered vocal hooks floating softly over the fluid bass modulation",
    ],
    mixSpace: [
      "wide swirling filter stereo field, tight clean mono sub, crisp dry drum punch",
      "detailed resonant midrange clarity, open atmospheric air, balanced sub weight",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* Tearout (raw rapid-fire metallic/abrasive grind; zero screech/fry/gang shout/talking/siren)*/
/* ------------------------------------------------------------------------------------------ */
export const TEAROUT_ARCHETYPES: GenreArchetype[] = [
  {
    id: "tearout-rapid-grind",
    family: "tearout",
    label: "Rapid-Fire Metallic Grind",
    signals: /rapid|grind|metallic|raw|heavy|aggressive|industrial|festival/i,
    pocket: [
      "punishing tearout drums hammering distorted kicks and razor-crisp metallic snares at relentless intensity",
      "brutal half-time tearout percussion slamming clipped kicks, industrial clanks, and gunfire hi-hats",
    ],
    verseMotion: [
      "cold industrial synth alarms and distant metallic scrapes build stark apocalyptic tension",
      "tense distorted sub rumbles and sparse mechanical clicks coil tightly before impact",
    ],
    liftAction: [
      "rapid-fire snare machine-gun rolls slam violently into an abrasive tearout drop",
      "escalating metallic impact sweeps detonate straight into a relentless grinding drop",
    ],
    leadAction: [
      "razor-sharp metallic synth impacts shred aggressively across rapid-fire sixteenth bursts",
      "abrasive distorted industrial stabs strike with relentless mechanical precision",
    ],
    bassAction: [
      "rapid-fire abrasive gun-bass bursts grind relentlessly over a clipped heavy sub floor",
      "raw distorted metallic bass machines hammer in blistering sixteenth-note barrages",
    ],
    vocalDelivery: [
      "aggressive chopped vocal bursts slicing cleanly before each relentless tearout impact",
      "distorted dark vocal stabs punctuating the brutal rhythmic transitions",
    ],
    mixSpace: [
      "clipped aggressive drum transients, razor-sharp metallic midrange, seismic mono sub weight",
      "ultra-dense loud impact clarity, wide industrial percussion stereo spread, tight low-end control",
    ],
  },
  {
    id: "tearout-industrial-slam",
    family: "tearout",
    label: "Industrial Cyber Slam",
    signals: /industrial|cyber|mechanical|dark|deep|machine|warfare/i,
    pocket: [
      "crushing industrial tearout drums driving heavyweight mechanical kicks and anvil-like snares",
      "relentless half-time machine drums pairing slammed kicks with sharp metallic percussion",
    ],
    verseMotion: [
      "cavernous industrial drones and cold metallic chimes create bleak mechanical pressure",
      "sparse glitchy hydraulic clicks and low distorted pulses build relentless dread",
    ],
    liftAction: [
      "thunderous metallic percussion fills smash into a brutal rapid-fire industrial drop",
      "escalating distorted risers cut sharply into a grinding heavyweight tearout drop",
    ],
    leadAction: [
      "cold mechanical synth blades slice across heavy industrial drum hits",
      "abrasive warped metallic harmonics tear through the dense relentless groove",
    ],
    bassAction: [
      "grinding industrial machine bass slams in rapid-fire distorted bursts over deep sub",
      "abrasive metallic low-end barrages lock relentlessly beneath anvil snare cracks",
    ],
    vocalDelivery: [
      "clipped dark robotic vocal chops cutting starkly through the mechanical tension",
      "raw aggressive one-shot vocal fragments landing hard before the beat-three slam",
    ],
    mixSpace: [
      "thunderous distorted sub impact, piercing metallic midrange grit, crisp wide industrial FX",
      "tight mechanical transient separation, monumental low-end weight, raw punchy snares",
    ],
  },
  {
    id: "tearout-double-barrage",
    family: "tearout",
    label: "Relentless Double-Time Barrage",
    signals: /fast|double|barrage|chaotic|wild|intense|mosh/i,
    pocket: [
      "ferocious tearout rhythm switching seamlessly between heavy half-time slams and rapid-fire double-time kicks",
      "relentless high-impact tearout drums with blazing fast snare hits and crisp metallic cymbals",
    ],
    verseMotion: [
      "pulsing abrasive synth risers and tight percussive rolls surge rapidly toward impact",
      "tense metallic synth stabs accelerate relentlessly over sub pressure",
    ],
    liftAction: [
      "blistering rapid-fire kick rolls crash directly into an explosive abrasive tearout drop",
      "a split-second hard cut ignites an unstoppable grinding bass barrage",
    ],
    leadAction: [
      "blistering metallic synth bursts fire rapidly across the intense relentless beat",
      "abrasive distorted lead shards cut fiercely over crashing industrial cymbals",
    ],
    bassAction: [
      "relentless rapid-fire grinding bass volleys tear across a slammed mono sub foundation",
      "raw abrasive distorted bass hits pummel in relentless syncopated waves",
    ],
    vocalDelivery: [
      "ferocious chopped vocal bursts firing right ahead of the rapid-fire snare slam",
      "gritty distorted chant stabs fueling the relentless high-energy switch-ups",
    ],
    mixSpace: [
      "maximum transient punch, aggressive abrasive midrange grit, rock-solid centered sub",
      "crisp wide cymbal crash air, tight low-mid control, blistering drum impact",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* Brostep (screech, fry, talking growl, gang shouts; zero rapid-fire/grind/abrasive/horror)  */
/* ------------------------------------------------------------------------------------------ */
export const BROSTEP_ARCHETYPES: GenreArchetype[] = [
  {
    id: "brostep-screech-anthem",
    family: "brostep",
    label: "Screech & Fry Mainstage",
    signals: /screech|fry|mainstage|festival|anthem|energetic|hype|classic/i,
    pocket: [
      "punchy mainstage brostep drums driving booming kicks, huge stadium snares, and crisp crash cymbals",
      "explosive half-time brostep beat locking weighty kicks with cracking layered snares and brisk hats",
    ],
    verseMotion: [
      "bright soaring synth leads and dramatic chord builds charge up festival anticipation",
      "energetic arpeggiated synths and punchy risers ramp up big crowd tension",
    ],
    liftAction: [
      "classic accelerating snare rolls and gang shouts erupt into a massive screech-and-growl drop",
      "rising synth sirens and upbeat vocal callouts launch straight into an explosive brostep drop",
    ],
    leadAction: [
      "searing metallic screech leads and high-voltage fry synths soar above the big half-time snare",
      "bright electric synth melodies clash energetically with wild talking bass fills",
    ],
    bassAction: [
      "gnarly FM talking growl bass and metallic screech-fry swells trade lively call-and-response over clean sub",
      "articulate formant growl bass and crisp fry stabs bounce energetically around the huge snare",
    ],
    vocalDelivery: [
      "hype gang shouts and chopped vocal callouts igniting right before each drop",
      "energetic pitched vocal hooks soaring brightly through the breakdown before the growl drop",
    ],
    mixSpace: [
      "huge punchy stadium snare, bright forward screech-and-growl mids, clean centered sub",
      "wide shimmering festival stereo spread, crisp cymbal sparkle, tight punchy low end",
    ],
  },
  {
    id: "brostep-talking-bounce",
    family: "brostep",
    label: "Talking Growl Bounce",
    signals: /talking|growl|bounce|bouncy|funky|groovy|club/i,
    pocket: [
      "bouncy half-time brostep groove locking snappy punchy snares with lively offbeat hats",
      "tight high-energy brostep drums with crisp rim accents, booming kicks, and punchy claps",
    ],
    verseMotion: [
      "playful chopped synth hooks and crisp drum grooves carry upbeat club verses",
      "bright funky synth stabs and sweeping filter lifts keep the momentum moving",
    ],
    liftAction: [
      "snappy snare-roll fills and hype gang shouts launch into a bouncy talking-growl drop",
      "rising pitch sweeps and cheeky vocal chops snap right into a lively brostep drop",
    ],
    leadAction: [
      "electric high-register screech fills answer upbeat choppy synth hooks",
      "bright crisp synth leads dart playfully above heavy talking bass rhythms",
    ],
    bassAction: [
      "expressive vowel talking growl bass and crisp bit-fry accents groove over punchy sub",
      "bouncy formant-sculpted growl phrases answer metallic screech stabs in tight rhythmic pockets",
    ],
    vocalDelivery: [
      "punchy gang shouts and chopped vocal ad-libs driving infectious crowd energy",
      "bright upbeat vocal phrases riding smoothly through the melodic pre-drop build",
    ],
    mixSpace: [
      "crisp upfront snare snap, hyper-articulate vowel growl clarity, tight mono sub floor",
      "wide lively stereo synth fills, bright clean top end, punchy club dynamics",
    ],
  },
  {
    id: "brostep-melodic-fry",
    family: "brostep",
    label: "Euphoric Screech Crossover",
    signals: /melodic|euphoric|emotional|soaring|bright|vocal/i,
    pocket: [
      "driving half-time brostep drums pairing deep kicks with big reverbed stadium snares",
      "dynamic mainstage half-time drums shifting from tight verse clicks to massive chorus snares",
    ],
    verseMotion: [
      "lush bright synth chords and glassy bell plucks carry emotive spacious verses",
      "shimmering pad swells and crisp arpeggios build soaring melodic anticipation",
    ],
    liftAction: [
      "soaring chord swells, snare rolls, and gang shouts burst into a dazzling screech-and-growl drop",
      "bright pitched risers launch cleanly into an explosive melodic brostep drop",
    ],
    leadAction: [
      "bright detuned chord leads intertwine with searing metallic screech-and-fry phrases",
      "soaring synth hooks cut cleanly above energetic talking growl answers",
    ],
    bassAction: [
      "punchy talking FM growl bass and bright fry swells surge beneath wide chord stacks",
      "articulate formant growls and clean centered sub punch hard on every half-time beat",
    ],
    vocalDelivery: [
      "soaring emotive vocal hooks in the breakdown backed by punchy hype shouts into the drop",
      "clear expressive topline phrasing contrasting with high-energy drop vocal chops",
    ],
    mixSpace: [
      "glossy wide stereo synth chords, crisp cutting growl presence, solid centered sub",
      "bright sparkling highs, huge snare impact, clean vocal-and-lead separation",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* Deathstep (dark, ominous, horror, dissonant, crushing crawl; zero screech/fry/gang/siren)  */
/* ------------------------------------------------------------------------------------------ */
export const DEATHSTEP_ARCHETYPES: GenreArchetype[] = [
  {
    id: "deathstep-horror-crawl",
    family: "deathstep",
    label: "Ominous Horror Crawl",
    signals: /horror|ominous|dark|crawl|demonic|eerie|cinematic/i,
    pocket: [
      "sludgy crushing deathstep drums dragging thunderous low-tuned kicks and cavernous booming snares",
      "heavy ominous half-time deathstep beat crawling with massive dark kicks and shattering metallic crashes",
    ],
    verseMotion: [
      "eerie dissonant horror drones and shadowy echoing bells create suffocating suspense",
      "ominous dark synth swells and creeping sub rumbles conjure bleak gothic dread",
    ],
    liftAction: [
      "a chilling dissonant chime swell and looming sub drop unleash a crushing horror drop",
      "ominous booming war-drum impacts descend into a terrifying dissonant deathstep drop",
    ],
    leadAction: [
      "dissonant minor-second horror synth shrieks and dark metallic drones loom over the crawl",
      "eerie detuned demonic bell motifs cut starkly through dense dark distortion",
    ],
    bassAction: [
      "crushing dissonant distorted bass crawls ominously over a seismic pitch-dropped sub floor",
      "monstrous demonic low-end roars drag slowly beneath cavernous dark snare impacts",
    ],
    vocalDelivery: [
      "haunting low-pitched demonic vocal whispers echoing darkly in the tense silence",
      "eerie distorted horror vocal fragments drifting through cavernous dark reverb",
    ],
    mixSpace: [
      "cavernous horror reverb depth, crushing mono sub pressure, dark saturated midrange grit",
      "monumental slow drum weight, wide eerie dissonant atmosphere, brutal low-end headroom",
    ],
  },
  {
    id: "deathstep-dissonant-abyss",
    family: "deathstep",
    label: "Dissonant Abyssal Weight",
    signals: /dissonant|crushing|abyss|heavy|brutal|doom|slow/i,
    pocket: [
      "monumental slow-crawling deathstep percussion slamming subterranean kicks and dark resonant snares",
      "crushing subterranean half-time drums pounding deep echoing kicks with sparse dark cymbals",
    ],
    verseMotion: [
      "bleak dissonant synth pads and faint eerie metallic scrapes hang heavy in the gloom",
      "subterranean sub rumbles and sparse unsettling pulses build suffocating horror tension",
    ],
    liftAction: [
      "a bleak pitch-falling abyss swell crashes into a crushing dissonant bass drop",
      "heavy echoing tom blows collapse straight into a devastating ominous drop",
    ],
    leadAction: [
      "unsettling dissonant metallic synth textures scrape bleakly over cavernous sub weight",
      "dark apocalyptic brassy synth blasts loom menacingly above the crushing rhythm",
    ],
    bassAction: [
      "crushing sub-heavy dissonant bass slabs grind ominously through thick dark distortion",
      "subterranean ominous bass roars heave slowly beneath shattering dark percussion",
    ],
    vocalDelivery: [
      "ominous pitched-down demonic vocal textures submerged in cavernous dark space",
      "chilling dark chant echoes haunting the bleak transitions between drops",
    ],
    mixSpace: [
      "abyssal centered sub weight, thick dark distorted midrange, wide cavernous horror ambience",
      "crushing weighty drum impact, bleak shadowy high end, dramatic dynamic depth",
    ],
  },
  {
    id: "deathstep-gothic-ritual",
    family: "deathstep",
    label: "Gothic Demonic Ritual",
    signals: /gothic|ritual|apocalyptic|sinister|evil|shadow/i,
    pocket: [
      "sinister ritualistic deathstep drums hammering booming dark kicks and thunderous echoing snares",
      "ominous heavy half-time drums marching slowly with cavernous dark percussion hits",
    ],
    verseMotion: [
      "sinister gothic synth organs and eerie horror chimes set a foreboding atmosphere",
      "creeping dark minor drones and distant ominous rumbles summon heavy tension",
    ],
    liftAction: [
      "rising dark dissonant swells collapse brutally into a crushing demonic drop",
      "thunderous ritual drum hits unleash an ominous horror-tinted bass drop",
    ],
    leadAction: [
      "sinister gothic minor synth leads and dissonant horror chimes pierce the dark mix",
      "menacing dark detuned synth stabs strike starkly over cavernous dark drums",
    ],
    bassAction: [
      "demonic heavily distorted bass crawls menacingly over a crushing dark sub foundation",
      "ominous saturated low-end swells heave heavily beneath thunderous snare slams",
    ],
    vocalDelivery: [
      "sinister low demonic vocal chops haunting the ominous gothic breakdown",
      "dark ominous choral-synth vocal textures echoing through cavernous space",
    ],
    mixSpace: [
      "huge cavernous gothic depth, crushing dark mono sub, menacing saturated mids",
      "thunderous booming percussion, shadowy stereo width, stark terrifying dynamics",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* Drumstep (170+ BPM half-time & double-time drop switchups, distinct from rolling DnB)      */
/* ------------------------------------------------------------------------------------------ */
export const DRUMSTEP_ARCHETYPES: GenreArchetype[] = [
  {
    id: "drumstep-halftime-slam",
    family: "drumstep",
    label: "High-Speed Half-Time Slam",
    signals: /half[- ]?time|heavy|aggressive|slam|festival|anthem/i,
    pocket: [
      "explosive 174-tempo half-time drumstep drums snapping thunderous snares over rapid double-time hat flurries",
      "high-velocity half-time drumstep beat pairing slamming kicks with crisp double-time shaker rolls",
    ],
    verseMotion: [
      "fast shimmering arpeggios and crisp double-time hi-hat patterns build urgent momentum",
      "soaring synth pads and brisk percussive fills accelerate into the build",
    ],
    liftAction: [
      "blistering double-time snare rolls snap suddenly into a crushing half-time drop",
      "rapid breakbeat fills slam abruptly into a towering half-time drumstep drop",
    ],
    leadAction: [
      "high-energy detuned synth leads and bright stabs rip across the rapid half-time groove",
      "searing futuristic synth hooks slice cleanly over frantic double-time hi-hats",
    ],
    bassAction: [
      "ferocious reese and FM bass surges slam hard on the half-time downbeat over clean sub",
      "heavy modulated neuro-tinted bass lines roar beneath the explosive half-time snare",
    ],
    vocalDelivery: [
      "soaring urgent vocal hooks cutting brightly above the double-time buildup and half-time drop",
      "punchy chopped vocal shouts igniting right before the half-time switch",
    ],
    mixSpace: [
      "massive half-time snare snap, razor-crisp double-time hi-hats, rock-solid centered sub",
      "wide futuristic stereo synth spread, aggressive clear midrange, tight low-end headroom",
    ],
  },
  {
    id: "drumstep-double-switch",
    family: "drumstep",
    label: "Half-Time / Double-Time Switch",
    signals: /double[- ]?time|switch|kinetic|energetic|club|dancefloor/i,
    pocket: [
      "kinetic drumstep groove snapping cleanly between heavy half-time drops and rolling double-time drum rushes",
      "snappy high-tempo half-time drums exploding into brief double-time breakbeat turnarounds",
    ],
    verseMotion: [
      "bright pulsing synths and crisp double-time percussion spark immediate dancefloor momentum",
      "filtered chord stabs and racing hat grooves push energy upward fast",
    ],
    liftAction: [
      "a racing double-time drum rush snaps sharply into an explosive half-time drop",
      "escalating pitched risers launch into a kinetic half-time-to-double-time switch drop",
    ],
    leadAction: [
      "bright neon synth hooks bounce briskly across rapid double-time percussion switches",
      "energetic sawtooth leads cut sharply through the high-tempo groove",
    ],
    bassAction: [
      "punchy distorted sub-and-reese bass drives hard through half-time slams and double-time chases",
      "elastic gliding bass hits lock tightly between heavy kicks and rapid hat fills",
    ],
    vocalDelivery: [
      "energetic clear vocal phrasing riding effortlessly across the half-time and double-time shifts",
      "crisp chopped vocal hooks flashing brightly on every rhythmic switch-up",
    ],
    mixSpace: [
      "surgical crisp drum transients, wide sparkling stereo synths, tight centered mono sub",
      "high-energy loud clarity, snappy snare presence, clean sub-to-mid separation",
    ],
  },
  {
    id: "drumstep-melodic-lift",
    family: "drumstep",
    label: "Melodic Half-Time Soar",
    signals: /melodic|emotional|euphoric|soaring|bright|uplifting/i,
    pocket: [
      "soaring half-time drumstep drums with huge crisp snares and fluttering double-time hi-hats",
      "clean energetic half-time beat framed by sparkling double-time top percussion",
    ],
    verseMotion: [
      "lush glassy synth chords and delicate bell arpeggios carry emotional spacious verses",
      "warm atmospheric pads and soft double-time ticks build uplifting anticipation",
    ],
    liftAction: [
      "accelerating double-time snare builds bloom open into a soaring half-time melodic drop",
      "radiant synth risers lift smoothly into an anthemic half-time chorus drop",
    ],
    leadAction: [
      "radiant wide supersaw melodies soar cleanly over rapid sparkling double-time percussion",
      "glittering bell-layered synth hooks shine brightly above the half-time groove",
    ],
    bassAction: [
      "warm saturated sub bass and smooth reese layers anchor the wide soaring half-time chords",
      "deep punchy sub pulses drive cleanly beneath the anthemic melodic drop",
    ],
    vocalDelivery: [
      "emotive soaring topline floating effortlessly above the soaring half-time chorus",
      "airy stacked vocal hooks lifting brightly through the double-time buildup",
    ],
    mixSpace: [
      "open radiant stereo chord width, crisp snappy half-time snare, deep centered sub",
      "glossy clear vocal pocket, sparkling top-end hats, clean low-mid balance",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* Future House (four-on-the-floor metallic offbeat bounce; zero half-time/supersaw stacks)   */
/* ------------------------------------------------------------------------------------------ */
export const FUTURE_HOUSE_ARCHETYPES: GenreArchetype[] = [
  {
    id: "fh-metallic-bounce",
    family: "future-house",
    label: "Metallic Offbeat Bounce",
    signals: /metallic|bounce|bouncy|club|classic|energetic|bright/i,
    pocket: [
      "crisp four-on-the-floor house drums driving punchy kicks, snappy offbeat claps, and bright swung hats",
      "bouncy four-on-the-floor club beat locking tight kicks with crisp offbeat open hi-hats and claps",
    ],
    verseMotion: [
      "glossy muted synth plucks and crisp offbeat finger snaps keep the verses sleek and buoyant",
      "filtered club chords and tight four-on-the-floor kicks build sleek dancefloor tension",
    ],
    liftAction: [
      "accelerating snare builds and rising white-noise sweeps snap into a bouncy metallic house drop",
      "a tight offbeat drum fill launches straight into an infectious four-on-the-floor club drop",
    ],
    leadAction: [
      "metallic FM pluck leads bounce rhythmically on the offbeats with glassy club shine",
      "glossy percussive synth hooks dance crisply over the four-on-the-floor kick",
    ],
    bassAction: [
      "rubbery metallic FM bass bounces tightly on every offbeat beneath a crisp house kick",
      "hollow resonant house bass stabs groove briskly with punchy sidechained sub weight",
    ],
    vocalDelivery: [
      "slick pitched vocal chops bouncing rhythmically across the offbeat house groove",
      "bright confident club vocal hooks riding cleanly above the four-on-the-floor pulse",
    ],
    mixSpace: [
      "punchy tight four-on-the-floor kick, glassy metallic midrange snap, wide clean stereo highs",
      "crisp offbeat hat shimmer, focused mono sub punch, polished modern club clarity",
    ],
  },
  {
    id: "fh-deep-gloss",
    family: "future-house",
    label: "Sleek Deep-Club Gloss",
    signals: /deep|dark|sleek|night|smooth|nocturnal|groovy/i,
    pocket: [
      "sleek four-on-the-floor house groove pairing rounded punchy kicks with swung offbeat shakers",
      "hypnotic four-on-the-floor club drums locking tight kicks, dry claps, and nimble offbeat hats",
    ],
    verseMotion: [
      "velvety filtered synth chords and subtle offbeat clicks set a sleek late-night mood",
      "deep atmospheric pads and understated house percussion draw the dancefloor in",
    ],
    liftAction: [
      "a stripped percussion bar and smooth filter rise lock cleanly into a sleek house drop",
      "crisp offbeat snare taps open smoothly into a hypnotic four-on-the-floor bassline drop",
    ],
    leadAction: [
      "sleek detuned FM stabs and silky pitch-bent synth phrases glide over the offbeat pulse",
      "glassy nocturnal chord plucks echo smoothly across the wide stereo field",
    ],
    bassAction: [
      "deep hollow FM house bass pumps smoothly on the offbeats with tight sidechain bounce",
      "warm punchy resonant club bass weaves cleanly beneath the steady four-on-the-floor kick",
    ],
    vocalDelivery: [
      "sultry chopped vocal phrases weaving smoothly through the offbeat house pockets",
      "cool poised vocal hooks sitting forward with crisp modern club gloss",
    ],
    mixSpace: [
      "deep controlled club sub, glossy nocturnal stereo width, crisp offbeat percussion detail",
      "clean vocal-and-bass separation, tight four-on-the-floor low end, smooth polished highs",
    ],
  },
  {
    id: "fh-piano-euphoria",
    family: "future-house",
    label: "Euphoric Offbeat Anthem",
    signals: /euphoric|uplifting|melodic|festival|anthem|sunny|happy/i,
    pocket: [
      "uplifting four-on-the-floor house drums driving bright claps, punchy kicks, and lively offbeat hats",
      "radiant four-on-the-floor club rhythm with snappy offbeat rides and crisp handclaps",
    ],
    verseMotion: [
      "bright shimmering synth chords and airy pads carry radiant uplifting verses",
      "glittering offbeat chord plucks and light percussion build joyful festival lift",
    ],
    liftAction: [
      "soaring chord swells and crisp four-on-the-floor snare builds burst into a euphoric club drop",
      "bright vocal-chop risers launch straight into an irresistible offbeat house drop",
    ],
    leadAction: [
      "bright glassy synth chords and sparkling metallic leads bounce joyfully on the offbeats",
      "uplifting staccato synth hooks soar crisply over the driving four-on-the-floor beat",
    ],
    bassAction: [
      "bouncy bright FM basslines hop cleanly across the offbeats with tight punchy sub support",
      "energetic sidechained house bass drives forward momentum beneath every offbeat chord",
    ],
    vocalDelivery: [
      "radiant expressive vocal hooks lifting brightly over the euphoric four-on-the-floor chorus",
      "sparkling pitched vocal chops dancing cleanly across the offbeat club groove",
    ],
    mixSpace: [
      "bright open top-end sparkle, punchy tight house kick, wide shimmering stereo chords",
      "clean centered sub bounce, crisp snappy claps, polished festival-ready clarity",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* Future Beats (swung, warped, off-grid beat-tape groove; zero four-on-the-floor/supersaw)   */
/* ------------------------------------------------------------------------------------------ */
export const FUTURE_BEATS_ARCHETYPES: GenreArchetype[] = [
  {
    id: "fbeats-swung-silk",
    family: "future-beats",
    label: "Swung Off-Grid Silk",
    signals: /swung|warm|soul|smooth|chill|groovy|late[- ]?night|mellow/i,
    pocket: [
      "heavily swung off-grid drums pairing unquantized kicks, crisp rim clicks, and lazy shuffled hats",
      "rubbery off-grid future-beats pocket locking late snares, soft shakers, and bouncy ghost percussion",
    ],
    verseMotion: [
      "warped electric synth keys and airy shimmering plucks drift across a relaxed swung groove",
      "lush seventh-voicing synth pads and tiny percussive clicks create intimate headphone warmth",
    ],
    liftAction: [
      "a playful off-grid drum fill and warped pitch-bend swell glide into a lush swung hook",
      "stuttered vocal chops and swelling chord bends open seamlessly into the full bouncy groove",
    ],
    leadAction: [
      "warped pitch-bent synth leads and velvety seventh chords sway across the off-grid pocket",
      "silky chopped synth melodies weave playfully around late-placed snares",
    ],
    bassAction: [
      "warm gliding sine-and-saw sub bass slides lazily behind the swung off-grid kick",
      "rubbery round sub bass bends smoothly beneath lush seventh-chord harmonies",
    ],
    vocalDelivery: [
      "warped pitched vocal chops and silky chopped fragments bouncing across the off-grid swing",
      "intimate silky phrasing riding effortlessly behind the unquantized snare",
    ],
    mixSpace: [
      "warm intimate midrange, crisp dry off-grid percussion, smooth centered sub glide",
      "wide dreamy stereo keys, playful panned micro-percussion, silky non-fatiguing highs",
    ],
  },
  {
    id: "fbeats-warped-bounce",
    family: "future-beats",
    label: "Warped Stutter Bounce",
    signals: /warped|glitch|experimental|quirky|bouncy|off[- ]?grid|kinetic/i,
    pocket: [
      "quirky off-grid future-beats groove snapping crisp micro-stuttered percussion against bouncy kicks",
      "elastic heavily swung drums with unexpected rimshot accents, choppy claps, and playful hat skips",
    ],
    verseMotion: [
      "warped metallic synth plucks and crisp foley clicks flicker across an asymmetric beat",
      "rubbery pitch-shifted synth chords stutter playfully before opening out",
    ],
    liftAction: [
      "a sudden warped pitch-stop and choppy drum fill bounce right into the main off-grid groove",
      "flickering stutter edits snap cleanly into a bouncy warped beat-tape hook",
    ],
    leadAction: [
      "warped formant synth plucks and sparkling chime arpeggios hop across the off-grid swing",
      "playful pitch-bent lead fragments answer crisp micro-edited percussion hits",
    ],
    bassAction: [
      "elastic pitch-warped 808 sub bass bends tightly through the swung off-grid pockets",
      "punchy rubbery sub hits hop playfully between late-placed snares and rim clicks",
    ],
    vocalDelivery: [
      "chopped pitch-warped vocal slices rearranged into an infectious off-grid rhythmic hook",
      "playful stuttered vocal one-shots dancing across wide stereo channels",
    ],
    mixSpace: [
      "razor-crisp dry percussion, playful wide panned micro-edits, deep clean centered sub",
      "vivid stereo ear-candy separation, punchy uncrowded midrange, crisp sparkling transients",
    ],
  },
  {
    id: "fbeats-neon-midnight",
    family: "future-beats",
    label: "Neon Midnight Pulse",
    signals: /dark|neon|night|nocturnal|cyber|moody|cinematic/i,
    pocket: [
      "moody swung off-grid drums pairing deep punchy kicks with crisp reverberant rims and dark hats",
      "nocturnal unquantized beat locking crisp snares and syncopated shakers in a deep swung pocket",
    ],
    verseMotion: [
      "shadowed warped synth pads and glassy bell echoes drift through a moody neon groove",
      "filtered minor synth keys and dry off-grid clicks hold cool nocturnal restraint",
    ],
    liftAction: [
      "rising warped synth swells and crisp off-grid fills open smoothly into a deep nocturnal drop",
      "a sudden beat-cut and reverse reverb breath glide into the full swung hook",
    ],
    leadAction: [
      "glassy nocturnal synth leads bend expressively across moody warped chord voicings",
      "crystalline bell plucks and dark pitch-warped synths shimmer over the swung groove",
    ],
    bassAction: [
      "deep saturated sub bass glides slowly beneath the off-grid nocturnal percussion",
      "dark warm 808 sub pulses anchor the swung pocket with smooth controlled weight",
    ],
    vocalDelivery: [
      "haunting pitched vocal chops echoing softly across the wide nocturnal stereo space",
      "cool breathy vocal fragments drifting cleanly above the deep swung bass",
    ],
    mixSpace: [
      "spacious dark stereo atmosphere, deep clean mono sub, crisp dry rimshot transients",
      "moody nocturnal depth, clear sparkling highs, smooth uncluttered low mids",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* EDM Trap (festival drop records; zero rap/bars/flow/punchy ad-libs)                        */
/* ------------------------------------------------------------------------------------------ */
export const TRAP_EDM_ARCHETYPES: GenreArchetype[] = [
  {
    id: "trapedm-festival-brass",
    family: "trap-edm",
    label: "Festival Brass Drop",
    signals: /brass|festival|anthem|hype|hard|aggressive|energy|energetic/i,
    pocket: [
      "explosive half-time trap drums locking booming kicks, cracking snares, and rapid triplet hi-hat rolls",
      "hard-hitting festival trap percussion driving snappy claps, crisp cymbals, and blazing hat patterns",
    ],
    verseMotion: [
      "tense staccato synth hits and crisp hi-hat ticks charge up massive pre-drop anticipation",
      "rising metallic synth arpeggios and sparse sub hits coil tightly before the build",
    ],
    liftAction: [
      "accelerating machine-gun snare rolls and rising pitch sirens explode into a massive festival drop",
      "a tense beat of silence and snare rush slam directly into a heavy horn-driven trap drop",
    ],
    leadAction: [
      "towering synthetic brass stabs and screeching festival lead hooks roar over the heavy drop",
      "bold distorted horn-synth hits punctuate the half-time pockets with relentless energy",
    ],
    bassAction: [
      "seismic distorted 808 sub bass slides hard across every downbeat of the massive drop",
      "booming clipped 808 bass hits rattle the floor with crisp harmonic grit and long glides",
    ],
    vocalDelivery: [
      "pitched hype vocal chops and crowd chant hits firing right before each heavy drop",
      "chopped anthemic vocal hooks soaring cleanly through the breakdown before the drop",
    ],
    mixSpace: [
      "massive centered 808 sub weight, razor-sharp triplet hi-hats, wide roaring synth brass",
      "punchy cracking festival snare, loud aggressive midrange impact, crisp top-end sheen",
    ],
  },
  {
    id: "trapedm-dark-hybrid",
    family: "trap-edm",
    label: "Dark Hybrid Drop",
    signals: /dark|menacing|hybrid|heavy|underground|cinematic|sinister/i,
    pocket: [
      "heavy dark half-time trap drums slamming deep kicks, metallic snares, and skittering hi-hat rolls",
      "menacing underground trap beat pairing clipped kicks with sharp rim accents and fast hat triplets",
    ],
    verseMotion: [
      "ominous minor synth bells and shadowy sub drones build dark cinematic tension",
      "sparse metallic plucks and eerie filtered pads prime a heavy underground build",
    ],
    liftAction: [
      "rising dark noise sweeps and crisp snare rolls detonate into a menacing hybrid trap drop",
      "a stark pre-drop choke stop snaps violently into a heavy distorted bass drop",
    ],
    leadAction: [
      "chilling metallic synth stabs and warped dark lead motifs slice across the heavy drop",
      "sharp ominous pluck hooks cut cleanly above booming distorted 808 hits",
    ],
    bassAction: [
      "gritty saturated 808 glides and dark distorted bass swells lock hard into the half-time drop",
      "thunderous sliding 808 sub bass dominates the floor beneath crisp metallic synth hits",
    ],
    vocalDelivery: [
      "dark pitched vocal chops slicing starkly across the tense pre-drop silence",
      "shadowy chopped vocal echoes weaving cleanly through the cavernous build",
    ],
    mixSpace: [
      "thunderous mono 808 impact, wide cavernous dark stereo space, crisp biting snare crack",
      "clean aggressive low-mid punch, sharp skittering hats, dramatic drop dynamics",
    ],
  },
  {
    id: "trapedm-kinetic-bounce",
    family: "trap-edm",
    label: "Kinetic Bouncy Drop",
    signals: /bouncy|kinetic|club|party|bright|melodic|euphoric/i,
    pocket: [
      "bouncy high-energy trap drums with snappy claps, nimble hi-hat rolls, and punchy club kicks",
      "kinetic half-time trap groove propelled by crisp triplet hats and bright percussive fills",
    ],
    verseMotion: [
      "bright rhythmic synth plucks and crisp offbeat claps set an infectious club pace",
      "glittering synth arpeggios and tight drum ticks build lively dancefloor excitement",
    ],
    liftAction: [
      "snappy accelerating snare rolls and bright risers bounce straight into a kinetic trap drop",
      "chopped percussive fills and rising sweeps open explosively into an upbeat festival drop",
    ],
    leadAction: [
      "bright glossy synth leads and snappy pitched plucks dance across the bouncy drop",
      "infectious chopped synth hooks cut brightly above crisp hi-hat rolls",
    ],
    bassAction: [
      "punchy bouncy 808 sub glides hop cleanly between tight kicks throughout the high-energy drop",
      "deep clean sliding 808 bass drives huge club bounce beneath bright synth hooks",
    ],
    vocalDelivery: [
      "upbeat pitched vocal chops bouncing rhythmically over the kinetic drop",
      "bright glossy vocal hooks lifting smoothly through the build before the drop",
    ],
    mixSpace: [
      "tight booming centered 808, sparkling crisp hi-hats, wide bright stereo synth leads",
      "snappy upfront clap crack, clean uncluttered mids, lively high-energy club punch",
    ],
  },
];
