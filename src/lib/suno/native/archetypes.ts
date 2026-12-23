/**
 * Full-catalog sonic lineages (archetypes) for Suno v6.1 & v6.1-Wild.
 *
 * Instead of pulling every variation from one tiny 3–4 item array per genre, every genre family
 * exposes 4–6 distinct musical lineages with verb-driven action clauses (groove pocket, verse
 * motion, section lift, lead/bass roles, performer vocal direction, and audible mix space).
 *
 * Every EDM/bass lineage avoids non-EDM bleed words (acoustic, guitar, vinyl, tape, Rhodes, strings)
 * unless the user's brief asks for them; every non-EDM lineage avoids bass-music drop/808 wording.
 */
import type { ParsedInput } from "../types.ts";
import {
  BROSTEP_ARCHETYPES,
  DEATHSTEP_ARCHETYPES,
  DRUMSTEP_ARCHETYPES,
  FUTURE_BEATS_ARCHETYPES,
  FUTURE_HOUSE_ARCHETYPES,
  RIDDIM_ARCHETYPES,
  TEAROUT_ARCHETYPES,
  TRAP_EDM_ARCHETYPES,
  WOBBLE_ARCHETYPES,
} from "./archetypes-edm-siblings.ts";

export interface GenreArchetype {
  id: string;
  family: string;
  label: string;
  /** Keywords in the user's brief that pull this lineage to the top of the ranking. */
  signals: RegExp;
  /** Active drum and rhythm pocket descriptions. */
  pocket: string[];
  /** What carries the restrained verses or opening section. */
  verseMotion: string[];
  /** How tension builds and opens into the chorus, peak, or drop. */
  liftAction: string[];
  /** Hero instrument or synth lead described with active musical verbs. */
  leadAction: string[];
  /** Low-end behavior and interplay with kick or hook. */
  bassAction: string[];
  /** Performer-style vocal delivery (used only when the track is not instrumental). */
  vocalDelivery: string[];
  /** Two or three audible mix and spatial priorities. */
  mixSpace: string[];
}

/* ------------------------------------------------------------------------------------------ */
/* 1. Future Bass (6 distinct EDM-clean lineages)                                             */
/* ------------------------------------------------------------------------------------------ */
const FUTURE_BASS_ARCHETYPES: GenreArchetype[] = [
  {
    id: "fb-melodic-anthem",
    family: "future-bass",
    label: "Melodic Anthem",
    signals: /melodic|euphoric|anthem|emotional|soaring|uplifting|festival|supersaw|epic/i,
    pocket: [
      "swung half-time kick and crisp reverbed clap driving an open groove",
      "punchy half-time kick locking with wide layered snares and shimmering hat accents",
    ],
    verseMotion: [
      "soft filtered keys and airy pad washes carry restrained verses",
      "warm electric keys and delicate arpeggiated plucks hold spacious verses",
    ],
    liftAction: [
      "accelerating snare rolls and pitched risers break open into a massive sidechained drop",
      "swelling noise sweeps and syncopated tom fills launch into a wide euphoric chorus drop",
    ],
    leadAction: [
      "wide detuned supersaw chords swell in rhythmic sidechain pulses",
      "bright shimmering supersaw stacks surge over glittering synth arpeggios",
    ],
    bassAction: [
      "clean centered sub bass locks tight beneath the pulsing chord stabs",
      "warm saturated sub glides answer the chord phrasing in the gaps",
    ],
    vocalDelivery: [
      "close and intimate in the verses, soaring cleanly above the drop with rich upper resonance",
      "restrained tender phrasing in the verses opening into wide emotional chorus sustain",
    ],
    mixSpace: [
      "wide shimmering stereo chords, sub centered and tight, crisp snare snap",
      "vocal-forward clarity, open airy top end, deep controlled low-end pump",
    ],
  },
  {
    id: "fb-offkilter-glitch",
    family: "future-bass",
    label: "Off-Kilter Glitch",
    signals: /glitch|experimental|weird|off[- ]?kilter|chop|stutter|granular|wonky|angular|idm/i,
    pocket: [
      "syncopated off-grid half-time drums with snappy rimshots and micro-stuttered percussion",
      "elastic swung half-time bounce punctuated by fractured claps and tight woodblock ticks",
    ],
    verseMotion: [
      "granular synth plucks and reversed reverb swells weave through sparse verses",
      "stuttered bell motifs and dry percussive clicks sketch minimalist verses",
    ],
    liftAction: [
      "a sudden rhythmic stutter and pitch-warped sweep snap into a lurching asymmetric drop",
      "chopped percussive fills and filtered noise bursts pivot sharply into an elastic drop",
    ],
    leadAction: [
      "warped formant synth leads bend unpredictably across jagged chord bursts",
      "glitch-sliced detuned saw stabs dart between glittering micro-arpeggios",
    ],
    bassAction: [
      "elastic pitch-bent reese bass flexes tightly in the pockets between synth hits",
      "wobbly modulated sub bass slides beneath syncopated percussive accents",
    ],
    vocalDelivery: [
      "dry conversational phrasing in verses answered by chopped pitch-shifted hook fragments",
      "intimate close-mic tone cutting crisply through rhythmic glitch stutters",
    ],
    mixSpace: [
      "dry punchy transients, wide panned glitch micro-details, clean mono sub separation",
      "sharp stereo contrast between bone-dry percussion and lush warped tails",
    ],
  },
  {
    id: "fb-warm-keys",
    family: "future-bass",
    label: "Warm Synth-Keys",
    signals: /warm|chill|organic|intimate|keys|piano|sunset|nostalgic|dreamy|bittersweet/i,
    pocket: [
      "relaxed half-time groove with soft rim clicks, feathered hi-hats, and a rounded kick",
      "gentle swung half-time beat anchored by a warm punchy kick and crisp snaps",
    ],
    verseMotion: [
      "lush electric keys and gentle bell harmonics carry intimate, unhurried verses",
      "warm detuned synth keys and subtle sub pulses build quiet emotional tension",
    ],
    liftAction: [
      "a blooming filter swell and soft reverse cymbal lift naturally into a glowing chorus drop",
      "layered chord voicings and rising percussive triplets open smoothly into the main drop",
    ],
    leadAction: [
      "velvety major-seventh synth chords breathe with gentle sidechain motion",
      "warm analog-modeled poly-synth leads trace bittersweet melodies over soft pads",
    ],
    bassAction: [
      "round sine sub bass follows the root movement with subtle portamento slides",
      "deep warm bass pulses hug the kick to give the chords effortless weight",
    ],
    vocalDelivery: [
      "soft airy phrasing up close in the verses, blooming into warm sustained chorus phrases",
      "unhurried emotive tone staying gentle and clear over the chord swells",
    ],
    mixSpace: [
      "warm midrange body, gentle stereo bloom, smooth non-fatiguing top end",
      "intimate front-and-center voice, lush sidechained chord width, rounded sub floor",
    ],
  },
  {
    id: "fb-dark-cinematic",
    family: "future-bass",
    label: "Dark Cinematic",
    signals: /dark|brooding|cinematic|moody|intense|dramatic|night|nocturnal|heavy|epic|minor/i,
    pocket: [
      "heavy half-time stomp with booming low-tuned kicks and cavernous metallic snares",
      "dramatic half-time percussion pairing thunderous kicks with taut industrial rim snaps",
    ],
    verseMotion: [
      "brooding minor-key synth drones and distant metallic chimes hold tense verses",
      "ominous filtered sub swells and sparse ticking hats establish dark nocturnal space",
    ],
    liftAction: [
      "rising brassy synth swells and pounding tom patterns detonate into a towering minor drop",
      "a suspended atmospheric silence snaps into a dark, high-impact chorus drop",
    ],
    leadAction: [
      "gritty brassy supersaw chords roar with aggressive filter modulation",
      "haunting detuned synth leads slice across dark wide chord walls",
    ],
    bassAction: [
      "growling saturated reese bass anchors the drop beneath heavy sub hits",
      "menacing distorted sub bass glides answer every brassy chord stab",
    ],
    vocalDelivery: [
      "haunting restrained verses swelling into commanding, urgent chorus projection",
      "velvety dark tone sitting poised in the verses and cutting sharply over the heavy drop",
    ],
    mixSpace: [
      "cavernous atmospheric depth, thunderous mono low end, razor-sharp snare transients",
      "dramatic dynamic contrast between dark sparse verses and towering wide drops",
    ],
  },
  {
    id: "fb-kawaii-sparkle",
    family: "future-bass",
    label: "Sparkling Pluck",
    signals: /bright|kawaii|cute|playful|sparkl|bouncy|happy|anime|colorful|fast|upbeat|joyful/i,
    pocket: [
      "bouncy upbeat half-time groove with skipping Jersey-style kicks and crisp bright hats",
      "lively syncopated percussion with tight claps, playful rim hits, and bubbly fills",
    ],
    verseMotion: [
      "sparkling bell plucks and nimble chiptune-tinged arpeggios dance through light verses",
      "crisp staccato synth keys and bright percussive snaps keep verses brisk and buoyant",
    ],
    liftAction: [
      "playful pitched fills and bubbly synth risers bounce straight into a radiant drop",
      "rapid snare triplets and shimmering chime sweeps burst into a bright colorful drop",
    ],
    leadAction: [
      "glossy detuned chord plucks bounce briskly alongside twinkling bell melodies",
      "bright square-wave lead accents weave playfully over crisp sidechained chord stabs",
    ],
    bassAction: [
      "nimble punchy sub bass hops cleanly between tight kick patterns",
      "bright bouncy synth bass reinforces the chord rhythm with playful octave jumps",
    ],
    vocalDelivery: [
      "crisp agile phrasing with bright articulation and infectious upbeat lift on hooks",
      "playful light tone riding cleanly atop glittering plucks and choppy fills",
    ],
    mixSpace: [
      "crystal-clear sparkling highs, tight bouncy low end, lively wide stereo separation",
      "crisp transient snap, airy glossy sheen, zero midrange mud",
    ],
  },
  {
    id: "fb-trap-heavy",
    family: "future-bass",
    label: "Trap-Laced Drop",
    signals: /trap|808|hard|club|hype|aggressive|banger|bass|energy|high[- ]?octane|kinetic/i,
    pocket: [
      "hard-hitting half-time trap drums with crisp triplet hi-hat rolls and snappy claps",
      "kinetic kick-and-snare trap pocket laced with rapid hi-hat subdivisions and rim fills",
    ],
    verseMotion: [
      "minimalist synth plucks and taut hi-hat patterns build coiled verse momentum",
      "dark plucked motifs and crisp percussive ticks leave wide pockets for the rhythm",
    ],
    liftAction: [
      "machine-gun snare builds and rising pitch sweeps slam into a ferocious bass-heavy drop",
      "rapid hat rolls and brassy synth swells erupt into an explosive club drop",
    ],
    leadAction: [
      "bold brassy synth stabs and saw leads strike sharply over chopped chord rhythms",
      "cutting detuned lead hooks slice aggressively across pumped harmonic stabs",
    ],
    bassAction: [
      "heavy gliding 808 sub bass slams with crisp distortion harmonics on every downbeat",
      "thunderous pitch-sliding 808s lock tight against punching trap kicks",
    ],
    vocalDelivery: [
      "confident rhythmic cadence in verses exploding into punchy, high-energy hooks",
      "sharp upfront presence cutting cleanly through dense 808 weight and brassy stabs",
    ],
    mixSpace: [
      "club-weight mono 808 impact, razor-crisp hi-hats, wide aggressive synth stereo spread",
      "tight punchy dynamics, upfront snare crack, huge controlled sub floor",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* 2a. UKG Dubstep (half-time trap drums + skippy hat/shaker topline + clean 808/sub)         */
/* ------------------------------------------------------------------------------------------ */
const UKG_DUBSTEP_ARCHETYPES: GenreArchetype[] = [
  {
    id: "ukgd-dark-skip",
    family: "ukg-dubstep",
    label: "Dark Half-Time Skip",
    signals: /dark|menacing|nocturnal|shadow|brooding|underground|late[- ]?night/i,
    pocket: [
      "half-time trap drums with a skippy hi-hat and shaker topline driving crisp offbeat bounce",
      "punchy half-time trap kick and snappy snare topped by a shuffled shaker and skippy hat groove",
    ],
    verseMotion: [
      "minimal dark synth stabs and sparse sub pulses hold tense spacious verses",
      "shadowed filtered synth plucks and crisp shaker accents carry understated verses",
    ],
    liftAction: [
      "a tight snare roll and sub breath snap straight into a heavy half-time trap drop",
      "rising metallic noise sweeps and syncopated shaker fills break into a thunderous drop",
    ],
    leadAction: [
      "dark metallic synth stabs punctuate the offbeat gaps with taut underground tension",
      "chilling clipped synth lead hooks cut briskly above the shuffled percussion",
    ],
    bassAction: [
      "clean sliding 808 sub bass anchors the half-time downbeats with chest-rattling weight",
      "deep mono sub weight locks beneath the half-time trap kick with crisp sub glides",
    ],
    vocalDelivery: [
      "cool rhythmic delivery weaving cleanly through the skippy shaker pockets",
      "low-key smoky vocal phrasing gliding effortlessly above the half-time drop",
    ],
    mixSpace: [
      "centered mono 808 sub weight, crisp wide shaker topline, punchy snare crack",
      "tight clean sub headroom, sparkling stereo hats, dark uncluttered midrange",
    ],
  },
  {
    id: "ukgd-melodic-bounce",
    family: "ukg-dubstep",
    label: "Melodic Shuffled Bounce",
    signals: /melodic|emotional|euphoric|uplifting|bright|warm|vocal|anthem/i,
    pocket: [
      "bouncy half-time trap drums paired with a shuffled shaker and skippy hat topline",
      "crisp half-time trap kick and clap groove propelled by syncopated shakers and skipping hats",
    ],
    verseMotion: [
      "glassy filtered synth chords and subtle shaker ticks keep the verses open and poised",
      "airy synth pads and muted offbeat plucks build anticipation through the verse",
    ],
    liftAction: [
      "accelerating trap hat rolls and bright chord swells open into a wide kinetic drop",
      "a snappy drum fill and rising vocal chop echo launch into an uplifting half-time drop",
    ],
    leadAction: [
      "bright shimmering chord stabs and bell synth hooks dance across the skippy groove",
      "lush detuned synth melodies shimmer cleanly above the syncopated trap rhythm",
    ],
    bassAction: [
      "warm punchy 808 sub bass glides smoothly under the offbeat chord stabs",
      "deep rounded sub bass pulses cleanly in lockstep with the half-time trap kick",
    ],
    vocalDelivery: [
      "clear expressive phrasing lifting brightly over the shuffled chorus groove",
      "airy pitched vocal hooks floating smoothly above the crisp trap snare",
    ],
    mixSpace: [
      "wide shimmering synth top end, crisp skippy shakers, tight centered 808 low end",
      "clean upfront snare snap, balanced stereo chord width, solid mono sub foundation",
    ],
  },
  {
    id: "ukgd-club-stepper",
    family: "ukg-dubstep",
    label: "Club Stepper",
    signals: /club|dance|kinetic|hype|energy|energetic|bouncy|party|festival/i,
    pocket: [
      "high-energy half-time trap drums with rapid skippy hats and a driving shaker topline",
      "snappy half-time trap beat propelled by syncopated hi-hats, rim taps, and crisp shakers",
    ],
    verseMotion: [
      "clipped percussive synth stabs and bouncy shaker grooves set a brisk club pace",
      "tight staccato chord hits and dry hat patterns prime the floor before the build",
    ],
    liftAction: [
      "a tense one-bar silence and snare build detonate into a kinetic half-time drop",
      "chopped percussive fills and rising white-noise tension snap into a peak club drop",
    ],
    leadAction: [
      "punchy staccato synth horn stabs trade call-and-response phrases with the percussion",
      "sharp rhythmic synth plucks cut brightly through the syncopated hat topline",
    ],
    bassAction: [
      "hard-hitting 808 sub bass drives the floor with tight pitch-bent slides between kicks",
      "booming sub bass accents punch cleanly beneath the half-time trap snare",
    ],
    vocalDelivery: [
      "energetic rhythmic phrasing locked tightly to the skippy club bounce",
      "punchy chopped vocal hooks riding crisp on top of the shuffled hats",
    ],
    mixSpace: [
      "club-weight mono 808 punch, razor-sharp shaker transients, wide dry stereo stabs",
      "loud clean drum transients, tight sub separation, crisp airy high-hat shimmer",
    ],
  },
  {
    id: "ukgd-minimal-sub",
    family: "ukg-dubstep",
    label: "Minimal Sub Pressure",
    signals: /minimal|sparse|deep|hypnotic|clean|restrained|meditative/i,
    pocket: [
      "stripped half-time trap drums with a hypnotic skippy shaker and ghost-hat topline",
      "restrained half-time trap kick and rim snare framed by crisp shuffled shakers",
    ],
    verseMotion: [
      "sparse echoing synth pings and ticking shakers create wide hypnotic space",
      "quiet filtered synth chords and dry rim accents establish calm forward pull",
    ],
    liftAction: [
      "a stripped shaker bar and tight snare pickup lock cleanly into a deep sub drop",
      "subtle reverse swells and crisp trap hat triplets drop effortlessly into full sub weight",
    ],
    leadAction: [
      "minimal glassy synth motifs echo softly across the wide stereo field",
      "delicate resonant synth plucks answer the shuffled shaker rhythm with restraint",
    ],
    bassAction: [
      "pure heavyweight sine sub bass breathes cleanly under the sparse half-time trap groove",
      "deep sustained 808 sub notes anchor the room with clean controlled low-end pressure",
    ],
    vocalDelivery: [
      "understated intimate delivery sitting effortlessly inside the sparse stereo pocket",
      "cool hushed phrasing drifting cleanly above the deep sub foundation",
    ],
    mixSpace: [
      "deep pristine mono sub headroom, surgical midrange clarity, crisp delicate shakers",
      "spacious atmospheric depth, dry punchy trap snare, clean uncrowded stereo image",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* 2b. UK Garage (5 lineages)                                                                 */
/* ------------------------------------------------------------------------------------------ */
const UKG_ARCHETYPES: GenreArchetype[] = [
  {
    id: "ukg-2step-skip",
    family: "ukg",
    label: "2-Step Vocal Skip",
    signals: /2[- ]?step|skip|swing|shuffle|vocal|garage|classic|bouncy|groovy/i,
    pocket: [
      "shuffled 2-step UK garage drums with ghost-note snares and swung open hi-hats",
      "syncopated skipping kick-and-rimshot pocket with tight shuffled shaker subdivisions",
    ],
    verseMotion: [
      "warm filtered organ stabs and clipped vocal chops bounce through airy verses",
      "crisp syncopated synth chords and nimble percussion carry an infectious club groove",
    ],
    liftAction: [
      "a filtered drum roll and quick breath pause snap tightly into a rolling bassline drop",
      "rising pitch-bent sweeps and snare ghosts drop sharply into the full 2-step pocket",
    ],
    leadAction: [
      "chopped soul-tinged synth stabs and pitch-sliced vocal hooks dance over the skip",
      "warm electric-key synth chords punctuate the offbeats with crisp bounce",
    ],
    bassAction: [
      "bouncy organ-style sub bass and nimble reese slides weave under the skipping drums",
      "round punchy sub bassline answers the vocal chops in tight call-and-response gaps",
    ],
    vocalDelivery: [
      "nimble rhythmic phrasing riding the 2-step swing with crisp chopped hook echoes",
      "smooth agile delivery tucked right into the shuffled snare pocket",
    ],
    mixSpace: [
      "tight dry drum transients, deep warm mono sub, glossy centered vocal chops",
      "crisp stereo hat swing, clean low-mid separation, upfront club punch",
    ],
  },
  {
    id: "ukg-deep-140",
    family: "ukg",
    label: "Deep 140 Sub-Weight",
    signals: /deep|sub|minimal|dark|dub|space|underground|late[- ]?night|hypnotic|weight/i,
    pocket: [
      "sparse hypnotic 140 half-time drums with rimshot delays and subtle swung hats",
      "deep spacious kick-and-snare framework riding dark dub-echoed percussion",
    ],
    verseMotion: [
      "submerged atmospheric pads and echoing metallic hits carve wide underground tension",
      "minimal filtered chord ghosts and dub-delayed rimshots hover over deep space",
    ],
    liftAction: [
      "a stripped sub-breath and echoing snare tail sink heavily into a rumbling bass drop",
      "subtle rising pressure gives way to pure rolling sub-weight and hypnotic percussion",
    ],
    leadAction: [
      "sparse dub-echoed synth chords drift darkly across wide stereo reverb tails",
      "minimal haunted synth pulses answer the bassline with disciplined restraint",
    ],
    bassAction: [
      "chest-rattling sine sub weight rolls beneath slow-breathing dark LFO bass pressure",
      "deep undulating reese swells glide cleanly in the spaces between kicks",
    ],
    vocalDelivery: [
      "cool understated phrasing drifting smoothly over cavernous sub space",
      "dark poised delivery sitting effortlessly inside the hypnotic 140 pocket",
    ],
    mixSpace: [
      "massive clean sub floor, spacious dub-delay width, surgical sparse midrange",
      "deep club headroom, crisp dry kick snap, dark enveloping stereo trails",
    ],
  },
  {
    id: "ukg-grime-perc",
    family: "ukg",
    label: "Grime-Edged Percussive",
    signals: /grime|raw|gritty|aggressive|street|eski|sharp|hard|rap|mc/i,
    pocket: [
      "razor-sharp syncopated drums with crisp claps, snappy rimshots, and tense offbeat kicks",
      "raw percussive 140 rhythm firing dry snare hits and choppy hi-hat patterns",
    ],
    verseMotion: [
      "icy staccato square-wave stabs and stark percussive clicks build urgent tension",
      "sharp synthetic pluck riffs and dry drum hits leave stark space up front",
    ],
    liftAction: [
      "a sudden dead-stop and barking snare roll crash directly into a gritty bass drop",
      "escalating percussive fills slice cleanly into an assertive sub-driven hook",
    ],
    leadAction: [
      "cutting square-wave synth stabs and metallic bell hits bark across the rhythm",
      "raw icy synth riffs lock aggressively with choppy rhythmic accents",
    ],
    bassAction: [
      "gritty square-sub bass slams hard with tight clipped distortion harmonics",
      "raw gliding sub pulses punch sharply between dry percussive strikes",
    ],
    vocalDelivery: [
      "incisive rhythmic cadence locked tight to the snare with urgent street-level bite",
      "sharp upfront articulation riding directly on top of the stark percussion",
    ],
    mixSpace: [
      "raw dry transient impact, aggressive centered low end, stark spacious stereo edges",
      "uncluttered punchy midrange, crisp snapping snares, heavyweight sub presence",
    ],
  },
  {
    id: "ukg-liquid-melodic",
    family: "ukg",
    label: "Liquid Melodic Garage",
    signals: /liquid|melodic|emotional|lush|dreamy|smooth|euphoric|warm|chill/i,
    pocket: [
      "silky shuffled 2-step groove with delicate feathered hats and a soft punchy kick",
      "flowing syncopated garage drums propelled by light rim taps and airy shakers",
    ],
    verseMotion: [
      "lush glowing synth pads and glassy electric keys float smoothly over light percussion",
      "shimmering arpeggiated plucks and warm harmonic washes frame tender verses",
    ],
    liftAction: [
      "a sweeping filtered chord swell lifts gracefully into an emotional rolling chorus",
      "airy vocal chop echoes and soft noise risers glide seamlessly into the full groove",
    ],
    leadAction: [
      "lush melodic synth keys and warm chord stabs shimmer above the skipping pocket",
      "emotive glowing lead melodies soar gently over airy harmonic layers",
    ],
    bassAction: [
      "smooth rolling warm sub bass glides effortlessly beneath the lush chord changes",
      "rounded deep sine bass anchors the groove with liquid melodic slides",
    ],
    vocalDelivery: [
      "airy soulful phrasing floating effortlessly above the warm 2-step bounce",
      "tender clear tone blooming with subtle layered harmonies on the chorus lift",
    ],
    mixSpace: [
      "silky open highs, lush enveloping pad stereo width, smooth rounded sub warmth",
      "effortless balance between airy vocals, crisp hats, and liquid low end",
    ],
  },
  {
    id: "ukg-warehouse-roller",
    family: "ukg",
    label: "Dark Warehouse Roller",
    signals: /warehouse|club|rave|wobble|kinetic|festival|energetic|heavy|bassline/i,
    pocket: [
      "relentless club-ready garage drums blending 4x4 kick drive with skipped snare ghosts",
      "high-energy shuffled club rhythm hammering tight kicks and bright metallic hats",
    ],
    verseMotion: [
      "pulsing filtered bass teases and crisp percussive loops ramp up warehouse energy",
      "taut chord stabs and driving hi-hat momentum pull straight toward the drop",
    ],
    liftAction: [
      "tightening snare rolls and rising pitch-modulated sirens erupt into a heavy club drop",
      "a punchy filter drop-out slams straight back into a rolling bassline peak",
    ],
    leadAction: [
      "rave-tinged synth stabs and metallic lead hooks slash energetically over the groove",
      "bright rhythmic chord hits punch through the club mix with driving urgency",
    ],
    bassAction: [
      "warping mid-bass wobbles and rolling sub-bass hooks lock into a relentless club bounce",
      "punchy FM-textured bassline drives the floor with kinetic syncopated slides",
    ],
    vocalDelivery: [
      "punchy commanding hook phrases cut cleanly through the peak-time club energy",
      "urgent energetic delivery riding tightly over the rolling bassline",
    ],
    mixSpace: [
      "tight peak-time club punch, mono-locked sub drive, crisp wide rave percussion",
      "clean separation between warping mid-bass and razor-sharp hi-hat groove",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* 3. Dubstep / Brostep / Deep Dubstep / Riddim / Tearout / Deathstep / Wobble (5 lineages)   */
/* ------------------------------------------------------------------------------------------ */
const DUBSTEP_ARCHETYPES: GenreArchetype[] = [
  {
    id: "dub-deep-minimal",
    family: "dubstep",
    label: "Deep Sub-Weight Minimal",
    signals: /deep|minimal|dub|space|hypnotic|sub|dark|underground|tribal|meditative/i,
    pocket: [
      "spacious half-time drums locking heavy kicks and rim-delayed snares with dub swing",
      "minimalist half-time percussion with echoing hand-percussion accents and crisp hats",
    ],
    verseMotion: [
      "submerged atmospheric swells and dub-echoed chord ghosts build dark pressure",
      "sparse metallic pings and filtered sub rumbles carve cavernous underground tension",
    ],
    liftAction: [
      "an echoing snare tail and breath of silence sink into a chest-rattling sub drop",
      "slowly rising filter resonance unlocks a deep, rolling low-end drop",
    ],
    leadAction: [
      "haunted dub-delayed synth chords drift sparsely across dark stereo space",
      "minimal eerie synth motifs answer the sub movement with disciplined poise",
    ],
    bassAction: [
      "massive pure sine sub weight rolls beneath dark slow-sweeping wobble modulation",
      "deep undulating bass pressure breathes cleanly across empty half-time pockets",
    ],
    vocalDelivery: [
      "restrained shadowed phrasing floating cleanly over cavernous dub echoes",
      "poised atmospheric tone tucked smoothly into the sparse dark pocket",
    ],
    mixSpace: [
      "towering clean sub headroom, cavernous dub-delay trails, razor-clean midrange",
      "surgical minimalism keeping every kick and sub wave huge and uncluttered",
    ],
  },
  {
    id: "dub-warehouse-wobble",
    family: "dubstep",
    label: "Warehouse Wobble",
    signals: /wobble|wub|groovy|bouncy|club|classic|old[- ]?school|bassline|uk/i,
    pocket: [
      "punchy half-time kick and cracking snare driving a head-nodding warehouse groove",
      "swinging half-time rhythm with crisp shuffled hats and tight percussive ghost hits",
    ],
    verseMotion: [
      "filtered bass teases and atmospheric synth pads build taut warehouse anticipation",
      "minimal dark synth arpeggios and crisp hat patterns march toward the break",
    ],
    liftAction: [
      "a snappy snare roll and rising LFO sweep launch straight into a bouncy wobble drop",
      "rapid pitch risers cut sharply into a swaggering half-time bass drop",
    ],
    leadAction: [
      "gritty FM synth stabs and rhythmic chord hits trade bars with the bassline",
      "classic resonant synth hooks bounce tightly across the half-time pocket",
    ],
    bassAction: [
      "squelching LFO wobble bass and bouncy sub slides answer the hook in tight triplets",
      "thick modulated wub basslines groove heavily under cracking snares",
    ],
    vocalDelivery: [
      "swaggering confident phrasing anchored right over the half-time snare crack",
      "crisp rhythmic hook delivery trading call-and-response with the wobbles",
    ],
    mixSpace: [
      "punchy upfront snare snap, fat mono sub foundation, wide resonant mid-bass movement",
      "clean low-mid articulation letting every wobble rhythm hit distinctly",
    ],
  },
  {
    id: "dub-festival-tearout",
    family: "dubstep",
    label: "Heavy Festival Impact",
    signals: /heavy|aggressive|brutal|tearout|brostep|riddim|deathstep|festival|explosive|metal|rage/i,
    pocket: [
      "crushing half-time drums slamming oversized kicks and metallic gunshot snares",
      "ferocious stomp-tempo percussion with rapid crash accents and sharp cymbal chokes",
    ],
    verseMotion: [
      "tense cinematic synth brass and ominous ticking pulses coil before impact",
      "menacing filtered drones and stark percussive hits ratchet up pre-drop urgency",
    ],
    liftAction: [
      "escalating snare rolls and piercing risers detonate into a relentless bass drop",
      "a stark split-second fakeout slams directly into a towering distorted drop",
    ],
    leadAction: [
      "razor-edged metallic synth screeches and aggressive saw stabs tear across the drop",
      "ferocious formant-shifted synth bursts punctuate every heavy bar",
    ],
    bassAction: [
      "snarling layered growls and crushing sub drops trade rapid rhythmic chops",
      "distorted robotic bass stabs slam relentlessly over mono-locked sub weight",
    ],
    vocalDelivery: [
      "intense commanding delivery cutting through pre-drop tension before heavy impact",
      "raw aggressive cadence launching hooks straight into the bass eruption",
    ],
    mixSpace: [
      "maximum transient punch, surgical mono sub anchor, huge wide distorted mid-bass",
      "razor-sharp snare clarity slicing cleanly over dense aggressive sound design",
    ],
  },
  {
    id: "dub-melodic-crossover",
    family: "dubstep",
    label: "Melodic Bass Crossover",
    signals: /melodic|emotional|euphoric|anthem|soaring|beautiful|bright|cinematic/i,
    pocket: [
      "soaring half-time drums pairing deep punching kicks with wide reverbed snares",
      "expansive half-time rhythm driven by crisp cymbals and dramatic tom transitions",
    ],
    verseMotion: [
      "glowing synth pads and tender electric keys carry spacious emotional verses",
      "shimmering arpeggiated plucks and airy atmospheric swells frame intimate verses",
    ],
    liftAction: [
      "swelling supersaw chords and accelerating snares burst into a cathartic melodic drop",
      "a lifted pre-chorus crest opens wide into a heavy yet emotional bass drop",
    ],
    leadAction: [
      "towering detuned supersaw walls and soaring synth leads carry a huge melodic hook",
      "bright shimmering lead melodies glide over lush wide chord stacks",
    ],
    bassAction: [
      "gritty mid-bass growls punctuate the gaps beneath massive sub-bass chord sustain",
      "warm saturated sub glides anchor the soaring melodic drop with heavy weight",
    ],
    vocalDelivery: [
      "tender intimate verses opening into soaring, cathartic chorus projection",
      "clear emotive lead riding effortlessly above towering chords and bass fills",
    ],
    mixSpace: [
      "towering stereo chord width, crystal-clear center hook pocket, tight centered sub",
      "dramatic contrast between intimate verses and festival-scale melodic drops",
    ],
  },
  {
    id: "dub-industrial-halftime",
    family: "dubstep",
    label: "Industrial Half-Time",
    signals: /industrial|cyber|futuristic|cold|mechanical|dystopian|glitch|neuro|dark/i,
    pocket: [
      "cold mechanical half-time drums with metallic clangs and tight glitch percussion",
      "clinical syncopated rhythm firing sharp industrial snares and precision hi-hats",
    ],
    verseMotion: [
      "cybernetic synth pulses and cold metallic ambience sketch a dystopian frame",
      "stark ticking patterns and filtered dissonant pads wind tight mechanical tension",
    ],
    liftAction: [
      "a glitching data-burst sweep and heavy impact slam into a cold kinetic drop",
      "accelerating metallic fills cut abruptly into a razor-sharp neurofunk switch",
    ],
    leadAction: [
      "surgical neuro-style synth stabs and icy arpeggios slice across dark mechanical space",
      "metallic FM lead bursts lock with cold futuristic sound-design accents",
    ],
    bassAction: [
      "twisting neuro reese bass and sub-octave drops morph tightly through resonant filters",
      "cold heavily sculpted bass surges grind rhythmically against crisp industrial kicks",
    ],
    vocalDelivery: [
      "cool detached phrasing cutting crisply through stark cybernetic textures",
      "focused intense tone anchored cleanly against cold mechanical percussion",
    ],
    mixSpace: [
      "clinical transient definition, icy wide metallic highs, surgical mono sub weight",
      "ultra-tight stereo imaging separating twisted mid-bass from crisp percussion",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* 4. Drum & Bass / Drumstep (5 lineages)                                                     */
/* ------------------------------------------------------------------------------------------ */
const DNB_ARCHETYPES: GenreArchetype[] = [
  {
    id: "dnb-liquid-soul",
    family: "dnb",
    label: "Liquid Soulful Roller",
    signals: /liquid|soul|warm|emotional|smooth|melodic|dreamy|chill|uplifting/i,
    pocket: [
      "silky fast breakbeat groove with crisp feathered hats and a rolling ghost-snare shuffle",
      "flowing drum-and-bass break propelled by tight rim kicks and airy shaker momentum",
    ],
    verseMotion: [
      "warm glowing synth pads and glassy electric keys float smoothly over rolling breaks",
      "lush atmospheric chords and delicate bell plucks establish effortless midnight motion",
    ],
    liftAction: [
      "a sweeping filtered break and soaring pad lift glide seamlessly into the rolling peak",
      "rising airy swells and rapid hat builds open naturally into a warm euphoric drop",
    ],
    leadAction: [
      "emotive shimmering synth keys and glowing melodic arps weave through the fast groove",
      "warm poly-synth chords sustain lush harmonic color over crisp breakbeat detail",
    ],
    bassAction: [
      "deep liquid sine sub rolls smoothly underneath warm melodic bass glides",
      "rounded sub-bass movement locks fluidly with every fast kick accent",
    ],
    vocalDelivery: [
      "soulful airy phrasing gliding effortlessly over the fast rolling breakbeat",
      "warm expressive tone blossoming into silky sustained chorus lines",
    ],
    mixSpace: [
      "silky sparkling hi-hats, lush wide atmospheric pads, deep warm mono sub",
      "effortless balance keeping fast percussion crisp and vocals luminous",
    ],
  },
  {
    id: "dnb-neuro-tech",
    family: "dnb",
    label: "Neurofunk Tech Precision",
    signals: /neuro|dark|tech|cyber|futuristic|heavy|aggressive|sci-fi|cold|fast/i,
    pocket: [
      "razor-tight high-velocity drums firing clinical snare cracks and crisp steppy kicks",
      "surgical fast two-step break with metallic hi-hat precision and tight percussive rolls",
    ],
    verseMotion: [
      "cold sci-fi synth pulses and tense dark drones wind coiled cybernetic pressure",
      "minimal ominous FX sweeps and ticking percussive layers lock dark anticipation",
    ],
    liftAction: [
      "accelerating mechanical snare rolls and pitch-warped risers snap into a ferocious drop",
      "a stark clinical pause detonates straight into a twisting neurofunk surge",
    ],
    leadAction: [
      "cutting metallic synth stabs and icy futuristic motifs slice across the break",
      "surgical modulated synth hits punctuate the relentless fast groove",
    ],
    bassAction: [
      "twisting filter-swept neuro reese bass morphs rapidly over surgical mono sub weight",
      "aggressive snarling basslines lock tightly against clinical steppy drums",
    ],
    vocalDelivery: [
      "sharp urgent phrasing cutting crisply above relentless dark velocity",
      "cool focused delivery anchored tightly in the sparse pre-drop space",
    ],
    mixSpace: [
      "ultra-crisp transient snap, surgical mono sub floor, hyper-detailed stereo mid-bass",
      "clinical separation keeping fast drums and twisting reese bass razor-clean",
    ],
  },
  {
    id: "dnb-jungle-chop",
    family: "dnb",
    label: "Jungle Breakbeat Chop",
    signals: /jungle|breakbeat|old[- ]?school|90s|rave|ragga|chopped|raw|retro/i,
    pocket: [
      "chopped frantic breakbeats slicing rapid snare rolls, syncopated kicks, and ride shimmers",
      "raw kinetic jungle drum edits flipping crisp snare rushes and busy percussive fills",
    ],
    verseMotion: [
      "lush atmospheric rave pads and dub-echoed chord stabs drift over chopped breaks",
      "nostalgic airy synth washes and clipped percussive loops frame classic tension",
    ],
    liftAction: [
      "rapid-fire breakbeat stutters and rising siren sweeps slam into a heavyweight sub drop",
      "frantic snare chops pause for one beat before launching into full-tilt jungle motion",
    ],
    leadAction: [
      "classic rave-era synth chords and dub-delayed stabs ring out across the fast chops",
      "floating ethereal pad melodies contrast sharply with frantic drum edits",
    ],
    bassAction: [
      "booming 808-style sub drops and deep rumbling basslines anchor the sliced breakbeats",
      "heavy rolling sub pulses rumble steadily beneath choppy rapid-fire percussion",
    ],
    vocalDelivery: [
      "rhythmic energetic delivery riding agilely over chopped breakbeat switches",
      "clipped echoing hook phrases bouncing cleanly in dub-style space",
    ],
    mixSpace: [
      "raw crisp breakbeat snap, huge deep sub warmth, wide nostalgic rave pad trails",
      "punchy lively dynamics letting intricate drum chops stay clear and legible",
    ],
  },
  {
    id: "dnb-dancefloor-anthem",
    family: "dnb",
    label: "Dancefloor Anthem",
    signals: /dancefloor|festival|anthem|euphoric|pop|big|energy|mainstage|bright/i,
    pocket: [
      "punchy festival drum-and-bass rhythm with massive snares and driving crisp hats",
      "high-energy fast two-step drums pushing relentless mainstage dancefloor lift",
    ],
    verseMotion: [
      "bright synth plucks and soaring chords build immediate anthemic verse momentum",
      "clean energetic keys and filtered drum pulses pull straight toward a big chorus",
    ],
    liftAction: [
      "escalating snare rolls and huge supersaw risers burst into an explosive dancefloor drop",
      "a vocal-led pre-chorus swell launches wide into a high-impact anthem drop",
    ],
    leadAction: [
      "bright soaring supersaw lead hooks and euphoric arpeggios command the main drop",
      "glossy punchy synth melodies slice cleanly across wide energetic chord stacks",
    ],
    bassAction: [
      "punchy saw-layered basslines and tight centered sub drive huge dancefloor weight",
      "thick energetic mid-bass hooks lock tightly with massive snare impacts",
    ],
    vocalDelivery: [
      "bright commanding chorus hooks soaring effortlessly over high-speed energy",
      "clear upfront phrasing lifting cleanly from intimate verse into festival chorus",
    ],
    mixSpace: [
      "glossy wide stereo leads, massive snare crack, tight mono-locked dancefloor sub",
      "bright polished high-energy mix with clear vocal focus up front",
    ],
  },
  {
    id: "dnb-minimal-roller",
    family: "dnb",
    label: "Minimal Deep Roller",
    signals: /minimal|roller|deep|hypnotic|groove|underground|subtle|step/i,
    pocket: [
      "hypnotic stripped-back drums riding crisp rimshots, tight kicks, and rolling hi-hat ticks",
      "sleek minimal two-step groove propelled by subtle percussion ghosts and sharp snares",
    ],
    verseMotion: [
      "dark sparse synth blips and deep sub pulses establish coiled underground focus",
      "subtle filtered atmospheric washes hover cleanly above disciplined percussion",
    ],
    liftAction: [
      "a taut stripped fill drops effortlessly into a locked, relentless bass roller",
      "minimal rising pressure releases smoothly into deep hypnotic drum-and-bass motion",
    ],
    leadAction: [
      "sparse resonant synth stabs and subtle metallic pings punctuate the rolling groove",
      "hypnotic minimal motif repeats with subtle filter evolution across bars",
    ],
    bassAction: [
      "deep rolling foggy sub-bassline hypnotizes with subtle saturation and tight slides",
      "heavy understated sub pulses lock relentlessly with crisp minimalist drums",
    ],
    vocalDelivery: [
      "cool minimal phrasing woven sparingly into the rolling groove",
      "understated poised tone sitting effortlessly inside the stripped-back pocket",
    ],
    mixSpace: [
      "spacious surgical mix, huge clean sub weight, razor-crisp minimal drum detail",
      "deep underground headroom with zero clutter between drums and bass",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* 5. Bass House / Future House / Bass EDM / Glitch Bass / Future Beats (5 lineages)          */
/* ------------------------------------------------------------------------------------------ */
const BASS_HOUSE_ARCHETYPES: GenreArchetype[] = [
  {
    id: "bh-peak-bounce",
    family: "bass-house",
    label: "Peak-Time Wobble Bounce",
    signals: /club|peak|festival|bounce|heavy|energy|party|wobble|hype/i,
    pocket: [
      "punchy four-on-the-floor kick locking with crisp offbeat open hats and snapping claps",
      "driving club house groove laced with tight percussive fills and swung shaker energy",
    ],
    verseMotion: [
      "filtered bass teases and crisp percussive loops build immediate dancefloor tension",
      "rhythmic chord stabs and tight hat patterns push briskly toward the break",
    ],
    liftAction: [
      "tightening snare rolls and rising pitch sweeps slam into a rubbery bass-house drop",
      "a quick filtered vocal chop pause snaps straight into a peak-time club drop",
    ],
    leadAction: [
      "bouncy metallic synth stabs and bright rhythmic hooks punch across the four-on-the-floor beat",
      "cutting FM lead motifs trade energetic bursts with the bassline",
    ],
    bassAction: [
      "rubbery warping mid-bass wubs and tight sidechained sub bounce relentlessly on every beat",
      "punchy FM wobble bass locks tightly under the kick for huge club groove",
    ],
    vocalDelivery: [
      "confident rhythmic hook lines slicing crisply over the peak-time bounce",
      "punchy energetic vocal phrases echoing cleanly into the drop",
    ],
    mixSpace: [
      "tight club-weight kick and sub punch, crisp wide open hats, upfront mid-bass bite",
      "clean sidechain pumping keeping every low-end bounce razor-sharp",
    ],
  },
  {
    id: "bh-uk-dirty",
    family: "bass-house",
    label: "UK Dirty Tech-Bass",
    signals: /uk|dirty|dark|gritty|raw|underground|warehouse|night|tech/i,
    pocket: [
      "gritty warehouse four-on-the-floor drums with swung UK hi-hats and dry snapping snares",
      "taut underground club rhythm powered by clipped kicks and tight syncopated rim hits",
    ],
    verseMotion: [
      "dark minimal synth pulses and raw percussive ticks build coiled late-night tension",
      "subdued warehouse pads and crisp clipped claps drive steady underground momentum",
    ],
    liftAction: [
      "a stripped drum fill and rising siren filter smash into a dirty growling drop",
      "one bar of tense percussive silence slams back into a raw rolling bass drop",
    ],
    leadAction: [
      "gritty resonant synth stabs and dark acid-tinged blips slash across the groove",
      "raw minimal club hooks jab sharply between heavy bass bars",
    ],
    bassAction: [
      "dirty distorted mid-bass growls and tight gliding sub drive relentless warehouse grit",
      "squelching dark bassline locks aggressively with the swung club kick",
    ],
    vocalDelivery: [
      "cool gritty hook cadence sitting dry and direct over dark warehouse percussion",
      "assertive clipped phrasing cutting cleanly above distorted bass movement",
    ],
    mixSpace: [
      "dry punchy warehouse drums, thick mono sub anchor, gritty mid-bass presence",
      "tight controlled low-end separation with crisp dark hi-hat sheen",
    ],
  },
  {
    id: "bh-glitch-groove",
    family: "bass-house",
    label: "Glitch Experimental Groove",
    signals: /glitch|experimental|future|weird|chop|stutter|wonky|cyber|complex/i,
    pocket: [
      "kinetic syncopated electronic drums flipping tight four-on-the-floor kicks into glitchy micro-fills",
      "crisp fractured percussion weaving sharp rimshots, snappy claps, and agile hat stutters",
    ],
    verseMotion: [
      "glitch-sliced synth plucks and reversed percussive tails sketch playful intricate verses",
      "sparkling micro-arpeggios and crisp rhythmic chops build quirky forward bounce",
    ],
    liftAction: [
      "a rapid stutter edit and pitch-bent sweep snap into a hyper-detailed bass drop",
      "fractured drum fills pivot sharply into a bouncy glitch-laced hook",
    ],
    leadAction: [
      "rapid-fire complextro synth switches and metallic pluck hooks dart across the stereo field",
      "chameleon-like modulated synth leads bounce brightly between glitch accents",
    ],
    bassAction: [
      "elastic pitch-warped bass hits and crisp sub drops trade rapid micro-edits",
      "nimble modulated FM basslines dance tightly around fractured percussion",
    ],
    vocalDelivery: [
      "crisp rhythmic phrasing answered by playful chopped vocal fragments",
      "bright nimble delivery riding effortlessly over intricate rhythmic edits",
    ],
    mixSpace: [
      "ultra-crisp transient clarity, wide playful stereo panning, tight centered sub",
      "clinical separation keeping intricate micro-edits punchy and legible",
    ],
  },
  {
    id: "bh-glossy-pluck",
    family: "bass-house",
    label: "Glossy Future-Pluck",
    signals: /melodic|bright|glossy|uplifting|pop|future house|euphoric|summer/i,
    pocket: [
      "crisp uplifting four-on-the-floor house drums with sparkling hats and tight layered claps",
      "bouncy modern club groove propelled by snappy percussion and energetic fills",
    ],
    verseMotion: [
      "bright electric synth keys and clean plucked chords carry sunny energetic verses",
      "shimmering pads and crisp finger-snap accents build breezy chorus anticipation",
    ],
    liftAction: [
      "accelerating claps and bright rising synth sweeps burst into a radiant mainstage drop",
      "a crisp pre-chorus lift opens smoothly into a bouncy plucked-bass hook",
    ],
    leadAction: [
      "metallic plucked synth leads and glossy chord stabs deliver an instant hook",
      "bright detuned synth melodies shimmer cleanly over tight sidechained chords",
    ],
    bassAction: [
      "punchy metallic future-house bass plucks bounce tightly over a clean sub floor",
      "bouncy melodic synth bass drives the chorus with infectious club lift",
    ],
    vocalDelivery: [
      "bright polished topline soaring cleanly over glossy chord plucks",
      "crisp energetic phrasing lifting effortlessly from verse into upbeat chorus",
    ],
    mixSpace: [
      "glossy airy highs, punchy tight kick-bass glue, wide shimmering synth stereo image",
      "vocal-forward clarity with crisp modern club separation",
    ],
  },
  {
    id: "bh-soulful-beats",
    family: "bass-house",
    label: "Soulful Future-Beat Swing",
    signals: /soul|chill|warm|swing|groove|funk|smooth|r&b|late[- ]?night/i,
    pocket: [
      "unquantized swung electronic beat pairing lazy snapping snares with silky hi-hat shuffles",
      "deep pocketed groove balancing warm punching kicks with crisp syncopated percussion",
    ],
    verseMotion: [
      "warm neo-synth chords and lush electric keys float effortlessly through soulful verses",
      "velvety filtered pads and delicate bell plucks set an intimate late-night pulse",
    ],
    liftAction: [
      "a subtle swung drum fill and blooming chord filter glide into a rich bass-driven hook",
      "rising warm harmonic swells open effortlessly into a deep head-nodding chorus",
    ],
    leadAction: [
      "lush seventh-voicing synth chords and silky pitch-bent leads glide over the swung pocket",
      "warm expressive synth keys weave smooth counter-melodies around the groove",
    ],
    bassAction: [
      "rounded deep sub glides and expressive synth bass licks anchor the swung pocket",
      "warm saturated sub pulses hug every lazy kick with rich harmonic weight",
    ],
    vocalDelivery: [
      "silky behind-the-beat phrasing gliding warmly over lush swung chords",
      "intimate expressive delivery lifting smoothly with soft layered harmonies",
    ],
    mixSpace: [
      "warm rich midrange, silky airy highs, deep rounded sub weight",
      "spacious natural pocket keeping every swung snare and synth chord breathing",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* 6. Moombahton / Baile Funk / Afro Tech House (4 lineages)                                  */
/* ------------------------------------------------------------------------------------------ */
const GLOBAL_CLUB_ARCHETYPES: GenreArchetype[] = [
  {
    id: "gc-perc-drive",
    family: "global-club",
    label: "Hypnotic Percussion Drive",
    signals: /afro|tribal|hypnotic|percussion|ritual|deep|groove|rolling/i,
    pocket: [
      "hypnotic polyrhythmic club drums layering punchy kicks with interlocking shakers and crisp congas",
      "rolling percussive groove driving taut woodblock accents and syncopated rim patterns",
    ],
    verseMotion: [
      "warm pulsing synth chords and hypnotic percussive layers build steady trance-like motion",
      "sparse rhythmic plucks and echoing shakers open wide atmospheric club space",
    ],
    liftAction: [
      "escalating hand-percussion rolls and rising filtered chords release into a deep peak groove",
      "a stripped percussive breakdown builds heat before dropping back into full rhythmic drive",
    ],
    leadAction: [
      "warm hypnotic synth motifs and melodic marimba-like plucks weave through the rhythm",
      "resonant atmospheric synth leads glide smoothly across rolling polyrhythms",
    ],
    bassAction: [
      "deep rolling sub bass locks tightly with every kick and syncopated percussion accent",
      "warm rounded bassline pulses steadily underneath intricate top percussion",
    ],
    vocalDelivery: [
      "hypnotic rhythmic phrasing woven seamlessly into the rolling percussive pocket",
      "warm commanding hook chants lifting cleanly over deep club drums",
    ],
    mixSpace: [
      "wide panned intricate percussion, deep warm mono sub, clean spacious midrange",
      "punchy natural transient snap with enveloping atmospheric depth",
    ],
  },
  {
    id: "gc-carnival-bounce",
    family: "global-club",
    label: "Carnival Sub-Bounce",
    signals: /baile|funk|favela|bounce|party|carnival|kinetic|hype|brazil/i,
    pocket: [
      "kinetic tamborzão-style syncopated drums pounding crisp rims, snapping claps, and bouncy kicks",
      "high-energy percussive bounce locking syncopated tom rhythms with sharp rhythmic stops",
    ],
    verseMotion: [
      "raw rhythmic synth stabs and clipped percussive chants spark instant kinetic momentum",
      "sharp brassy synth hits and dry drum accents keep the pocket spring-loaded",
    ],
    liftAction: [
      "a sudden percussive cut and rapid vocal-chop call launch straight into a pounding sub drop",
      "escalating tom fills slam directly into a swaggering bass-heavy club hook",
    ],
    leadAction: [
      "punchy brassy synth riffs and catchy staccato hooks stab sharply across the rhythm",
      "high-energy chopped synth leads dance briskly over syncopated percussion",
    ],
    bassAction: [
      "booming 808 sub hits and gritty bass slides drive relentless floor-shaking bounce",
      "heavy syncopated sub pulses punch straight through the rhythmic gaps",
    ],
    vocalDelivery: [
      "assertive rhythmic hook cadence firing tightly with percussive call-and-response",
      "high-energy upfront presence driving crowd-ready bounce",
    ],
    mixSpace: [
      "massive punchy mono sub, razor-dry percussive snap, wide vibrant stereo hits",
      "high-impact club clarity keeping drums and bass locked tightly up front",
    ],
  },
  {
    id: "gc-late-night-tech",
    family: "global-club",
    label: "Late-Night Tribal Tech",
    signals: /dark|night|tech|underground|minimal|moody|warehouse|sleek/i,
    pocket: [
      "sleek four-on-the-floor club drums laced with dark syncopated percussion and tight shakers",
      "driving late-night groove pairing clipped kicks with hypnotic rimshot syncopation",
    ],
    verseMotion: [
      "dark filtered synth chords and subtle percussive echoes carve sleek underground atmosphere",
      "brooding minimal synth pulses hover tightly over rolling low-end tension",
    ],
    liftAction: [
      "a tense percussion-only strip and dark filter swell drop hard into the full tech groove",
      "rising metallic noise sweeps unlock a sleek peak-hour club peak",
    ],
    leadAction: [
      "dark resonant synth stabs and hypnotic arpeggio flickers glint through the shadows",
      "sleek moody lead motifs evolve subtly across extended club bars",
    ],
    bassAction: [
      "tight rolling sub-bass groove locks relentlessly beneath dark percussive accents",
      "deep saturated club bass pulses drive sleek hypnotic weight",
    ],
    vocalDelivery: [
      "cool hypnotic phrasing drifting darkly over sleek underground drums",
      "restrained seductive cadence sitting cleanly inside the late-night pocket",
    ],
    mixSpace: [
      "sleek dark club balance, tight mono sub pressure, crisp wide percussion detail",
      "clean dynamic headroom with polished underground stereo width",
    ],
  },
  {
    id: "gc-melodic-sunlit",
    family: "global-club",
    label: "Sunlit Melodic Groove",
    signals: /melodic|warm|summer|sunset|uplifting|bright|moombahton|tropical|euphoric/i,
    pocket: [
      "sun-drenched dembow-inflected club drums with crisp snares, warm kicks, and breezy shakers",
      "lively mid-tempo groove balancing punchy syncopated kicks with bright rhythmic claps",
    ],
    verseMotion: [
      "warm glowing synth plucks and sunlit chord washes set an effortless coastal vibe",
      "bright rhythmic keys and airy percussive accents carry breezy upbeat verses",
    ],
    liftAction: [
      "swelling pitched risers and snappy snare fills open brightly into a joyful chorus drop",
      "a breezy filtered break launches cleanly into a glowing, groove-heavy hook",
    ],
    leadAction: [
      "catchy warm synth plucks and shimmering flute-like synth leads trace infectious hooks",
      "bright detuned chord stabs bounce warmly across the sunlit groove",
    ],
    bassAction: [
      "warm punchy sub bass and bouncy synth basslines lift every syncopated kick",
      "rounded deep low end grooves smoothly underneath vibrant rhythmic leads",
    ],
    vocalDelivery: [
      "warm radiant phrasing gliding smoothly over breezy syncopated drums",
      "infectious rhythmic delivery opening into bright uplifting chorus hooks",
    ],
    mixSpace: [
      "bright open sunlit top end, warm full low-end bounce, wide inviting stereo balance",
      "clean vocal presence resting effortlessly above crisp tropical-club percussion",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* 7. Trap / Modern Rap / Sung Rap / EDM Trap (5 lineages)                                    */
/* ------------------------------------------------------------------------------------------ */
const TRAP_ARCHETYPES: GenreArchetype[] = [
  {
    id: "trap-minimal-pocket",
    family: "trap",
    label: "Minimalist 808 Pocket",
    signals: /minimal|clean|bounce|pocket|swagger|club|sparse|modern|sleek/i,
    pocket: [
      "crisp minimalist trap drums locking snappy claps, dry rim accents, and agile hi-hat rolls",
      "clean bouncy 808-and-snare pocket with disciplined space between syncopated hat bursts",
    ],
    verseMotion: [
      "sparse hypnotic synth bells and dry rhythmic ticks leave huge upfront space for cadence",
      "minimal dark pluck loops hold a sleek, coiled bounce across the verses",
    ],
    liftAction: [
      "a crisp drum cutout snaps straight back into a commanding hook pocket",
      "tight hi-hat accelerations pivot cleanly into a fuller, punchier chorus groove",
    ],
    leadAction: [
      "icy minimalist synth bell motifs repeat with hypnotic rhythmic precision",
      "sleek plucked synth hooks dart cleanly around the dry snare crack",
    ],
    bassAction: [
      "booming clean 808 sub bass hits hard with crisp short slides on key downbeats",
      "punchy mono 808s lock tightly against dry kicks with generous pocket breathing room",
    ],
    vocalDelivery: [
      "confident dry cadence locked tightly in front of the sparse beat with crisp ad-lib echoes",
      "poised swaggering delivery riding cleanly through every open pocket",
    ],
    mixSpace: [
      "ultra-clean vocal-forward mix, huge centered 808 punch, crisp dry hi-hat sparkle",
      "disciplined sparse midrange giving drums and voice effortless authority",
    ],
  },
  {
    id: "trap-atmospheric-melodic",
    family: "trap",
    label: "Atmospheric Melodic Trap",
    signals: /melodic|emotional|moody|ambient|late[- ]?night|sung|autotune|dreamy|nostalgic|sad/i,
    pocket: [
      "spacious rolling trap drums pairing soft punching kicks with silky fast hi-hat patterns",
      "gliding half-time rhythm driven by crisp rim snares and subtle reverbed clap tails",
    ],
    verseMotion: [
      "lush filtered synth pads and glistening electric keys drift through late-night verses",
      "reversed atmospheric synth swells and soft bell arps paint moody nocturnal space",
    ],
    liftAction: [
      "a blooming pad filter and crisp snare pickup open smoothly into an emotive chorus",
      "swelling atmospheric harmonies lift effortlessly into the melodic hook",
    ],
    leadAction: [
      "shimmering melancholic synth keys and airy ambient plucks anchor the emotional hook",
      "lush detuned synth melodies glow softly across wide reverberant pads",
    ],
    bassAction: [
      "deep warm 808 sub bass glides smoothly under long melancholic chord changes",
      "saturated rounded 808s sustain rich emotional weight without overpowering the keys",
    ],
    vocalDelivery: [
      "expressive melodic phrasing with smooth tuned glides and airy late-night reverb tails",
      "intimate vulnerable verse cadence lifting into soaring, haunting hook lines",
    ],
    mixSpace: [
      "wide hazy atmospheric stereo space, deep warm 808 floor, glossy upfront vocal sheen",
      "lush enveloping depth with crisp clean hi-hat detail cutting above the pads",
    ],
  },
  {
    id: "trap-hard-brass",
    family: "trap",
    label: "Hard Brass & Distorted 808",
    signals: /hard|aggressive|hype|anthem|rage|dark|heavy|brass|banger|explosive|edm/i,
    pocket: [
      "thunderous aggressive trap drums slamming heavy kicks, cracking snares, and frantic hat triplets",
      "relentless high-energy percussion firing sharp snare rolls and crashing accents",
    ],
    verseMotion: [
      "menacing brassy synth stabs and stark ticking hats coil explosive verse intensity",
      "dark urgent synth pulses march relentlessly toward a massive hook",
    ],
    liftAction: [
      "machine-gun snare fills and roaring synth brass swells erupt into an explosive chorus hook",
      "a stark split-second cut slams directly into distorted 808s and towering brass hits",
    ],
    leadAction: [
      "towering synthetic brass stabs and gritty saw leads roar across every hook bar",
      "aggressive detuned synth hooks slash forcefully over pounding trap percussion",
    ],
    bassAction: [
      "heavily saturated distorted 808s slam with ferocious low-mid growl and sub weight",
      "crushing clipped 808 glides hammer downbeats with maximum club authority",
    ],
    vocalDelivery: [
      "ferocious high-energy cadence projecting commandingly over distorted 808 impact",
      "intense forceful hook lines punctuated by sharp energetic ad-libs",
    ],
    mixSpace: [
      "massive distorted 808 power, razor-sharp snare crack, towering wide synth brass",
      "punchy club-ready loudness with crisp upfront vocal intelligibility",
    ],
  },
  {
    id: "trap-dreamy-plugg",
    family: "trap",
    label: "Dreamy Plugg Keys",
    signals: /plugg|bright|bouncy|floaty|chill|smooth|airy|colorful|synth|keys/i,
    pocket: [
      "bouncy buoyant trap drums with crisp rim claps, light skipping kicks, and airy hi-hat patterns",
      "floating syncopated rhythm weaving snappy percussion accents and playful rim rolls",
    ],
    verseMotion: [
      "sparkling electric keys and glassy synth chords float effortlessly through airy verses",
      "lush shimmering bell arps and soft chime textures create a weightless groove",
    ],
    liftAction: [
      "a breezy percussive fill and bright chord bloom glide straight into a bouncy hook",
      "light rising chime swells open smoothly into a sparkling chorus groove",
    ],
    leadAction: [
      "glittering dreamy synth keys and playful bell melodies bounce gently above the drums",
      "lush airy synth leads trace bright hypnotic hooks across smooth chords",
    ],
    bassAction: [
      "bouncy rounded 808 sub hops nimbly along a melodic low-end pattern",
      "clean punchy 808 pulses dance lightly under shimmering synth harmony",
    ],
    vocalDelivery: [
      "relaxed effortless melodic flow floating smoothly over glossy sparkling keys",
      "light conversational phrasing lifting playfully into catchy chorus hooks",
    ],
    mixSpace: [
      "airy sparkling top end, bouncy clean 808 focus, glossy wide stereo keys",
      "lightweight crisp balance with zero heavy midrange clutter",
    ],
  },
  {
    id: "trap-cinematic-grit",
    family: "trap",
    label: "Cinematic Dark Grit",
    signals: /cinematic|ominous|epic|dramatic|brooding|gritty|tension|thriller|story/i,
    pocket: [
      "dramatic heavy-footed trap drums with booming low kicks and taut cracking snares",
      "deliberate menacing rhythm balancing sharp hi-hat surges with cavernous percussive hits",
    ],
    verseMotion: [
      "ominous minor-key synth pads and stark metallic chimes hold gripping cinematic tension",
      "brooding low synth pulses and haunting sparse keys frame dramatic storytelling verses",
    ],
    liftAction: [
      "swelling dark synth layers and pounding tom patterns build into a commanding chorus",
      "rising eerie harmonic tension breaks wide into a dramatic, heavy-hitting hook",
    ],
    leadAction: [
      "haunting minor synth melodies and dark dramatic brassy swells command the chorus",
      "cold sharp synth leads cut starkly across wide brooding soundscapes",
    ],
    bassAction: [
      "menacing long-sustain 808 sub swells rumble darkly beneath every bar",
      "heavy pitch-sliding sub bass anchors the cinematic scope with tense weight",
    ],
    vocalDelivery: [
      "intense focused storytelling delivery rising dramatically into commanding chorus lines",
      "gritty controlled presence sitting dead-center above wide dark atmosphere",
    ],
    mixSpace: [
      "widescreen dark atmospheric depth, thunderous centered 808 weight, razor-crisp snares",
      "dramatic dynamic swing between tense sparse verses and towering hooks",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* 8. Phonk / Drift Phonk / Brazilian Phonk (4 lineages)                                      */
/* ------------------------------------------------------------------------------------------ */
const PHONK_ARCHETYPES: GenreArchetype[] = [
  {
    id: "phonk-memphis-grit",
    family: "phonk",
    label: "Memphis Grit Bounce",
    signals: /memphis|classic|old[- ]?school|dark|chill|gritty|underground|lo-?fi|tape/i,
    pocket: [
      "gritty swinging Memphis-style trap drums with clipped snares and rolling hi-hat shuffles",
      "gritty hard-hitting rhythm pairing punchy saturated kicks with snappy rim taps",
    ],
    verseMotion: [
      "dark filtered synth samples and eerie pitched vocal chops set shadowy street mood",
      "murky minor-key synth loops and crisp percussive ticks lock a menacing head-nod",
    ],
    liftAction: [
      "a clipped snare roll and tape-warmth swell drop straight into a heavy cruising hook",
      "brief filtered drum strip slams back into full saturated bass-and-cowbell motion",
    ],
    leadAction: [
      "haunted lo-fi synth chords and classic metallic cowbell motifs cut darkly over the groove",
      "gritty pitched synth stabs loop with sinister hypnotic swagger",
    ],
    bassAction: [
      "saturated warm 808 sub pulses rumble thickly underneath clipped snares",
      "heavy rumbling sub glides hug the swung kick with gritty harmonic warmth",
    ],
    vocalDelivery: [
      "chopped dark vocal samples and low-register rhythmic hooks riding deep in the pocket",
      "gritty assertive cadence tucked smoothly into saturated underground texture",
    ],
    mixSpace: [
      "saturated warm midrange grit, heavy mono 808 floor, crisp dark hi-hats",
      "cohesive gritty glue keeping drums punchy and atmosphere shadowed",
    ],
  },
  {
    id: "phonk-drift-octane",
    family: "phonk",
    label: "High-Octane Cowbell Drift",
    signals: /drift|fast|car|race|aggressive|hype|cowbell|energy|hard|gym/i,
    pocket: [
      "relentless high-speed drift drums pounding clipped kicks, piercing snares, and crisp hats",
      "driving kinetic percussion firing rapid hi-hat bursts and snappy metallic claps",
    ],
    verseMotion: [
      "cutting distorted cowbell riffs and taut percussive loops launch immediate adrenaline",
      "dark pulsing synth stabs wind ferocious street-race velocity",
    ],
    liftAction: [
      "accelerating snare rushes and revving filter sweeps smash into an explosive drop",
      "a dead-stop cowbell solo slams directly into distorted 808 overdrive",
    ],
    leadAction: [
      "razor-sharp 808 cowbell melodies drive iconic high-octane hooks across every bar",
      "aggressive distorted synth riffs double the cowbell line for relentless momentum",
    ],
    bassAction: [
      "overdriven distorted 808 bass slams relentlessly with ferocious crunch and sub punch",
      "crushing clipped basslines hammer every kick with maximum aggressive drive",
    ],
    vocalDelivery: [
      "chopped aggressive vocal loops firing rhythmically in tight lockstep with the cowbell",
      "ferocious upfront cadence cutting sharply over distorted 808 impact",
    ],
    mixSpace: [
      "loud aggressive front-row punch, crisp cutting cowbell presence, huge distorted 808",
      "tight controlled transients keeping high-speed hits sharp and distinct",
    ],
  },
  {
    id: "phonk-baile-sub",
    family: "phonk",
    label: "Sub-Heavy Baile Phonk",
    signals: /brazil|baile|funk|bounce|sub|party|club|percussion/i,
    pocket: [
      "explosive Brazilian baile-phonk drums pounding syncopated tamborzão kicks and sharp rims",
      "hyper-kinetic percussive bounce fusing clipped snare hits with driving favela rhythms",
    ],
    verseMotion: [
      "raw chopped vocal percussions and stark metallic stabs ignite instant club bounce",
      "clipped brassy hits and pounding rhythmic ticks coil explosive energy",
    ],
    liftAction: [
      "a stark rhythmic vocal chop drop-out crashes straight into thunderous distorted sub",
      "rapid percussive stutters unleash an unstoppable bass-driven club drop",
    ],
    leadAction: [
      "aggressive pitch-bent cowbell hooks and gritty synth stabs fire across the syncopated beat",
      "punchy metallic rave riffs lock tightly with chopped percussive vocals",
    ],
    bassAction: [
      "earthquake distorted sub bass slams syncopated rhythms with relentless club weight",
      "clipped booming 808 hits shake the floor between sharp rimshot strikes",
    ],
    vocalDelivery: [
      "chopped high-energy rhythmic chants driving relentless call-and-response bounce",
      "bold percussive vocal hooks sitting right in front of the pounding sub",
    ],
    mixSpace: [
      "massive floor-shaking mono sub, razor-sharp dry percussion, loud aggressive clarity",
      "punchy club-ready impact keeping chopped hooks crisp above distorted bass",
    ],
  },
  {
    id: "phonk-wave-atmos",
    family: "phonk",
    label: "Atmospheric Wave-Phonk",
    signals: /wave|atmospheric|emotional|night|cyber|neon|melodic|dreamy|smooth/i,
    pocket: [
      "gliding nocturnal drums balancing punchy saturated kicks with crisp airy hi-hat rolls",
      "sleek driving rhythm pairing reverbed claps with tight syncopated percussion",
    ],
    verseMotion: [
      "wide shimmering reese pads and moody synth arpeggios paint midnight highway atmosphere",
      "haunting neon-lit synth swells and distant chopped whispers open expansive space",
    ],
    liftAction: [
      "a sweeping wide synth riser and crisp snare fill bloom into a soaring wave-phonk drop",
      "filtered atmospheric chords open cleanly into glowing dark bass momentum",
    ],
    leadAction: [
      "soaring detuned reese-wave leads and glassy cowbell accents glow across dark harmony",
      "wide emotional synth lines cut nostalgically above rolling nocturnal drums",
    ],
    bassAction: [
      "thick gliding reese sub bass sustains rich midnight weight beneath wide synth chords",
      "warm saturated 808 glides carry sweeping harmonic motion",
    ],
    vocalDelivery: [
      "haunting reverbed vocal chops and sleek nocturnal phrasing floating across wide space",
      "cool atmospheric delivery woven smoothly into glowing dark synth layers",
    ],
    mixSpace: [
      "widescreen luminous synth depth, thick centered reese sub, crisp clean drums",
      "dramatic nocturnal contrast between shimmering highs and deep low end",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* 9. UK Drill / NY Drill (4 lineages)                                                        */
/* ------------------------------------------------------------------------------------------ */
const DRILL_ARCHETYPES: GenreArchetype[] = [
  {
    id: "drill-icy-minimal",
    family: "drill",
    label: "Icy Sliding 808 Minimal",
    signals: /icy|cold|minimal|dark|uk|raw|menacing|street|sparse/i,
    pocket: [
      "signature offbeat drill drums with skipping counter-snares, crisp ticks, and staggered kicks",
      "razor-tight syncopated drill percussion firing displaced snares and stark hi-hat patterns",
    ],
    verseMotion: [
      "icy minor-key synth keys and stark eerie pads carve cold nocturnal tension",
      "sparse metallic bell notes and dry hi-hat skips leave commanding vocal room",
    ],
    liftAction: [
      "a dead-stop drum cut and sliding sub preview slam directly into full drill percussion",
      "rapid snare skips launch cleanly into an aggressive sliding-808 hook",
    ],
    leadAction: [
      "cold minimalist minor-key synth notes ring out starkly over displaced snares",
      "icy haunting synth bells repeat with menacing nocturnal restraint",
    ],
    bassAction: [
      "aggressive octave-sliding 808 bass whips sharply across the offbeat kick pocket",
      "deep gliding 808 sweeps punch hard with razor-clean portamento bends",
    ],
    vocalDelivery: [
      "cold incisive cadence cutting dead-center over staggered snares and sliding 808s",
      "controlled menacing delivery anchored sharply in the sparse pockets",
    ],
    mixSpace: [
      "dry upfront vocal clarity, surgical sliding 808 sub power, icy crisp hi-hats",
      "stark clean separation keeping every displaced snare and bass glide lethal",
    ],
  },
  {
    id: "drill-sample-chop",
    family: "drill",
    label: "Sample-Chopped Melodic Drill",
    signals: /sample|ny|chop|melodic|soul|vocal|bouncy|energetic|fast/i,
    pocket: [
      "brisk NY-style drill drums with snappy syncopated snares, rapid kicks, and bouncy hats",
      "high-energy skipping percussion locking crisp rimshots with restless hi-hat rolls",
    ],
    verseMotion: [
      "bright pitched vocal-chop loops and warm synth keys drive infectious street bounce",
      "rhythmic chopped sample hooks and crisp hats spark immediate momentum",
    ],
    liftAction: [
      "a brief chopped-sample solo snaps straight into pounding kicks and gliding 808s",
      "rapid counter-snare fills pivot cleanly into a high-energy hook section",
    ],
    leadAction: [
      "soulful sped-up vocal-chop melodies and crisp synth stabs bounce over the drill grid",
      "catchy looped synth hooks contrast brightly against gritty sliding bass",
    ],
    bassAction: [
      "punchy gliding 808 bass whips rapidly underneath bright chopped hooks",
      "heavy bouncy 808 slides drive relentless kinetic energy",
    ],
    vocalDelivery: [
      "energetic urgent cadence riding aggressively on top of the chopped sample hook",
      "sharp charismatic phrasing locking tightly with skipping snares",
    ],
    mixSpace: [
      "bright centered sample chops, hard-hitting 808 glide punch, crisp upfront drums",
      "high-energy street mix keeping vocals clear over busy chopped layers",
    ],
  },
  {
    id: "drill-dark-cinematic",
    family: "drill",
    label: "Dark Dramatic Drill",
    signals: /cinematic|dramatic|epic|brooding|heavy|intense|ominous|anthem/i,
    pocket: [
      "heavy dramatic drill drums pounding deep kicks and crisp reverberant counter-snares",
      "commanding syncopated rhythm pairing taut hi-hat patterns with booming percussive accents",
    ],
    verseMotion: [
      "brooding synth-choir pads and dark minor synth keys build widescreen menace",
      "tense atmospheric drones and eerie high synth sustains hold dark cinematic dread",
    ],
    liftAction: [
      "swelling dark synth layers and a sharp silence detonate into heavy sliding 808s",
      "rising dramatic tension snaps straight into a towering dark hook",
    ],
    leadAction: [
      "sweeping dark synthetic choir textures and menacing minor synth leads tower over the beat",
      "dramatic brassy synth stabs reinforce every heavy bar with stark authority",
    ],
    bassAction: [
      "towering saturated 808 slides rumble darkly across wide cinematic space",
      "heavy menacing sub glides anchor the dramatic hook with iron weight",
    ],
    vocalDelivery: [
      "commanding intense delivery projecting clearly across widescreen dark atmosphere",
      "focused urgent flow rising powerfully into an anthemic street hook",
    ],
    mixSpace: [
      "wide dramatic atmospheric depth, thunderous centered 808 glides, razor-sharp snares",
      "clean contrast between cavernous dark synth beds and dry upfront vocals",
    ],
  },
  {
    id: "drill-club-jersey",
    family: "drill",
    label: "Syncopated Club Drill",
    signals: /club|jersey|dance|party|upbeat|bouncy|groove|kinetic/i,
    pocket: [
      "hyper-kinetic drill drums blending offbeat snares with bouncy club-style kick patterns",
      "driving dance-ready percussion firing brisk hi-hat skips and snappy claps",
    ],
    verseMotion: [
      "crisp rhythmic synth plucks and bouncing percussive ticks lock immediate movement",
      "bright edgy synth stabs and clipped rhythmic accents keep verses springy",
    ],
    liftAction: [
      "rapid bouncy kick fills snap straight into an electric club-drill chorus",
      "tight percussive stops launch seamlessly into a high-energy sliding verse",
    ],
    leadAction: [
      "catchy edgy synth plucks and crisp rhythmic stabs bounce across the club pocket",
      "playful aggressive synth hooks ride cleanly over rapid kick-and-snare switches",
    ],
    bassAction: [
      "nimble punchy 808 slides bounce briskly with club-floor sub impact",
      "tight elastic sub glides lock seamlessly with bouncy kick patterns",
    ],
    vocalDelivery: [
      "agile high-energy cadence riding effortlessly over bouncy club-drill switches",
      "punchy infectious hook delivery built for crisp rhythmic bounce",
    ],
    mixSpace: [
      "tight punchy club transients, lively crisp top end, centered hard-hitting 808s",
      "clean energetic separation keeping rapid kicks and vocals razor-clear",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* 10. Techno (Techno / Melodic / Minimal / Peak-Time / Hard / Acid) — 5 lineages             */
/* ------------------------------------------------------------------------------------------ */
const TECHNO_ARCHETYPES: GenreArchetype[] = [
  {
    id: "tech-berlin-hypnotic",
    family: "techno",
    label: "Berlin Warehouse Hypnotic",
    signals: /berlin|warehouse|hypnotic|dark|deep|underground|raw|rolling|driving/i,
    pocket: [
      "relentless four-on-the-floor warehouse kick locking with rolling closed sixteenth hats and crisp claps",
      "hypnotic driving 909 rhythm propelled by tight metallic rides and subtle offbeat percussion",
    ],
    verseMotion: [
      "filtered dub-chord ghosts and dark industrial textures evolve gradually over steady kicks",
      "minimal resonant synth pulses and distant warehouse reverb build trance-like immersion",
    ],
    liftAction: [
      "a stripped kick-less breakdown and long filter sweep release powerfully into full warehouse drive",
      "rising white-noise tension and accelerating claps lock seamlessly into the peak groove",
    ],
    leadAction: [
      "hypnotic evolving analog synth sequences twist subtly through resonant filter modulation",
      "dark metallic synth stabs echo rhythmically across wide cavern reverb",
    ],
    bassAction: [
      "rumbling sidechained sub rumble hugs every four-on-the-floor kick with relentless weight",
      "tight pulsing analog mono bass locks mechanically beneath the rolling hats",
    ],
    vocalDelivery: [
      "sparse whispered phrases treated as dark rhythmic texture inside the warehouse space",
      "detached hypnotic spoken hooks echoing subtly through filtered delay tails",
    ],
    mixSpace: [
      "deep cavernous warehouse depth, monolithic centered kick-rumble, razor-crisp metallic hats",
      "controlled dark dynamics keeping hypnotic repetition clean and immersive",
    ],
  },
  {
    id: "tech-melodic-emotional",
    family: "techno",
    label: "Melodic Emotional Afterlife",
    signals: /melodic|emotional|epic|soaring|euphoric|cinematic|afterlife|arp|atmospheric/i,
    pocket: [
      "clean driving four-on-the-floor kick with silky offbeat open hats and crisp layered claps",
      "expansive melodic-techno groove propelled by tight rolling shakers and polished snares",
    ],
    verseMotion: [
      "shimmering arpeggiated analog synths and lush minor pads unfold gradually over steady pulse",
      "emotive filtered synth motifs bloom gently across wide atmospheric space",
    ],
    liftAction: [
      "a soaring breakdown with rising resonant arpeggios swells into a breathtaking peak return",
      "dramatic sustained chords and crisp snare builds open wide into an anthemic chorus peak",
    ],
    leadAction: [
      "soaring analog-modeled saw leads and hypnotic polyphonic arps command the emotional peak",
      "rich expressive synth melodies unfold patiently over suspended minor harmony",
    ],
    bassAction: [
      "rolling sixteenth-note analog bassline drives cleanly underneath wide lush pads",
      "deep warm sub pulses anchor the soaring melodic layers with effortless poise",
    ],
    vocalDelivery: [
      "ethereal haunting phrasing floating transparently over lush arpeggiated beds",
      "intimate emotive verses opening gracefully into soaring reverbed chorus sustain",
    ],
    mixSpace: [
      "widescreen crystalline stereo width, deep clean rolling low end, shimmering top-end air",
      "refined dynamic polish balancing towering arps with punchy four-on-the-floor drive",
    ],
  },
  {
    id: "tech-acid-303",
    family: "techno",
    label: "Acid 303 Squelch Drive",
    signals: /acid|303|squelch|rave|90s|psychedelic|trippy|raw|hardware/i,
    pocket: [
      "raw 909 four-on-the-floor drums snapping crisp claps, sizzling open hats, and driving rides",
      "jacking hardware drum-machine groove powered by punchy kicks and tight rimshot accents",
    ],
    verseMotion: [
      "bubbling muted 303 bass sequences slowly twist open over raw mechanical percussion",
      "hypnotic hardware hi-hats and resonant filter clicks build acid-house-to-techno heat",
    ],
    liftAction: [
      "a screaming resonance sweep and rattling 909 snare roll launch straight into peak acid chaos",
      "filtering drums cut away to solo squelching 303 lines before slamming back at full tilt",
    ],
    leadAction: [
      "squelching resonant 303 acid lines twist and slide relentlessly across driving bars",
      "raw analog synth stabs jab brightly beside screaming high-resonance filter sweeps",
    ],
    bassAction: [
      "accented 303 acid bass locks fiercely with the punchy hardware kick",
      "raw driving sub pulse reinforces every squelching accented note",
    ],
    vocalDelivery: [
      "clipped hypnotic rave phrases echoing tightly through analog delay",
      "raw rhythmic spoken cues cutting cleanly over squelching hardware lines",
    ],
    mixSpace: [
      "raw analog hardware punch, sizzling cutting 303 midrange, rock-solid centered 909 kick",
      "lively unpolished club energy with crisp stereo delay trails",
    ],
  },
  {
    id: "tech-minimal-dub",
    family: "techno",
    label: "Minimal Dub-Chord Strip",
    signals: /minimal|dub|subtle|clean|groovy|afterhours|late[- ]?night|micro|sleek/i,
    pocket: [
      "surgical stripped-back four-on-the-floor kick with crisp micro-percussion and tight rim clicks",
      "sleek minimal groove balancing dry closed hats, subtle tom ghosts, and exact spacing",
    ],
    verseMotion: [
      "echoing dub-techno chord stabs and delicate percussive blips hover over clean pulse",
      "subtle filtered static textures and crisp clicks create hypnotic late-night minimalism",
    ],
    liftAction: [
      "a subtle kick removal lets dub delays echo across the room before sliding smoothly back in",
      "gradual filter opening adds crisp hi-hat momentum without breaking hypnotic composure",
    ],
    leadAction: [
      "warm delay-drenched dub chord stabs pulse sparsely with subtle filter evolution",
      "minimal pinpoint synth plucks converse quietly across wide stereo echoes",
    ],
    bassAction: [
      "deep clean sub bass pulses minimally on the offbeats to lock an effortless pocket",
      "subtle warm mono bassline hugs the kick with disciplined restraint",
    ],
    vocalDelivery: [
      "minimal whispered vocal fragments tucked gently inside dub-echo space",
      "cool restrained spoken lines blending seamlessly with sparse micro-percussion",
    ],
    mixSpace: [
      "ultra-clean surgical space, deep warm mono sub, lush wide dub-chord echoes",
      "spotless minimal separation where every subtle click and echo breathes",
    ],
  },
  {
    id: "tech-peak-industrial",
    family: "techno",
    label: "Peak-Time Industrial Drive",
    signals: /hard|peak|industrial|fast|intense|aggressive|rave|warehouse|heavy|brutal/i,
    pocket: [
      "pounding high-tempo industrial kicks slamming distorted claps and relentless metallic rides",
      "ferocious peak-time four-on-the-floor drive with razor-sharp offbeat hats and noisy percussion",
    ],
    verseMotion: [
      "clanging metallic rhythms and menacing filtered sirens wind unstoppable warehouse intensity",
      "stark dissonant synth drones and hammering kicks establish ruthless forward speed",
    ],
    liftAction: [
      "a deafening siren riser and hammering kick-roll detonate into a crushing peak-time return",
      "a razor-short industrial noise cut slams back into full-force rave percussion",
    ],
    leadAction: [
      "piercing rave stabs and gritty industrial synth riffs slash relentlessly across the peak",
      "distorted high-tension synth hooks roar above hammering warehouse drums",
    ],
    bassAction: [
      "crushing distorted kick-rumble fuses low-end pressure into a wall of forward force",
      "relentless saturated sub-bass pulses hammer tightly with zero slack",
    ],
    vocalDelivery: [
      "urgent distorted hook phrases cutting fiercely over pounding warehouse force",
      "raw commanding vocal bursts echoed darkly across industrial space",
    ],
    mixSpace: [
      "crushing front-and-center low-end impact, razor-sharp metallic highs, dense controlled power",
      "high-voltage warehouse punch keeping fast transients lethal and clear",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* 11. House (House / Deep / Tech / Progressive) — 5 lineages                                 */
/* ------------------------------------------------------------------------------------------ */
const HOUSE_ARCHETYPES: GenreArchetype[] = [
  {
    id: "house-warm-deep",
    family: "house",
    label: "Warm Rhodes Deep Groove",
    signals: /deep|warm|soul|rhodes|jazz|lush|late[- ]?night|smooth|chill/i,
    pocket: [
      "warm swinging four-on-the-floor house groove with brushed shakers and soft crisp claps",
      "silky deep-house rhythm pairing a rounded kick with shuffled open hi-hats and rim taps",
    ],
    verseMotion: [
      "lush Rhodes electric piano chords and warm analog pads glide smoothly over light percussion",
      "velvety jazz-tinted keys and subtle bass pulses set an inviting late-night lounge mood",
    ],
    liftAction: [
      "a gentle filtered chord swell and crisp shaker lift glide effortlessly into the main groove",
      "warm layered chord pads bloom smoothly as the full bassline locks in",
    ],
    leadAction: [
      "warm seventh-chord Rhodes voicings and mellow organ stabs anchor soulful melody",
      "silky filtered synth leads float warmly above lush harmonic beds",
    ],
    bassAction: [
      "deep rounded analog bassline bounces warmly in syncopated conversation with the kick",
      "smooth sub-warmth hugs every downbeat with effortless club groove",
    ],
    vocalDelivery: [
      "soulful intimate phrasing gliding warmly over lush electric piano chords",
      "velvety unhurried delivery lifting gently into rich chorus harmonies",
    ],
    mixSpace: [
      "warm analog midrange glow, silky airy hats, deep round centered bass",
      "spacious inviting stereo depth with natural club warmth",
    ],
  },
  {
    id: "house-rolling-tech",
    family: "house",
    label: "Stripped Rolling Tech-House",
    signals: /tech|club|groovy|minimal|punchy|party|dj|bounce|clean/i,
    pocket: [
      "tight rolling tech-house drums locking punchy kicks, snappy claps, and swung open hats",
      "infectious club-ready four-on-the-floor bounce laced with crisp Latin percussion ticks",
    ],
    verseMotion: [
      "taut percussive loops and rhythmic filtered stabs build crisp dancefloor momentum",
      "minimal bouncy bass teases and tight shaker grooves keep energy coiled",
    ],
    liftAction: [
      "a snappy snare build and chopped vocal cue snap crisply into the rolling peak groove",
      "one stripped bar of percussion snaps tightly back into a massive club bassline",
    ],
    leadAction: [
      "punchy rhythmic synth stabs and playful percussive hooks jab cleanly over the beat",
      "minimal earworm synth motifs bounce brightly between crisp claps",
    ],
    bassAction: [
      "fat bouncy rolling bassline locks relentlessly with the punchy club kick",
      "tight syncopated sub-bass hooks drive non-stop dancefloor movement",
    ],
    vocalDelivery: [
      "catchy rhythmic hook phrases delivered dry and confident right in the pocket",
      "playful chopped vocal lines cutting crisply above the rolling bass",
    ],
    mixSpace: [
      "razor-tight club punch, huge clean mono kick-and-bass glue, crisp wide percussion",
      "uncluttered peak-hour separation keeping the groove bouncy and loud",
    ],
  },
  {
    id: "house-prog-build",
    family: "house",
    label: "Uplifting Progressive Build",
    signals: /progressive|euphoric|anthem|festival|soaring|emotional|melodic|epic|sunset/i,
    pocket: [
      "driving progressive-house four-on-the-floor kick with crisp soaring rides and layered claps",
      "expansive uplifting club rhythm propelled by steady open hats and smooth snare builds",
    ],
    verseMotion: [
      "glowing plucked arpeggios and wide atmospheric pads open panoramic melodic space",
      "warm piano chords and shimmering synth pulses build soaring emotional anticipation",
    ],
    liftAction: [
      "an extended emotional breakdown and blooming filter sweep surge into a euphoric main chorus",
      "accelerating claps and rising supersaw layers burst wide into an uplifting peak",
    ],
    leadAction: [
      "soaring anthemic synth melodies and shimmering chord plucks command the main peak",
      "lush layered piano-and-synth leads carry an unforgettable euphoric hook",
    ],
    bassAction: [
      "rolling octave-pumping bassline drives smooth forward lift under wide chords",
      "warm centered sub foundation supports towering melodic layers cleanly",
    ],
    vocalDelivery: [
      "clear soaring lead rising effortlessly from intimate verses into anthemic chorus hooks",
      "radiant expressive delivery floating cleanly above lush progressive swells",
    ],
    mixSpace: [
      "panoramic wide stereo chords, sparkling clean highs, warm pumping low end",
      "polished festival-ready balance with crystal-clear vocal focus",
    ],
  },
  {
    id: "house-classic-909",
    family: "house",
    label: "Classic 909 Vocal House",
    signals: /classic|90s|chicago|piano|diva|vocal|disco|funk|joyful|uplifting/i,
    pocket: [
      "classic jacking 909 house drums with swinging open hi-hats, crisp handclaps, and lively rides",
      "joyful disco-inflected four-on-the-floor groove driven by bright shakers and punchy kicks",
    ],
    verseMotion: [
      "bright rhythmic house piano chords and funky muted guitar flicks spark instant joy",
      "classic organ stabs and lively 909 hats carry effortless dancefloor warmth",
    ],
    liftAction: [
      "a classic piano-and-vocal breakdown builds joyful energy before crashing back into the 909 beat",
      "rising disco-style filter sweeps launch brightly into an exuberant chorus",
    ],
    leadAction: [
      "bright staccato house piano riffs and funky chord stabs lead an infectious classic hook",
      "warm classic organ melodies bounce joyfully above the swinging drums",
    ],
    bassAction: [
      "funky syncopated synth-and-electric bassline bounces energetically beneath the piano",
      "punchy warm club bass drives authentic classic-house swing",
    ],
    vocalDelivery: [
      "powerful soulful phrasing soaring joyfully with classic gospel-tinged chorus lifts",
      "charismatic expressive lead radiating warm dancefloor energy",
    ],
    mixSpace: [
      "warm punchy classic analog sheen, lively bright 909 hats, upfront soulful vocals",
      "vibrant stereo piano width anchored by a tight centered bass groove",
    ],
  },
  {
    id: "house-organic-balearic",
    family: "house",
    label: "Organic Balearic Groove",
    signals: /organic|balearic|acoustic|sunset|beach|tropical|warm|live|chill/i,
    pocket: [
      "warm organic house groove blending soft four-on-the-floor kicks with live shakers and bongos",
      "relaxed sunset rhythm driven by gentle hand percussion and airy feathered hats",
    ],
    verseMotion: [
      "sun-warmed acoustic guitar plucks and airy atmospheric pads drift over gentle percussion",
      "delicate marimba patterns and soft electric keys evoke effortless golden-hour calm",
    ],
    liftAction: [
      "swelling organic percussion and blooming warm chords lift smoothly into a radiant peak",
      "a breezy stripped break opens gracefully into full sun-drenched groove",
    ],
    leadAction: [
      "warm acoustic-electronic melodies and mellow flute-like synths glide over lush chords",
      "delicate plucked motifs shimmer effortlessly above soft sunset pads",
    ],
    bassAction: [
      "warm round sub-bass pulses anchor the organic percussion with gentle depth",
      "smooth melodic bassline weaves naturally beneath live-feel textures",
    ],
    vocalDelivery: [
      "breezy intimate phrasing floating naturally over sun-warmed organic textures",
      "relaxed radiant tone blending seamlessly with gentle chorus harmonies",
    ],
    mixSpace: [
      "natural sunlit warmth, wide organic percussion staging, smooth rounded low end",
      "open unhurried dynamics letting every acoustic and synth nuance breathe",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* 12. Lo-Fi Hip Hop (4 lineages)                                                             */
/* ------------------------------------------------------------------------------------------ */
const LOFI_ARCHETYPES: GenreArchetype[] = [
  {
    id: "lofi-rainy-piano",
    family: "lofi",
    label: "Rainy Cassette Piano",
    signals: /rain|piano|sad|melancholic|nostalgic|study|night|sleep|calm|soft/i,
    pocket: [
      "lazy unquantized boom-bap drums with soft muffled kicks, brushed snares, and swung hats",
      "relaxed off-grid beat drifting gently on muted rim taps and subtle vinyl-hiss pulse",
    ],
    verseMotion: [
      "warm felt piano chords with subtle tape wobble carry quiet rainy-window verses",
      "soft muted upright piano voicings and gentle crackle create intimate stillness",
    ],
    liftAction: [
      "soft background pads and a delicate piano counter-melody gently warm the main loop",
      "a brief stripped piano bar glides softly back into the comforting swung groove",
    ],
    leadAction: [
      "tender tape-saturated felt piano melodies linger softly over seventh chords",
      "delicate slightly detuned piano phrasing traces nostalgic late-night hooks",
    ],
    bassAction: [
      "rounded warm bassline hums softly underneath the lazy swung kick",
      "mellow muted bass notes anchor the chord movement with cozy low-end warmth",
    ],
    vocalDelivery: [
      "soft whispered phrasing sitting close and intimate inside the warm tape haze",
      "gentle unhurried tone floating softly without breaking the quiet mood",
    ],
    mixSpace: [
      "warm rolled-off highs, cozy tape saturation, intimate narrow-to-medium room warmth",
      "soft non-fatiguing transients with gentle analog texture",
    ],
  },
  {
    id: "lofi-jazz-boombap",
    family: "lofi",
    label: "Dusty Jazz-Sample Boom-Bap",
    signals: /jazz|boom|sample|chop|dusty|groove|vintage|hip[- ]?hop|chillhop/i,
    pocket: [
      "head-nodding dusty boom-bap drums with crunchy vinyl snares and deeply swung hi-hats",
      "classic sample-chopped drum loop riding lazy off-beat kicks and crisp shaker swing",
    ],
    verseMotion: [
      "warm chopped jazz-guitar licks and mellow Rhodes chords lock a dusty nostalgic pocket",
      "crisp muted horn swells and vinyl crackle frame an authentic crate-digging groove",
    ],
    liftAction: [
      "a classic drum-cut turnaround flips smoothly into a richer layered chorus loop",
      "warm muted brass accents swell gently to lift the main head-nodding groove",
    ],
    leadAction: [
      "smoky jazz-guitar phrasing and warm Rhodes stabs weave effortlessly over dusty drums",
      "chopped vintage electric-piano chords groove with relaxed harmonic richness",
    ],
    bassAction: [
      "walking-inspired warm electric bass locks deeply with the crunchy swung kick",
      "thick rounded analog bass pulses anchor the dusty jazz harmony",
    ],
    vocalDelivery: [
      "laid-back conversational flow riding effortlessly behind the dusty snare",
      "smooth warm phrasing nestled comfortably inside the vintage sample pocket",
    ],
    mixSpace: [
      "warm dusty midrange character, crunchy punchy vintage drums, round sub-warmth",
      "cohesive cassette-style glue with subtle natural stereo width",
    ],
  },
  {
    id: "lofi-acoustic-chill",
    family: "lofi",
    label: "Warm Acoustic Guitar Chill",
    signals: /guitar|acoustic|warm|sunset|coffee|morning|cozy|organic|summer/i,
    pocket: [
      "gentle swung lo-fi beat pairing soft thumping kicks with crisp finger-snaps and light shakers",
      "relaxed organic rhythm blending muted snare brushes with unhurried hi-hat swing",
    ],
    verseMotion: [
      "warm fingerpicked acoustic guitar arpeggios carry cozy, sunlit verses",
      "clean mellow guitar chords and soft room ambience establish effortless calm",
    ],
    liftAction: [
      "delicate layered guitar harmonics and soft bells lift gently into the chorus groove",
      "a brief solo guitar bar eases naturally back into the swaying rhythm",
    ],
    leadAction: [
      "expressive fingerpicked acoustic guitar melodies sing warmly over soft lo-fi chords",
      "mellow clean guitar lines intertwine with subtle warm electric-piano fills",
    ],
    bassAction: [
      "soft rounded bass notes support the acoustic guitar with warm understated depth",
      "gentle warm low end moves smoothly beneath fingerpicked chords",
    ],
    vocalDelivery: [
      "warm close-mic singing with conversational ease and soft double-tracked hooks",
      "tender relaxed phrasing blending naturally with the acoustic strings",
    ],
    mixSpace: [
      "warm intimate close-room feel, natural woody guitar clarity, soft gentle highs",
      "cozy balanced warmth with zero harshness",
    ],
  },
  {
    id: "lofi-nocturnal-rhodes",
    family: "lofi",
    label: "Nocturnal Rhodes Study Beat",
    signals: /rhodes|electric|dreamy|space|neon|midnight|ambient|smooth|chill/i,
    pocket: [
      "hypnotic slow-swung drums with soft rimshots, muted kicks, and hazy hi-hat shuffles",
      "dreamy late-night beat gliding steadily on gentle snare clicks and distant percussion",
    ],
    verseMotion: [
      "lush tremolo Rhodes chords and hazy ambient pads float through midnight calm",
      "warm electric-piano voicings and soft chime echoes open dreamy nocturnal space",
    ],
    liftAction: [
      "a gentle filtered swell widens the stereo pads as the mellow beat returns",
      "soft bell arpeggios enter subtly to illuminate the main midnight loop",
    ],
    leadAction: [
      "velvety Rhodes electric piano sustains lush minor-ninth voicings with warm shimmer",
      "dreamy soft synth-bell melodies drift leisurely over swaying chords",
    ],
    bassAction: [
      "deep warm sine bass hums effortlessly underneath the glowing Rhodes keys",
      "smooth understated sub motion grounds the hazy late-night harmony",
    ],
    vocalDelivery: [
      "dreamy airy phrasing drifting gently through warm hazy reverb",
      "soft intimate tone sitting calmly over swaying nocturnal keys",
    ],
    mixSpace: [
      "hazy wide nocturnal stereo bloom, warm silky midrange, soft rounded sub floor",
      "velvety tape-warm finish keeping late-night textures cohesive and calm",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* 13. Jazz (4 lineages)                                                                      */
/* ------------------------------------------------------------------------------------------ */
const JAZZ_ARCHETYPES: GenreArchetype[] = [
  {
    id: "jazz-intimate-trio",
    family: "jazz",
    label: "Intimate Late-Night Trio",
    signals: /trio|piano|intimate|late[- ]?night|ballad|slow|smooth|cocktail|warm/i,
    pocket: [
      "delicate brushed snare swirls and gentle ride-cymbal swing guiding an unhurried trio pulse",
      "supple conversational brush drums breathing naturally around the phrasing",
    ],
    verseMotion: [
      "warm grand piano voicings and woody upright bass walk softly through intimate verses",
      "expressive sparse piano chords and quiet brush strokes fill a dimly lit club room",
    ],
    liftAction: [
      "the trio swells gently into richer chord voicings and expressive solo phrasing",
      "subtle ride-cymbal shimmer and dynamic piano fills lift smoothly into the chorus bridge",
    ],
    leadAction: [
      "expressive acoustic piano melodies trace lyrical jazz extensions with natural rubato feel",
      "warm nuanced piano improvisations converse effortlessly with walking bass lines",
    ],
    bassAction: [
      "woody acoustic upright bass walks steadily with warm resonant finger articulation",
      "deep natural double-bass lines anchor extended harmony with supple swing",
    ],
    vocalDelivery: [
      "smoky intimate jazz phrasing sitting slightly behind the beat with warm natural breath",
      "velvety conversational tone rising gently on sustained ballad peaks",
    ],
    mixSpace: [
      "warm natural small-club room acoustics, close woody bass clarity, unhurried dynamics",
      "organic live-trio stereo placement with minimal compression",
    ],
  },
  {
    id: "jazz-hardbop-quartet",
    family: "jazz",
    label: "Hard-Bop Swing Quartet",
    signals: /swing|bebop|bop|sax|trumpet|brass|fast|upbeat|energetic|classic/i,
    pocket: [
      "crisp driving ride-cymbal swing locking tight hi-hat chicks and interactive snare comping",
      "lively live-kit swing propelled by agile snare accents and buoyant bass-drum feathering",
    ],
    verseMotion: [
      "punchy piano comping and brisk walking upright bass launch classic quartet energy",
      "bright horn-section riffs and nimble ride swing lock immediately into the head",
    ],
    liftAction: [
      "interactive drum fills and tighter horn voicings launch spirited solo exchanges",
      "the quartet drives dynamically out of the bridge straight back into the main theme",
    ],
    leadAction: [
      "warm tenor saxophone and crisp trumpet trade nimble melodic statements and tight harmonies",
      "expressive brass leads soar brightly above syncopated piano comping",
    ],
    bassAction: [
      "propulsive walking upright bass drives relentless quarter-note swing momentum",
      "articulate acoustic bass lines lock tightly with the ride cymbal",
    ],
    vocalDelivery: [
      "crisp rhythmic jazz phrasing dancing agilely atop the swinging quartet",
      "bright expressive delivery weaving playfully between horn fills",
    ],
    mixSpace: [
      "authentic live vintage-studio room depth, crisp shimmering ride, punchy natural brass",
      "open dynamic live-band interplay with honest acoustic warmth",
    ],
  },
  {
    id: "jazz-nujazz-rhodes",
    family: "jazz",
    label: "Warm Rhodes Nu-Jazz",
    signals: /nu[- ]?jazz|modern|fusion|rhodes|groove|funk|neo|electric|chill/i,
    pocket: [
      "syncopated neo-soul-inflected live drums locking crisp ghost snares with pocketed kicks",
      "silky modern jazz groove balancing tight rimshots, lively hi-hats, and effortless swing",
    ],
    verseMotion: [
      "warm tremolo Rhodes chords and clean electric guitar flourishes establish modern groove",
      "lush electric-piano harmony and nimble pocket drums open sleek contemporary space",
    ],
    liftAction: [
      "expressive drum fills and soaring horn swells elevate the groove into a lush instrumental peak",
      "warm layered keys and dynamic bass runs lift smoothly into the chorus turnaround",
    ],
    leadAction: [
      "silky Rhodes electric piano solos and warm muted trumpet lines glide over modern chords",
      "expressive fusion synth-and-horn melodies weave smoothly across tight pocket changes",
    ],
    bassAction: [
      "fat fingerstyle electric bass locks melodically with the kick and ghost snares",
      "deep warm groove basslines anchor extended modern harmony with supple bounce",
    ],
    vocalDelivery: [
      "silky effortless phrasing gliding behind the pocket with warm neo-jazz poise",
      "expressive intimate tone opening smoothly on layered chorus harmonies",
    ],
    mixSpace: [
      "warm polished modern studio clarity, tight dry pocket drums, lush stereo Rhodes spread",
      "clean low-mid warmth separating electric bass from glowing keys",
    ],
  },
  {
    id: "jazz-smoky-modal",
    family: "jazz",
    label: "Smoky Modal Brass Ensemble",
    signals: /noir|dark|smoky|modal|cinematic|moody|melancholic|slow|mystery/i,
    pocket: [
      "sparse nocturnal jazz drums riding shimmering ride cymbals and soft dark mallet rolls",
      "unhurried brooding swing balancing whispered brushes with deep resonant tom accents",
    ],
    verseMotion: [
      "muted flugelhorn sighs and dark modal piano chords paint smoky midnight suspense",
      "slow woody upright bass pedals and eerie sparse keys hold noir atmosphere",
    ],
    liftAction: [
      "swelling low brass harmonies and intensifying cymbal wash lift into a brooding peak",
      "expressive dark horn motifs deepen gradually before settling back into quiet smoke",
    ],
    leadAction: [
      "smoky muted trumpet and warm low saxophone trace haunting modal melodies",
      "brooding sparse piano voicings leave wide atmospheric air around the brass",
    ],
    bassAction: [
      "deep resonant upright bass anchors dark modal pedals with patient authority",
      "slow deliberate double-bass lines underpin every smoky chord shift",
    ],
    vocalDelivery: [
      "dark velvety phrasing lingering unhurriedly over smoky midnight horns",
      "poised noir delivery sitting close and intimate in the shadowy room",
    ],
    mixSpace: [
      "cinematic dark club reverb, rich velvety brass presence, deep warm upright resonance",
      "wide atmospheric room air with expressive natural dynamic range",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* 14. Folk / Indie Folk / Acoustic (4 lineages)                                              */
/* ------------------------------------------------------------------------------------------ */
const FOLK_ARCHETYPES: GenreArchetype[] = [
  {
    id: "folk-intimate-room",
    family: "folk",
    label: "Intimate Fingerpicked Room",
    signals: /intimate|quiet|acoustic|fingerpick|vulnerable|stripped|tender|sad|minimal|bedroom/i,
    pocket: [
      "natural unhurried acoustic pulse guided by fingerpicked cadence and subtle body taps",
      "barely-there brushed percussion supporting intimate rubato folk phrasing",
    ],
    verseMotion: [
      "close-mic fingerpicked acoustic guitar carries raw, hushed storytelling verses",
      "warm nylon-and-steel guitar arpeggios breathe quietly inside an intimate wood room",
    ],
    liftAction: [
      "soft doubled harmonies and gentle cello sustain bloom subtly on the chorus lift",
      "delicate mandolin flickers and fuller strumming gently open the emotional heart",
    ],
    leadAction: [
      "intricate fingerpicked acoustic guitar melodies weave tenderly around the vocal line",
      "warm close-miked guitar phrasing captures natural fret and wood resonance",
    ],
    bassAction: [
      "warm upright bass notes enter gently on the chorus to ground the acoustic warmth",
      "soft bowed cello low notes sustain understated emotional weight",
    ],
    vocalDelivery: [
      "close fragile storytelling vocal with audible breath and tender unforced honesty",
      "intimate whispered verses opening gently into warm doubled chorus harmonies",
    ],
    mixSpace: [
      "intimate dry wood-room closeness, honest natural dynamics, crisp warm string detail",
      "minimal polish preserving raw acoustic proximity and breath",
    ],
  },
  {
    id: "folk-stomp-anthem",
    family: "folk",
    label: "Stomp-Clap Anthem Lift",
    signals: /anthem|uplifting|euphoric|stomp|clap|energetic|festival|indie|big|joyful/i,
    pocket: [
      "driving stomping floor-tom beat locking handclaps, tambourine shakes, and lively kicks",
      "rousing folk-anthem percussion propelling steady strumming into celebratory motion",
    ],
    verseMotion: [
      "brisk strummed acoustic guitar and bright banjo patterns build immediate forward lift",
      "warm ringing chords and steady tambourine drive spirited storytelling verses",
    ],
    liftAction: [
      "rolling floor toms and swelling gang harmonies burst open into a soaring sing-along chorus",
      "a brief stripped vocal-and-guitar line erupts into full-band stomping chorus lift",
    ],
    leadAction: [
      "bright driving acoustic guitars and sparkling banjo riffs propel an anthemic hook",
      "ringing mandolin accents and lively acoustic strums lock with soaring vocal chants",
    ],
    bassAction: [
      "punchy upright-and-electric bass drives steady root weight beneath the stomping toms",
      "warm full bass lines lift every celebratory chorus downbeat",
    ],
    vocalDelivery: [
      "earnest passionate lead opening from warm verses into rousing stacked chorus harmonies",
      "clear heartfelt projection radiating communal sing-along energy",
    ],
    mixSpace: [
      "big lively room air, wide doubled acoustic guitars, warm chesty floor-tom punch",
      "energetic organic clarity keeping vocals and harmonies triumphant up front",
    ],
  },
  {
    id: "folk-chamber-strings",
    family: "folk",
    label: "Chamber Strings Folk",
    signals: /chamber|strings|cinematic|melancholic|lush|orchestral|cello|violin|autumn|wistful/i,
    pocket: [
      "gentle swaying brushed drums and soft mallet swells moving with graceful chamber poise",
      "unhurried organic percussion underlining delicate acoustic and string interplay",
    ],
    verseMotion: [
      "delicate fingerpicked acoustic guitar and quiet felt piano open wistful verses",
      "warm plucked strings and sparse acoustic chords paint an autumn chamber scene",
    ],
    liftAction: [
      "sweeping cello and violin counter-lines swell gracefully into an aching lush chorus",
      "layered chamber strings blossom smoothly around the voice before receding into stillness",
    ],
    leadAction: [
      "expressive acoustic guitar and lyrical solo cello weave bittersweet chamber melodies",
      "warm violin harmonies glide gracefully over delicate arpeggiated guitar",
    ],
    bassAction: [
      "deep resonant bowed cello and soft upright bass sustain rich warm foundation",
      "gentle acoustic low end moves gracefully through shifting minor-to-major voicings",
    ],
    vocalDelivery: [
      "poised wistful tone floating transparently above acoustic guitar and warm strings",
      "delicate expressive verses blooming gracefully into lush emotional chorus phrasing",
    ],
    mixSpace: [
      "warm natural hall bloom, silky string separation, intimate upfront acoustic focus",
      "refined organic dynamics letting subtle bows and plucks shine",
    ],
  },
  {
    id: "folk-tape-americana",
    family: "folk",
    label: "Warm Tape Americana",
    signals: /americana|vintage|warm|roots|country|road|nostalgic|band|70s|tape/i,
    pocket: [
      "easygoing live-kit Americana groove with dry snare brushes, warm kicks, and gentle ride",
      "unhurried roots-band shuffle keeping a relaxed, honest backbeat throughout",
    ],
    verseMotion: [
      "warm strummed acoustic guitar and subtle pedal-steel sighs carry weathered verses",
      "vintage-toned acoustic chords and soft Hammond organ pads set wide-open road warmth",
    ],
    liftAction: [
      "soaring pedal-steel bends and warm backing harmonies lift smoothly into the chorus",
      "steady snare fills guide the full roots ensemble into a glowing nostalgic refrain",
    ],
    leadAction: [
      "warm strummed guitars, weeping pedal steel, and rootsy harmonica trade heartfelt lines",
      "vintage-colored acoustic and clean electric leads converse naturally across bars",
    ],
    bassAction: [
      "warm vintage electric bass walks steadily with cozy analog roundness",
      "solid understated bass grooves anchor the open-road roots rhythm",
    ],
    vocalDelivery: [
      "weathered honest storytelling vocal sitting warm and natural over the live room",
      "relaxed earnest delivery bolstered by warm close-harmony chorus backing",
    ],
    mixSpace: [
      "warm vintage tape coloration, honest live-room width, natural woody midrange",
      "balanced analog warmth with clear upfront voice and gleaming steel trails",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* 15. Rock / Alt-Rock / Punk / Grunge / Hard Rock (5 lineages)                               */
/* ------------------------------------------------------------------------------------------ */
const ROCK_ARCHETYPES: GenreArchetype[] = [
  {
    id: "rock-quiet-loud",
    family: "rock",
    label: "Quiet-Loud Alt-Rock Dynamics",
    signals: /alt|alternative|grunge|90s|dynamic|emotional|angst|indie|raw|quiet/i,
    pocket: [
      "punchy live-room rock drums shifting from tight closed-hat verses to crashing open-cymbal choruses",
      "driving mid-tempo rock kit locking crisp snares and muscular tom fills",
    ],
    verseMotion: [
      "palm-muted clean electric guitars and brooding bass carry restrained, tense verses",
      "sparse chorus-tinged guitar arpeggios and taut drums coil quiet verse tension",
    ],
    liftAction: [
      "a snapping snare-and-tom build explodes wide into wall-of-sound distorted chorus guitars",
      "feedback-laced guitar swells slam straight from hushed verses into a cathartic hook",
    ],
    leadAction: [
      "wide open-octave overdriven guitars roar through the chorus with raw melodic grit",
      "gritty twin electric guitars answer restrained verse motifs with soaring hook riffs",
    ],
    bassAction: [
      "growling picked electric bass locks tight with the kick and drives gritty low-mid heft",
      "muscular warm bass guitar anchors the quiet-to-loud surge cleanly",
    ],
    vocalDelivery: [
      "dry close-mic conversational verses breaking into urgent, raw-edged chorus sustain",
      "intimate slightly gritty phrasing opening powerfully over crashing guitars",
    ],
    mixSpace: [
      "honest big-room drum punch, narrow verses blooming into wide chorus guitars, natural dynamics",
      "vocal-forward clarity balanced against raw overdriven guitar bite",
    ],
  },
  {
    id: "rock-shoegaze-wash",
    family: "rock",
    label: "Shoegaze & Dream-Pop Wash",
    signals: /shoegaze|dream|hazy|reverb|ethereal|atmospheric|nostalgic|melancholic|lush/i,
    pocket: [
      "driving hypnotic live drums cutting crisply beneath billowing reverb-drenched cymbals",
      "steady motorik-inflected rock beat propelling hazy waves of layered guitars",
    ],
    verseMotion: [
      "shimmering chorus-washed guitars and airy synth pads float in glowing nostalgic haze",
      "delicate reverberant guitar arpeggios and steady bass pulse frame dreamy verses",
    ],
    liftAction: [
      "swelling fuzz-guitar walls and crashing wash cymbals bloom into a transcendent chorus",
      "rising feedback shimmer expands effortlessly into a towering dream-rock refrain",
    ],
    leadAction: [
      "lush glide-guitar chords and shimmering reverb-soaked lead lines swirl across the mix",
      "warm fuzz-drenched guitars paint hypnotic melodic swells over driving drums",
    ],
    bassAction: [
      "melodic warm bass guitar cuts cleanly underneath billowing guitar wash",
      "steady driving bass anchors the hazy stereo wall with clear root motion",
    ],
    vocalDelivery: [
      "breathy ethereal vocal tucked dreamily inside the glowing reverb haze",
      "soft haunting phrasing floating weightlessly over massive shimmering guitars",
    ],
    mixSpace: [
      "vast enveloping stereo guitar wash, punchy centered kick-snare core, dreamy reverb depth",
      "lush swirling warmth keeping melodic hooks luminous through the haze",
    ],
  },
  {
    id: "rock-postpunk-drive",
    family: "rock",
    label: "Dry Post-Punk Driving Pocket",
    signals: /post[- ]?punk|punk|driving|fast|angular|dark|cold|urgent|energetic|garage/i,
    pocket: [
      "taut urgent rock drums hammering dry snapping snares and relentless driving hi-hats",
      "propulsive straight-ahead beat firing crisp kicks and nervous syncopated accents",
    ],
    verseMotion: [
      "angular chorus-laced guitar riffs and prominent melodic bass drive tense verses",
      "dry choppy electric guitars lock tightly against urgent drum momentum",
    ],
    liftAction: [
      "rapid snare bursts and jagged guitar chords surge directly into a razor-sharp chorus",
      "tight rhythmic stops launch urgently into an anthemic driving hook",
    ],
    leadAction: [
      "jangly cutting electric guitars trade angular post-punk riffs over relentless rhythm",
      "bright spiky guitar leads slice crisply through dry dark energy",
    ],
    bassAction: [
      "prominent picked melodic bass guitar leads the low-mid groove with driving bite",
      "tight punchy basslines propel every bar with wiry post-punk urgency",
    ],
    vocalDelivery: [
      "urgent dry speech-sung delivery cutting sharply through taut guitars",
      "raw deadpan-to-passionate phrasing riding right on top of the driving snare",
    ],
    mixSpace: [
      "tight bone-dry drum punch, forward biting bass guitar, wide spiky stereo guitars",
      "raw lean clarity with urgent live-band edge",
    ],
  },
  {
    id: "rock-raw-overdrive",
    family: "rock",
    label: "Raw Hard-Rock Overdrive",
    signals: /hard|classic|heavy|riff|anthem|stadium|power|blues|gritty|guitar/i,
    pocket: [
      "thunderous live rock kit slamming massive backbeat snares, punchy kicks, and crashing rides",
      "muscular swaggering rock drums propelled by weighty tom fills and open hi-hat crunch",
    ],
    verseMotion: [
      "crunchy tube-driven guitar riffs and gritty bass set bold hard-rock swagger",
      "tight palm-muted overdrive and heavy drums lock a commanding rhythmic stomp",
    ],
    liftAction: [
      "pounding tom fills and soaring lead-guitar bends roar into an explosive arena chorus",
      "a gritty riff turnaround launches wide into huge stacked power-chord hooks",
    ],
    leadAction: [
      "blistering tube-amp guitar riffs and expressive melodic lead fills command the track",
      "thick dual overdriven guitars lock into classic hook-driven riff interplay",
    ],
    bassAction: [
      "heavy gritty electric bass mirrors the main riff with thunderous low-end grit",
      "solid muscular bass anchors the roaring guitars and crashing drums",
    ],
    vocalDelivery: [
      "commanding gritty rock vocal projecting effortlessly over roaring tube guitars",
      "raw impassioned delivery rising into huge anthemic chorus belts",
    ],
    mixSpace: [
      "huge punchy live-room drums, wide crunchy guitar wall, bold upfront vocal cut",
      "warm analog tube saturation with controlled thunderous low end",
    ],
  },
  {
    id: "rock-cinematic-dark",
    family: "rock",
    label: "Cinematic Dark Alt-Rock",
    signals: /cinematic|dark|epic|dramatic|brooding|piano|strings|moody|intense/i,
    pocket: [
      "dramatic heavy-tom rock drums shifting from sparse restrained pulse to towering chorus crashes",
      "expansive mid-tempo live drums pairing booming floor toms with crisp cracking snares",
    ],
    verseMotion: [
      "sparse piano chords and muted electric guitars carry brooding, intimate verses",
      "low analog synth pulses and dark arpeggiated guitars build cinematic suspense",
    ],
    liftAction: [
      "a tom-driven build and swelling dark strings erupt into wide anthemic chorus guitars",
      "stripping to piano and voice before slamming into a massive final chorus lift",
    ],
    leadAction: [
      "wide soaring distorted guitars and dark dramatic piano lock into an emotional chorus peak",
      "expressive cinematic guitar leads glide above swelling atmospheric synth pads",
    ],
    bassAction: [
      "deep warm bass guitar and subtle low synth pulse anchor the widescreen rock dynamic",
      "controlled weighty low end supports huge chorus expansion cleanly",
    ],
    vocalDelivery: [
      "intimate controlled verses opening into sustained, soaring dramatic chorus power",
      "warm commanding lead keeping steady emotional focus through massive dynamic shifts",
    ],
    mixSpace: [
      "widescreen chorus stereo expansion, vocal-forward clarity, controlled deep low end",
      "cinematic natural dynamics contrasting intimate rooms with towering peaks",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* 16. Metal / Thrash / Doom / Metalcore (4 lineages)                                         */
/* ------------------------------------------------------------------------------------------ */
const METAL_ARCHETYPES: GenreArchetype[] = [
  {
    id: "metal-modern-core",
    family: "metal",
    label: "Modern Metalcore Breakdown",
    signals: /metalcore|modern|djent|breakdown|clean|melodic|heavy|syncopated|intense/i,
    pocket: [
      "razor-tight modern metal drums locking rapid double-kick bursts with explosive china accents",
      "surgical syncopated percussion shifting cleanly from driving verses into crushing half-time breakdowns",
    ],
    verseMotion: [
      "syncopated low-tuned palm-muted chugs and subtle dark synth pads coil relentless tension",
      "aggressive staccato guitar riffs and tight double-kick patterns charge through the verses",
    ],
    liftAction: [
      "a soaring melodic pre-chorus opens wide before slamming into a crushing half-time breakdown",
      "stark dissonant guitar harmonics slam abruptly into monumental low-tuned impact",
    ],
    leadAction: [
      "razor-sharp high-gain twin guitars alternate intricate syncopated riffs with soaring chorus leads",
      "cutting low-tuned power chords lock tightly with subtle cinematic synth textures",
    ],
    bassAction: [
      "clanky distorted five-string bass doubles the low-tuned chugs with fierce low-mid bite",
      "tight surgical sub-bass foundation locks seamlessly with rapid double-kick hits",
    ],
    vocalDelivery: [
      "ferocious high-impact verses contrasting cleanly with soaring, passionate melodic choruses",
      "raw aggressive projection switching effortlessly into commanding clean chorus hooks",
    ],
    mixSpace: [
      "surgical modern clarity, crushing wide quad-tracked guitars, punchy triggered-precision kicks",
      "tight controlled low end keeping complex syncopation razor-clear",
    ],
  },
  {
    id: "metal-thrash-gallop",
    family: "metal",
    label: "Relentless Thrash Gallop",
    signals: /thrash|fast|speed|aggressive|old[- ]?school|80s|raw|shred|fury/i,
    pocket: [
      "blistering fast thrash drums firing relentless double-kick gallops and razor-sharp snare snaps",
      "furious live-kit speed propelled by crisp thrash beats and explosive cymbal crashes",
    ],
    verseMotion: [
      "rapid palm-muted tremolo riffs and galloping bass charge relentlessly forward",
      "razor-edged chromatic guitar patterns lock tightly with high-velocity drums",
    ],
    liftAction: [
      "blistering drum fills and harmonized twin-guitar runs tear directly into a furious chorus",
      "sharp rhythmic stabs launch seamlessly into a high-speed shred turnaround",
    ],
    leadAction: [
      "blistering harmonized twin-guitar leads and rapid palm-muted gallops dominate every bar",
      "razor-sharp high-gain rhythm riffs lock with virtuosic melodic guitar solos",
    ],
    bassAction: [
      "fast picked metallic bass cuts audibly underneath rapid-fire guitar gallops",
      "punchy driving low end anchors blistering tempo shifts cleanly",
    ],
    vocalDelivery: [
      "fierce barking rhythmic cadence slicing aggressively across blistering speed",
      "raw commanding shout-sung hooks cutting cleanly above twin guitars",
    ],
    mixSpace: [
      "raw biting guitar mids, crisp snappy live snare, tight fast double-kick definition",
      "energetic unvarnished punch keeping high-speed riffs razor-sharp",
    ],
  },
  {
    id: "metal-doom-weight",
    family: "metal",
    label: "Crushing Doom & Sludge Weight",
    signals: /doom|sludge|slow|dark|heavy|brooding|stoner|fuzz|monolithic|ominous/i,
    pocket: [
      "glacial heavy-footed drums slamming massive booming kicks and cavernous ringing snares",
      "monolithic slow-tempo rock-metal groove riding heavy crashing ride cymbals",
    ],
    verseMotion: [
      "downtuned fuzz-saturated guitar chords ring out slowly across shadowy cavernous space",
      "ominous hypnotic monolithic riffs crawl deliberately with oppressive weight",
    ],
    liftAction: [
      "towering feedback swells and slow heavy tom rolls descend into a crushing refrain",
      "glacial twin-guitar harmonies deepen the brooding doom-laden climax",
    ],
    leadAction: [
      "monolithic fuzz-drenched power chords and mournful slow guitar leads reverberate darkly",
      "thick downtuned riffs sustain massive harmonic weight over patient bars",
    ],
    bassAction: [
      "earthquake fuzz-driven bass guitar fuses with downtuned guitars for cavernous weight",
      "deep rumbling low end sustains ominous monolithic pressure",
    ],
    vocalDelivery: [
      "haunting resonant baritone-to-soaring wails echoing darkly over massive fuzz walls",
      "weathered brooding phrasing riding patiently above slow crushing riffs",
    ],
    mixSpace: [
      "cavernous warm analog fuzz, colossal deep low-end sustain, big natural drum room",
      "heavy organic weight keeping mournful leads audible through thick distortion",
    ],
  },
  {
    id: "metal-symphonic-epic",
    family: "metal",
    label: "Melodic Symphonic Power",
    signals: /symphonic|power|epic|melodic|orchestral|choir|cinematic|soaring|heroic/i,
    pocket: [
      "driving double-kick metal drums paired with thunderous orchestral timpani accents",
      "soaring galloping percussion balancing crisp cymbals with dramatic cinematic fills",
    ],
    verseMotion: [
      "sweeping dramatic strings and crisp galloping guitars launch grand cinematic verses",
      "ornate harpsichord-and-piano arpeggios weave into tight melodic metal riffs",
    ],
    liftAction: [
      "soaring string crescendos and choir-like harmonies burst into a triumphant power-metal chorus",
      "dramatic orchestral hits launch wide into an unforgettable soaring refrain",
    ],
    leadAction: [
      "soaring harmonized twin-guitar melodies and sweeping symphonic strings carry heroic hooks",
      "bright neoclassical lead runs gleam above heavy galloping rhythm guitars",
    ],
    bassAction: [
      "driving agile bass guitar and deep orchestral low strings anchor the grand harmonic sweep",
      "tight punchy low end keeps fast double-kick and symphonic weight clean",
    ],
    vocalDelivery: [
      "soaring commanding operatic-tinged lead projecting heroically above guitars and strings",
      "clear passionate chorus belts bolstered by sweeping dramatic backing harmonies",
    ],
    mixSpace: [
      "widescreen symphonic grandeur, crisp soaring lead separation, tight punchy metal core",
      "polished dramatic clarity balancing heavy guitars with lush orchestral sheen",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* 17. Country (4 lineages)                                                                   */
/* ------------------------------------------------------------------------------------------ */
const COUNTRY_ARCHETYPES: GenreArchetype[] = [
  {
    id: "country-modern-anthem",
    family: "country",
    label: "Modern Crossover Anthem",
    signals: /modern|pop|anthem|uplifting|upbeat|radio|bright|summer|driving|rock/i,
    pocket: [
      "punchy modern Nashville drums locking a crisp backbeat snare with driving upbeat kicks",
      "crisp radio-ready country groove propelled by tight tambourine and lively tom fills",
    ],
    verseMotion: [
      "bright acoustic guitar strums and crisp clean electric licks launch upbeat verses",
      "twangy muted telecaster patterns and steady drums build effortless chorus anticipation",
    ],
    liftAction: [
      "a snapping snare fill and soaring steel-guitar lift burst open into a big sing-along chorus",
      "soaring organ swells and wide overdriven guitars elevate the anthemic hook",
    ],
    leadAction: [
      "gleaming telecaster riffs, lively banjo accents, and crisp acoustic strums drive the hook",
      "soaring electric-and-steel guitar lines punctuate a big modern country chorus",
    ],
    bassAction: [
      "punchy warm electric bass locks tight with the kick to give modern low-end lift",
      "solid driving root bass anchors bright wide guitars cleanly",
    ],
    vocalDelivery: [
      "charismatic earnest Nashville lead opening cleanly from storytelling verses into big chorus hooks",
      "warm confident phrasing bolstered by crisp stacked chorus harmonies",
    ],
    mixSpace: [
      "bright polished Nashville clarity, upfront centered vocal, wide gleaming acoustic-electric guitars",
      "punchy modern drum-and-bass glue with crisp sparkling top end",
    ],
  },
  {
    id: "country-outlaw-grit",
    family: "country",
    label: "Outlaw Honky-Tonk Grit",
    signals: /outlaw|gritty|raw|classic|honky|bar|vintage|dark|rebel|southern|rock/i,
    pocket: [
      "swaggering live honky-tonk shuffle with dry snapping snares and train-beat hi-hat drive",
      "raw no-frills country-rock kit locking sturdy backbeats with earthy groove",
    ],
    verseMotion: [
      "twangy vintage telecaster licks and weathered acoustic strumming hold gritty verses",
      "honky-tonk upright piano fills and walking bass build smoky roadhouse swagger",
    ],
    liftAction: [
      "crying fiddle flourishes and gritty guitar bends roll straight into a rowdy refrain",
      "steady train-beat snare fills push the live band into a roaring outlaw chorus",
    ],
    leadAction: [
      "biting vintage telecaster twang, weeping pedal steel, and fiery fiddle trade raw solos",
      "earthy overdriven country guitars lock with lively honky-tonk piano runs",
    ],
    bassAction: [
      "thumping vintage bass walks a classic two-step root-five pocket with earthy warmth",
      "sturdy warm low end anchors the live roadhouse shuffle",
    ],
    vocalDelivery: [
      "gritty weathered baritone-or-alto storytelling with lived-in twang and raw authority",
      "unpolished honest phrasing cutting straight through the live room",
    ],
    mixSpace: [
      "honest warm vintage-room sound, dry snapping snare, biting midrange telecaster twang",
      "earthy live-band immediacy with minimal modern gloss",
    ],
  },
  {
    id: "country-porch-story",
    family: "country",
    label: "Acoustic Porch Storyteller",
    signals: /acoustic|stripped|intimate|folk|quiet|porch|vulnerable|heartbreak|bluegrass/i,
    pocket: [
      "gentle acoustic strumming pulse supported by brushed snare whispers and subtle upright thump",
      "unhurried porch-side rhythm led by crisp flatpicked guitar and light wooden percussion",
    ],
    verseMotion: [
      "warm flatpicked acoustic guitar and delicate mandolin chops carry intimate storytelling verses",
      "bare acoustic chords and quiet fiddle sighs leave wide room for storytelling",
    ],
    liftAction: [
      "warm double-stopped fiddle lines and fuller strummed chords bloom naturally on the chorus",
      "soft upright bass and fuller guitar strums gently lift the emotional refrain",
    ],
    leadAction: [
      "expressive flatpicked acoustic guitar, crisp mandolin, and tender fiddle weave heartfelt lines",
      "warm woody acoustic leads converse delicately around the main voice",
    ],
    bassAction: [
      "warm woody upright bass grounds the chorus with honest roots depth",
      "soft understated acoustic low end supports the storytelling arc",
    ],
    vocalDelivery: [
      "tender unguarded storytelling delivery up close with honest conversational phrasing",
      "heartfelt intimate verses swelling gently into warm family-style chorus harmonies",
    ],
    mixSpace: [
      "close woody acoustic realism, pure natural room air, crystal-clear upfront voice",
      "honest dynamic warmth with zero synthetic sheen",
    ],
  },
  {
    id: "country-steel-ballad",
    family: "country",
    label: "Warm Pedal-Steel Ballad",
    signals: /ballad|slow|emotional|sad|heartbroken|romantic|steel|waltz|tender|nostalgic/i,
    pocket: [
      "slow swaying ballad drums with soft brushed snares, gentle kick, and warm cymbal swells",
      "patient 6/8-or-slow-four rhythm rocking tenderly under weeping strings",
    ],
    verseMotion: [
      "warm acoustic guitar arpeggios and weeping pedal-steel swells open tender heartfelt verses",
      "soft piano chords and gentle clean electric notes hold aching ballad space",
    ],
    liftAction: [
      "soaring pedal-steel bends and lush warm string swells lift into an aching chorus peak",
      "subtle warm organ pads and deeper drum strokes carry the emotional climax",
    ],
    leadAction: [
      "weeping pedal steel guitar and warm lyrical piano answer every vocal phrase with grace",
      "tender clean electric guitar lines glow gently above warm acoustic strums",
    ],
    bassAction: [
      "deep warm electric bass moves smoothly beneath the swaying chords",
      "rounded understated low end gives the ballad rich comforting depth",
    ],
    vocalDelivery: [
      "deeply expressive tender verses opening into aching, full-hearted chorus sustain",
      "warm intimate country phrasing carrying genuine emotional weight",
    ],
    mixSpace: [
      "warm glowing stereo steel-guitar trails, intimate upfront voice, rich gentle low end",
      "spacious heartfelt ballad balance with natural dynamic bloom",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* 18. Synthwave (4 lineages)                                                                 */
/* ------------------------------------------------------------------------------------------ */
const SYNTHWAVE_ARCHETYPES: GenreArchetype[] = [
  {
    id: "sw-neon-outrun",
    family: "synthwave",
    label: "Neon Outrun Night-Drive",
    signals: /outrun|neon|fast|drive|highway|80s|retro|energetic|arcade|night/i,
    pocket: [
      "driving 80s drum-machine groove slamming gated-reverb snares, punchy kicks, and crisp sixteenth hats",
      "propulsive retro-electronic beat propelled by dramatic Simmons tom fills and steady pulse",
    ],
    verseMotion: [
      "pulsing analog bass arpeggios and glossy neon synth pads launch midnight-highway motion",
      "crisp retro synth plucks and gated claps build sleek outrun urgency",
    ],
    liftAction: [
      "cascading gated tom fills and rising bright synth sweeps burst into a soaring 80s chorus",
      "shimmering arpeggio climbs open wide into a triumphant neon lead hook",
    ],
    leadAction: [
      "soaring bright analog brass-synth leads and gleaming arpeggios cut across glowing neon pads",
      "iconic retro poly-synth hooks gleam brightly above relentless driving bass",
    ],
    bassAction: [
      "relentless octave-pumping analog synth bass locks tight with the punchy retro kick",
      "thick warm Juno-style rolling bassline drives effortless highway speed",
    ],
    vocalDelivery: [
      "passionate retro-pop vocal riding cleanly above pulsing synths with glossy 80s chorus sheen",
      "clear soaring hooks lifting dramatically over gated snares",
    ],
    mixSpace: [
      "wide neon stereo synth spread, iconic gated-reverb snare crack, warm punchy analog bass",
      "crisp nostalgic 80s polish with clean high-energy separation",
    ],
  },
  {
    id: "sw-dreamwave-lush",
    family: "synthwave",
    label: "Dreamwave Lush Nostalgia",
    signals: /dream|nostalgic|chill|warm|sunset|emotional|romantic|slow|lush|ambient/i,
    pocket: [
      "relaxed hazy 80s drum-machine sway pairing soft reverbed snares with warm rounded kicks",
      "unhurried retro pulse cushioned by gentle shakers and lush gated snare tails",
    ],
    verseMotion: [
      "glowing chorus-drenched analog pads and glassy FM bells drift through nostalgic sunset verses",
      "warm tape-softened synth keys and dreamy arpeggios evoke bittersweet memory",
    ],
    liftAction: [
      "blooming stereo synth swells and shimmering bell climbs open softly into a glowing chorus",
      "warm layered pads expand gracefully around the wistful lead melody",
    ],
    leadAction: [
      "wistful glowing analog poly-synth leads and glassy FM chimes shimmer lazily across chords",
      "warm sax-like synth flourishes and soft arps weave dreamy retro nostalgia",
    ],
    bassAction: [
      "warm velvety analog synth bass rolls softly beneath wide shimmering pads",
      "rounded gentle bass pulses anchor the nostalgic dreamwave sway",
    ],
    vocalDelivery: [
      "airy nostalgic phrasing drifting softly inside warm chorus-drenched reverb",
      "tender bittersweet delivery glowing gently above lush retro keys",
    ],
    mixSpace: [
      "lush wide sunset stereo bloom, warm analog tape softness, gentle rounded low end",
      "dreamy nostalgic glow with effortless clarity",
    ],
  },
  {
    id: "sw-darksynth-industrial",
    family: "synthwave",
    label: "Dark Industrial Darksynth",
    signals: /dark|cyber|industrial|heavy|aggressive|horror|metal|dystopian|intense|menacing/i,
    pocket: [
      "pounding heavy darksynth drums hammering distorted kicks, cracking gated snares, and metallic hits",
      "relentless cybernetic drive locking aggressive percussive stomps with crisp industrial hats",
    ],
    verseMotion: [
      "menacing sawtooth bass pulses and cold dystopian pads wind intense cyber-noir suspense",
      "ominous minor synth arps and stark metallic ticks march toward impact",
    ],
    liftAction: [
      "roaring distorted synth swells and pounding tom rolls crash into a ferocious darksynth chorus",
      "a stark menacing filter sweep erupts into relentless distorted analog power",
    ],
    leadAction: [
      "screaming distorted analog synth leads and aggressive brassy stabs tear across dark chords",
      "ferocious minor-key synth riffs lock tightly with cybernetic arpeggio surges",
    ],
    bassAction: [
      "crushing overdriven sawtooth basslines grind relentlessly under hammering kicks",
      "heavy saturated dark synth bass drives menacing cyber-industrial force",
    ],
    vocalDelivery: [
      "intense dark commanding tone slicing fiercely through distorted synth walls",
      "gritty urgent phrasing anchored sharply against hammering gated snares",
    ],
    mixSpace: [
      "aggressive punchy low-mid grit, huge gated drum impact, razor-sharp wide dark synths",
      "controlled cinematic power keeping menacing leads fierce and distinct",
    ],
  },
  {
    id: "sw-tape-pop",
    family: "synthwave",
    label: "Warm 80s Synth-Pop",
    signals: /pop|catchy|bright|dance|funk|upbeat|vocal|groovy|clean/i,
    pocket: [
      "crisp danceable 80s synth-pop drums locking tight claps, bouncy kicks, and bright hi-hats",
      "infectious upbeat retro groove propelled by snappy rimshots and lively synth fills",
    ],
    verseMotion: [
      "bouncy staccato synth chords and funky muted bass riffs spark immediate pop momentum",
      "crisp shimmering keys and clean rhythmic claps frame bright catchy verses",
    ],
    liftAction: [
      "snappy retro tom fills and rising bright harmonies launch straight into an infectious chorus",
      "a crisp pre-chorus lift bursts open into gleaming 80s dance-pop hooks",
    ],
    leadAction: [
      "catchy bright FM synth hooks and gleaming poly-synth chords lead every upbeat chorus",
      "playful retro synth stabs dance tightly beside crisp melodic arpeggios",
    ],
    bassAction: [
      "funky slapped-synth basslines bounce energetically beneath every bright hook",
      "punchy tight analog bass drives irresistible 80s dance-pop swing",
    ],
    vocalDelivery: [
      "bright charismatic pop lead riding crisply above bouncy synths with gleaming chorus harmonies",
      "expressive energetic phrasing delivering instant retro-pop catchiness",
    ],
    mixSpace: [
      "crisp sparkling 80s pop sheen, upfront centered vocal, tight punchy dance low end",
      "vibrant wide synth separation with joyful clean dynamics",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* 19. Pop & R&B (5 lineages)                                                                 */
/* ------------------------------------------------------------------------------------------ */
const POP_ARCHETYPES: GenreArchetype[] = [
  {
    id: "pop-modern-synth",
    family: "pop",
    label: "Crisp Modern Synth-Pop",
    signals: /synth|modern|bright|upbeat|catchy|radio|anthem|euphoric|dance|glitter/i,
    pocket: [
      "crisp punchy modern pop drums locking tight kicks, snapping claps, and sparkling hi-hats",
      "energetic four-on-the-floor-leaning pop groove propelled by clean percussive fills",
    ],
    verseMotion: [
      "clean rhythmic synth plucks and airy pad beds keep verses tight, bright, and vocal-first",
      "crisp muted keys and subtle finger-snaps build effortless pre-chorus anticipation",
    ],
    liftAction: [
      "a brief vocal-led pre-chorus swell and crisp snare pickup burst into a gleaming wide chorus",
      "rising shimmering synths open cleanly into an instant radio-ready hook",
    ],
    leadAction: [
      "gleaming layered synth hooks and bright chord stabs reinforce a soaring pop melody",
      "crisp shimmering arpeggios and warm poly-synths lift every chorus bar",
    ],
    bassAction: [
      "punchy clean synth bass locks tight with the kick for effortless modern pop drive",
      "bouncy melodic basslines anchor bright wide choruses cleanly",
    ],
    vocalDelivery: [
      "crystal-clear upfront pop lead moving from conversational verses into stacked soaring chorus hooks",
      "bright expressive articulation sitting dead-center with silky layered harmonies",
    ],
    mixSpace: [
      "vocal-forward radio clarity, wide gleaming chorus stereo spread, tight controlled sub",
      "modern crisp transients with polished effortless balance",
    ],
  },
  {
    id: "pop-altrnb-night",
    family: "pop",
    label: "Intimate Late-Night Alt-R&B",
    signals: /r&b|rnb|intimate|late[- ]?night|sultry|seductive|smooth|moody|warm|soul|slow/i,
    pocket: [
      "silky pocketed R&B drums pairing deep warm kicks with crisp rimshots and lazy swung hats",
      "minimalist late-night groove balancing snappy finger-snaps with soft syncopated percussion",
    ],
    verseMotion: [
      "lush filtered Rhodes chords and hazy warm pads frame close, velvety midnight verses",
      "sparse clean electric guitar swells and subtle sub pulses create seductive breathing room",
    ],
    liftAction: [
      "velvety layered synth swells and blooming warm chords lift smoothly into the chorus",
      "a subtle stripped breath opens gracefully into rich deep-pocket R&B warmth",
    ],
    leadAction: [
      "lush minor-ninth electric keys and soft glowing guitar flourishes cradle the vocal line",
      "warm silky synth beds shimmer quietly around expressive melodic phrasing",
    ],
    bassAction: [
      "deep velvety sub bass flows smoothly under lush nocturnal chord changes",
      "warm rounded bass pulses hug every lazy kick with rich sensual weight",
    ],
    vocalDelivery: [
      "breathy close-mic phrasing with silky runs reserved for emotional peaks and lush chorus harmonies",
      "intimate behind-the-beat R&B tone carrying effortless late-night poise",
    ],
    mixSpace: [
      "intimate close-vocal warmth, deep velvety low end, hazy wide nocturnal stereo space",
      "silky smooth highs keeping every vocal breath and rimshot crisp",
    ],
  },
  {
    id: "pop-dark-electro",
    family: "pop",
    label: "Dark Moody Electro-Pop",
    signals: /dark|moody|edgy|brooding|dramatic|night|intense|cold|minimal|alt/i,
    pocket: [
      "taut minimalist electro-pop drums slamming deep dry kicks and razor-sharp snapped claps",
      "brooding mid-tempo electronic beat laced with crisp industrial ticks and sparse hi-hats",
    ],
    verseMotion: [
      "pulsing dark analog bass and stark sparse keys build tense, magnetic verses",
      "icy atmospheric synth textures and quiet percussive clicks hold shadowed suspense",
    ],
    liftAction: [
      "a tense filtered swell and dead-stop beat snap directly into a commanding dark chorus",
      "rising gritty synth layers widen dramatically on the hook impact",
    ],
    leadAction: [
      "edgy dark synth leads and bold minor chord stabs slice across shadowed space",
      "gritty analog-modeled synth hooks lock sharply with the dry percussive drive",
    ],
    bassAction: [
      "heavy pulsing dark synth bass anchors every bar with menacing minimalist authority",
      "tight saturated sub weight gives the sparse verses and big choruses magnetic pull",
    ],
    vocalDelivery: [
      "cool poised close-mic verses opening into fierce, hypnotic dark chorus presence",
      "commanding understated delivery cutting sharply over stark electronic space",
    ],
    mixSpace: [
      "stark dramatic stereo contrast, bone-dry upfront vocal bite, deep tight sub foundation",
      "sleek dark modern finish with surgical low-end control",
    ],
  },
  {
    id: "pop-acoustic-crossover",
    family: "pop",
    label: "Organic Acoustic-Pop Crossover",
    signals: /acoustic|guitar|piano|organic|warm|emotional|heartfelt|ballad|indie/i,
    pocket: [
      "warm hybrid pop drums pairing natural snare snaps and live kicks with subtle modern claps",
      "heartfelt mid-tempo groove driven by crisp shakers and steady organic drum builds",
    ],
    verseMotion: [
      "clean strummed acoustic guitar and warm intimate piano carry earnest storytelling verses",
      "delicate fingerpicked chords and soft ambient textures leave open space for the voice",
    ],
    liftAction: [
      "swelling live tom builds and warm synth pads bloom into an emotional wide-open chorus",
      "swelling piano chords and fuller band guitars lift smoothly into a cathartic hook",
    ],
    leadAction: [
      "warm acoustic guitars, expressive piano chords, and clean electric swells anchor the chorus",
      "bright organic melodic hooks blend effortlessly with subtle modern synth glow",
    ],
    bassAction: [
      "warm round electric bass supports the acoustic-pop chorus with smooth solid weight",
      "melodic understated bass lines bridge intimate verses into full-band choruses",
    ],
    vocalDelivery: [
      "warm sincere storytelling verses opening into soaring heartfelt chorus projection",
      "clear natural vocal presence with rich warm harmonies lifting the hook",
    ],
    mixSpace: [
      "warm honest acoustic clarity, modern vocal-forward polish, open inviting stereo bloom",
      "natural dynamic arc from close intimate verses to wide radiant choruses",
    ],
  },
  {
    id: "pop-funk-dance",
    family: "pop",
    label: "Uplifting Funk-Bass Dance-Pop",
    signals: /funk|disco|groovy|dance|bouncy|fun|party|retro|joyful|energetic/i,
    pocket: [
      "infectious disco-funk dance-pop drums locking tight four-on-the-floor kicks with crisp claps",
      "bouncy groovy rhythm propelled by bright hi-hat syncopation and lively percussion",
    ],
    verseMotion: [
      "choppy muted funk guitar riffs and tight electric bass grooves spark instant bounce",
      "crisp rhythmic keys and bright claps drive playful energetic verses",
    ],
    liftAction: [
      "a snappy octave bass fill and rising bright string-synth lift launch into an irresistible chorus",
      "brief funky guitar stops snap straight into a gleaming dancefloor hook",
    ],
    leadAction: [
      "bright muted funk guitars, sparkling synth stabs, and joyful brassy accents drive the hook",
      "glossy upbeat keyboard riffs bounce tightly across the infectious groove",
    ],
    bassAction: [
      "slapped-and-fingered funk bass guitar pops energetically with irresistible syncopated bounce",
      "punchy melodic groove bass drives the entire dancefloor pocket",
    ],
    vocalDelivery: [
      "playful charismatic pop delivery riding crisply atop the funky groove",
      "bright rhythmic phrasing bursting into joyful stacked chorus harmonies",
    ],
    mixSpace: [
      "tight punchy dancefloor mix, sparkling crisp guitars and hats, prominent groovy bass",
      "vibrant wide modern pop polish with effortless bounce",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* 20. Ambient / Dark Ambient / Downtempo / Orchestral (4 lineages)                           */
/* ------------------------------------------------------------------------------------------ */
const ATMOSPHERIC_ARCHETYPES: GenreArchetype[] = [
  {
    id: "atm-luminous-soundscape",
    family: "atmospheric",
    label: "Luminous Evolving Soundscape",
    signals: /ambient|peaceful|serene|calm|dreamy|ethereal|space|meditative|bright|luminous/i,
    pocket: [
      "weightless free-flowing pulse guided by slow harmonic swells and delicate shimmering chimes",
      "gentle unhurried rhythmic shimmer with soft distant percussive echoes",
    ],
    verseMotion: [
      "luminous slow-breathing synth pads and delicate felt-piano notes unfold across vast space",
      "warm granular textures and airy harmonic overtones drift effortlessly in quiet motion",
    ],
    liftAction: [
      "layered shimmering harmonics bloom patiently into a radiant, expansive crest",
      "soft high string-like synths swell gently before dissolving back into serene calm",
    ],
    leadAction: [
      "delicate glassy bell motifs and soft echoing piano notes shimmer gently through wide pads",
      "slow evolving harmonic washes paint luminous weightless color",
    ],
    bassAction: [
      "deep warm pedal tones anchor the drifting atmosphere with gentle grounding resonance",
      "soft sustained low synth warmth supports shimmering upper textures calmly",
    ],
    vocalDelivery: [
      "ethereal wordless-feeling airy vocal tones floating gently inside vast cathedral reverb",
      "whisper-soft intimate phrasing dissolving smoothly into luminous harmonic space",
    ],
    mixSpace: [
      "vast enveloping stereo expanse, silky gentle highs, deep peaceful sub-harmonic warmth",
      "unhurried organic stillness with pristine spatial depth",
    ],
  },
  {
    id: "atm-brooding-drone",
    family: "atmospheric",
    label: "Brooding Sub-Drone Tension",
    signals: /dark|ominous|horror|tense|dystopian|brooding|cold|cavernous|mystery|suspense/i,
    pocket: [
      "sparse ominous pulse punctuated by distant deep booms and eerie metallic scrapes",
      "slow tense rhythmic undercurrent ticking quietly beneath shadowed drones",
    ],
    verseMotion: [
      "deep brooding analog drones and cold metallic resonances carve cavernous dark suspense",
      "unsettling bowed textures and distant echoed pings build slow psychological tension",
    ],
    liftAction: [
      "swelling dissonant low brass-like synths and deep sub pressure crest into stark dark dread",
      "gradual resonant filter intensification tightens ominous atmosphere before retreating",
    ],
    leadAction: [
      "haunting sparse minor motifs and icy reverberant harmonics echo across empty dark halls",
      "eerie bowed-metal and dark synth textures morph slowly with shadowy tension",
    ],
    bassAction: [
      "cavernous sustained sub drones rumble deeply beneath every shadowy swell",
      "menacing low-frequency resonance anchors stark dark space",
    ],
    vocalDelivery: [
      "haunting distant whispered tones echoing subtly inside cavernous shadows",
      "poised eerie phrasing suspended cleanly over dark low drones",
    ],
    mixSpace: [
      "immense cavernous stereo depth, colossal clean sub-drone weight, icy sparse upper details",
      "dramatic shadowy space with unsettling quiet-to-intense tension",
    ],
  },
  {
    id: "atm-downtempo-pulse",
    family: "atmospheric",
    label: "Trip-Hop Downtempo Pulse",
    signals: /downtempo|trip[- ]?hop|chill|groovy|nocturnal|late[- ]?night|warm|smooth|beat/i,
    pocket: [
      "deep unhurried downtempo drums locking dusty low kicks with crisp reverbed rim snares",
      "hypnotic slow-swung beat cushioned by subtle brushed shakers and echoing percussion",
    ],
    verseMotion: [
      "warm melancholic Rhodes chords and subtle vinyl atmosphere carry sultry nocturnal verses",
      "echoing clean electric guitar harmonics and deep bass pulses frame smoky midnight mood",
    ],
    liftAction: [
      "lush swelling string pads and deeper rhythmic layers blossom smoothly into the main hook",
      "a brief atmospheric strip glides effortlessly back into the hypnotic downtempo pocket",
    ],
    leadAction: [
      "smoky electric-piano voicings and haunting reverberant guitar licks float above the slow beat",
      "warm melancholic synth leads trace unhurried late-night hooks",
    ],
    bassAction: [
      "deep round dub-warm basslines roll patiently beneath dusty slow snares",
      "warm resonant sub pulses ground the hypnotic nocturnal groove",
    ],
    vocalDelivery: [
      "smoky intimate delivery sitting effortlessly close inside the hazy nocturnal space",
      "poised melancholic phrasing opening softly into haunting layered refrains",
    ],
    mixSpace: [
      "rich warm nocturnal depth, punchy dusty low-end drums, wide smoky reverb tails",
      "unhurried spacious clarity keeping vocals intimate and textures lush",
    ],
  },
  {
    id: "atm-film-score",
    family: "atmospheric",
    label: "Swelling Hybrid Film Score",
    signals: /orchestral|cinematic|epic|film|score|strings|brass|dramatic|heroic|emotional/i,
    pocket: [
      "sweeping cinematic percussion building from muted pulse to thunderous taiko and timpani swells",
      "expressive orchestral rhythm balancing delicate ostinato strings with dramatic low impacts",
    ],
    verseMotion: [
      "tender solo piano and warm expressive cello establish an intimate emotional theme",
      "delicate pulsing string ostinatos and airy woodwinds build quiet cinematic anticipation",
    ],
    liftAction: [
      "rising French-horn harmonies and sweeping full-string crescendos soar into a monumental climax",
      "pounding orchestral percussion drives the main motif into widescreen emotional grandeur",
    ],
    leadAction: [
      "sweeping violin ensembles, noble brass horns, and lyrical piano carry an unforgettable main theme",
      "expressive orchestral strings and warm hybrid synths build towering melodic emotion",
    ],
    bassAction: [
      "deep double basses, contrabassoons, and warm cinematic sub-pulses anchor the vast score",
      "resonant orchestral low-end swells provide monumental emotional weight",
    ],
    vocalDelivery: [
      "ethereal soaring cinematic vocal lines rising gracefully over swelling strings",
      "intimate poignant verses opening into breathtaking hall-drenched climax",
    ],
    mixSpace: [
      "grand concert-hall stereo width, lush natural orchestral depth, thunderous controlled low end",
      "sweeping dramatic dynamic range from whisper-quiet solo notes to towering climax",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* 21. General / Unknown Genre Fallback (4 lineages)                                          */
/* ------------------------------------------------------------------------------------------ */
const GENERAL_ARCHETYPES: GenreArchetype[] = [
  {
    id: "gen-dynamic-arrangement",
    family: "general",
    label: "Intimate Dynamic Arrangement",
    signals: /intimate|emotional|dynamic|story|warm|acoustic|ballad|melodic/i,
    pocket: [
      "restrained expressive drums shifting smoothly from crisp quiet verses into full-bodied choruses",
      "natural pocketed rhythm supporting clear dynamic contrast across sections",
    ],
    verseMotion: [
      "warm sparse chords and focused rhythmic interplay hold intimate, uncluttered verses",
      "delicate melodic motifs and clean percussion leave generous room for phrasing",
    ],
    liftAction: [
      "steady rhythmic fills and swelling harmonies open cleanly into a wider, lifted chorus",
      "layered instrumentation arrives deliberately on the chorus for clear emotional contrast",
    ],
    leadAction: [
      "expressive focal melodies weave cleanly over warm harmonic movement",
      "defined lead phrasing steps forward in the chorus while staying disciplined in verses",
    ],
    bassAction: [
      "warm melodic bass locks cleanly with the kick to anchor shifting chord dynamics",
      "controlled rounded low end supports the full arrangement without clutter",
    ],
    vocalDelivery: [
      "close intimate verses opening cleanly into sustained, expressive chorus projection",
      "clear natural phrasing with poised dynamic lift across sections",
    ],
    mixSpace: [
      "vocal-forward clarity, honest natural stereo width, tight balanced low end",
      "clean dynamic contrast letting quiet verses bloom into full choruses",
    ],
  },
  {
    id: "gen-groove-modern",
    family: "general",
    label: "Groove-First Modern Production",
    signals: /groove|bouncy|modern|clean|upbeat|energetic|funk|dance|pop/i,
    pocket: [
      "tight syncopated modern drums locking crisp snares, punchy kicks, and lively hi-hat swing",
      "infectious pocket-first rhythm driven by clean percussive accents and buoyant bounce",
    ],
    verseMotion: [
      "crisp rhythmic chord stabs and nimble bass lines establish instant forward groove",
      "clean dry percussion and bright melodic motifs keep verses tight and engaging",
    ],
    liftAction: [
      "snappy rhythmic fills and bright layered chords launch cleanly into an upbeat chorus",
      "a tight percussive turnaround snaps straight into a wide energetic hook",
    ],
    leadAction: [
      "bright catchy lead hooks interlock rhythmically with crisp harmonic stabs",
      "defined modern melodic lines dance cleanly across the upbeat pocket",
    ],
    bassAction: [
      "punchy bouncy bassline locks tightly with the kick to power the entire groove",
      "clean articulated low end drives buoyant rhythmic movement",
    ],
    vocalDelivery: [
      "crisp rhythmic phrasing sitting upfront and confident over the tight groove",
      "energetic clear delivery bursting into catchy layered chorus hooks",
    ],
    mixSpace: [
      "punchy crisp transients, tight centered kick-and-bass glue, wide vibrant stereo polish",
      "modern clean clarity with zero midrange buildup",
    ],
  },
  {
    id: "gen-wide-atmospheric",
    family: "general",
    label: "Wide Atmospheric Build",
    signals: /atmospheric|dreamy|cinematic|dark|moody|space|epic|lush|ambient/i,
    pocket: [
      "spacious patient percussion blending crisp rhythmic pulse with wide atmospheric tails",
      "steady hypnotic groove building deliberate momentum across expansive bars",
    ],
    verseMotion: [
      "lush enveloping pads and echoing melodic motifs paint wide evocative atmosphere",
      "sparse glowing chords and subtle rhythmic pulses open immersive widescreen space",
    ],
    liftAction: [
      "swelling atmospheric layers and deepening drums crest smoothly into a towering chorus",
      "gradual harmonic expansion widens the stereo image at the emotional peak",
    ],
    leadAction: [
      "soaring expressive melodies glide across wide textured harmonic beds",
      "evocative echoing lead phrases shimmer cleanly above deep atmospheric movement",
    ],
    bassAction: [
      "deep sustained bass swells anchor the expansive stereo landscape with rich weight",
      "warm rolling low end supports wide atmospheric layers cleanly",
    ],
    vocalDelivery: [
      "haunting expressive phrasing floating gracefully inside wide atmospheric depth",
      "poised intimate verses blooming smoothly into resonant chorus sustain",
    ],
    mixSpace: [
      "widescreen immersive stereo depth, smooth airy highs, controlled deep low end",
      "rich atmospheric clarity keeping focal melodies luminous up front",
    ],
  },
  {
    id: "gen-raw-live",
    family: "general",
    label: "Raw Live-Room Energy",
    signals: /raw|live|gritty|organic|vintage|rock|band|urgent|honest/i,
    pocket: [
      "driving live-room drums snapping dry punchy snares and energetic cymbal crash accents",
      "raw organic rhythm section locked into honest, high-momentum interplay",
    ],
    verseMotion: [
      "gritty upfront chords and tight muscular rhythm push immediate live-room urgency",
      "raw textured instrumentation holds lean, focused verse drive",
    ],
    liftAction: [
      "muscular drum fills and fuller harmonic drive surge straight into an anthemic refrain",
      "tight live-band dynamics erupt naturally into a bold, resonant chorus",
    ],
    leadAction: [
      "bold raw lead hooks cut with immediate organic grit above the live rhythm",
      "expressive driving melodies trade energetic phrases with punchy chords",
    ],
    bassAction: [
      "muscular warm bass guitar locks fiercely with the live kick for grounded weight",
      "gritty articulate low end propels the whole band forward",
    ],
    vocalDelivery: [
      "honest raw-edged lead projecting naturally over energetic live-room interplay",
      "passionate upfront phrasing rising boldly into big chorus lines",
    ],
    mixSpace: [
      "honest natural room punch, warm gritty midrange, lively uncompressed energy",
      "clear upfront voice cutting cleanly through organic live-band weight",
    ],
  },
];

/* ------------------------------------------------------------------------------------------ */
/* Complete 61-sub-genre routing table                                                        */
/* ------------------------------------------------------------------------------------------ */
const SUB_TO_ARCHETYPES: Record<string, GenreArchetype[]> = {
  // Future Bass
  "future-bass": FUTURE_BASS_ARCHETYPES,

  // UKG / 140 / UK Garage
  "ukg-dubstep": UKG_DUBSTEP_ARCHETYPES,
  "uk-garage": UKG_ARCHETYPES,

  // Dubstep / Bass heavy family
  "dubstep": DUBSTEP_ARCHETYPES,
  "brostep": BROSTEP_ARCHETYPES,
  "deep-dubstep": DUBSTEP_ARCHETYPES,
  "wobble": WOBBLE_ARCHETYPES,
  "riddim": RIDDIM_ARCHETYPES,
  "tearout": TEAROUT_ARCHETYPES,
  "deathstep": DEATHSTEP_ARCHETYPES,

  // Drum & Bass / Drumstep
  "dnb": DNB_ARCHETYPES,
  "drumstep": DRUMSTEP_ARCHETYPES,

  // Bass House / Future House / Bass EDM / Glitch Bass / Future Beats
  "bass-house": BASS_HOUSE_ARCHETYPES,
  "future-house": FUTURE_HOUSE_ARCHETYPES,
  "bass-edm": BASS_HOUSE_ARCHETYPES,
  "glitch-bass": BASS_HOUSE_ARCHETYPES,
  "future-beats": FUTURE_BEATS_ARCHETYPES,

  // Global Club (Moombahton / Baile Funk / Afro Tech House)
  "moombahton": GLOBAL_CLUB_ARCHETYPES,
  "baile-funk": GLOBAL_CLUB_ARCHETYPES,
  "afro-tech-house": GLOBAL_CLUB_ARCHETYPES,

  // Trap & Modern Rap
  "trap-edm": TRAP_EDM_ARCHETYPES,
  "trap-rap": TRAP_ARCHETYPES,
  "modern-rap": TRAP_ARCHETYPES,
  "sung-rap": TRAP_ARCHETYPES,

  // Phonk
  "phonk": PHONK_ARCHETYPES,
  "drift-phonk": PHONK_ARCHETYPES,
  "brazilian-phonk": PHONK_ARCHETYPES,

  // Drill
  "uk-drill": DRILL_ARCHETYPES,
  "ny-drill": DRILL_ARCHETYPES,

  // Techno
  "techno": TECHNO_ARCHETYPES,
  "melodic-techno": TECHNO_ARCHETYPES,
  "minimal-techno": TECHNO_ARCHETYPES,
  "peak-techno": TECHNO_ARCHETYPES,
  "hard-techno": TECHNO_ARCHETYPES,
  "acid-techno": TECHNO_ARCHETYPES,

  // House
  "house": HOUSE_ARCHETYPES,
  "deep-house": HOUSE_ARCHETYPES,
  "tech-house": HOUSE_ARCHETYPES,
  "progressive-house": HOUSE_ARCHETYPES,

  // Lo-Fi
  "lofi": LOFI_ARCHETYPES,

  // Jazz
  "jazz": JAZZ_ARCHETYPES,

  // Folk / Acoustic
  "folk": FOLK_ARCHETYPES,
  "indie-folk": FOLK_ARCHETYPES,
  "acoustic": FOLK_ARCHETYPES,

  // Rock / Alt / Punk / Grunge / Hard Rock
  "rock": ROCK_ARCHETYPES,
  "alt-rock": ROCK_ARCHETYPES,
  "punk": ROCK_ARCHETYPES,
  "grunge": ROCK_ARCHETYPES,
  "hard-rock": ROCK_ARCHETYPES,

  // Metal
  "metal": METAL_ARCHETYPES,
  "thrash": METAL_ARCHETYPES,
  "doom": METAL_ARCHETYPES,
  "metalcore": METAL_ARCHETYPES,

  // Country
  "country": COUNTRY_ARCHETYPES,

  // Synthwave
  "synthwave": SYNTHWAVE_ARCHETYPES,

  // Pop & R&B
  "pop": POP_ARCHETYPES,

  // Ambient / Dark Ambient / Downtempo / Orchestral
  "ambient": ATMOSPHERIC_ARCHETYPES,
  "dark-ambient": ATMOSPHERIC_ARCHETYPES,
  "downtempo": ATMOSPHERIC_ARCHETYPES,
  "orchestral": ATMOSPHERIC_ARCHETYPES,

  // General fallback
  "general": GENERAL_ARCHETYPES,
};

export const ALL_ARCHETYPE_GROUPS: Record<string, GenreArchetype[]> = SUB_TO_ARCHETYPES;

export function archetypesFor(subId: string): GenreArchetype[] {
  return SUB_TO_ARCHETYPES[subId] ?? GENERAL_ARCHETYPES;
}

/**
 * Selects a distinct sonic lineage for each variation rank (`0..count-1`).
 * Lineages matching keywords in the user's brief rank first; ties break deterministically by seed
 * and rotate cleanly across `rank` so sibling variations always explore genuinely distinct records.
 */
export function selectArchetype(
  subId: string,
  parsed: ParsedInput,
  rank: number,
  seed: number,
): GenreArchetype {
  const pool = archetypesFor(subId);
  const brief = `${parsed.raw} ${parsed.moods.join(" ")} ${(parsed.scenes ?? []).join(" ")} ${(parsed.textures ?? []).join(" ")}`.toLowerCase();
  const scored = pool.map((arch, idx) => {
    const hits = (brief.match(new RegExp(arch.signals.source, "gi")) ?? []).length;
    // Slight deterministic seed jitter only among equal-scoring archetypes.
    const tie = ((seed >>> 0) + idx * 2654435761) % 997;
    return { arch, hits, tie };
  });
  scored.sort((a, b) => b.hits - a.hits || a.tie - b.tie);
  const ordered = scored.map((x) => x.arch);
  const pos = Math.abs(rank) % ordered.length;
  return ordered[pos];
}
