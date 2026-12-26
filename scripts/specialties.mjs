export const VAMPIRE_SPECIALTIES = {
  "ventrue-rule": ["Ventrue", "dominate", "resilience"],
  "ventrue-hold": ["Ventrue", "resilience", "dominate"],
  "ventrue-beast": ["Ventrue", "animalism", "resilience"],
  "mekhet-eye": ["Mekhet", "auspex", "obfuscate"],
  "mekhet-veil": ["Mekhet", "obfuscate", "auspex"],
  "daeva-court": ["Daeva", "majesty", "celerity"],
  "daeva-duel": ["Daeva", "celerity", "vigor"],
  "gangrel-body": ["Gangrel", "protean", "resilience"],
  "gangrel-beast": ["Gangrel", "animalism", "protean"],
  "nosferatu-terror": ["Nosferatu", "nightmare", "obfuscate"],
  "nosferatu-veil": ["Nosferatu", "obfuscate", "nightmare"]
};

export const GHOUL_SPECIALTIES = {
  warden: ["resilience", "vigor"],
  runner: ["celerity", "obfuscate"],
  fighter: ["vigor", "celerity"],
  veil: ["obfuscate", "resilience"]
};

const mage = {
  moros: ["Moros", "death", "matter", "spirit"],
  alchemist: ["Moros", "matter", "death", "spirit"],
  acanthus: ["Acanthus", "time", "fate", "forces"],
  fate: ["Acanthus", "fate", "time", "forces"],
  mastigos: ["Mastigos", "mind", "space", "matter"],
  space: ["Mastigos", "space", "mind", "matter"],
  obrimos: ["Obrimos", "forces", "prime", "death"],
  prime: ["Obrimos", "prime", "forces", "death"],
  thyrsus: ["Thyrsus", "spirit", "life", "mind"],
  life: ["Thyrsus", "life", "spirit", "mind"]
};

function spells(path, names) {
  return { path: mage[path], names };
}

export const MAGE_SPECIALTIES = {
  "dead-medium": spells("moros", ["Invocation de fantôme", "Marques de l’âme"]),
  "dead-forensic": spells("moros", ["Regard médico-légal", "Marques de l’âme", "Détecter une substance"]),
  "dead-exorcist": spells("moros", ["Bouclier spectral", "Blesser un fantôme"]),
  "dead-shadow": spells("moros", ["Sculpture d’ombres", "Artisanat d’ombre"]),
  matter: spells("alchemist", ["Détecter une substance", "Modifier l’intégrité", "Trouver l’équilibre"]),
  past: spells("acanthus", ["Postcognition", "Bouclier de Chronos"]),
  timing: spells("acanthus", ["Timing parfait", "Flux quantique"]),
  luck: spells("fate", ["Flux quantique", "Timing parfait"]),
  "fate-ward": spells("fate", ["Geste de protection", "Bouclier de Chronos"]),
  memory: spells("mastigos", ["Mémoire parfaite", "Lire les profondeurs"]),
  influence: spells("mastigos", ["Impulsion émotionnelle", "Domination psychique"]),
  "space-ward": spells("space", ["Voiler la sympathie", "Mémoire parfaite"]),
  "space-track": spells("space", ["Correspondance", "Co-localisation"]),
  kinetic: spells("obrimos", ["Coup cinétique", "Vision Supernelle"]),
  electrical: spells("obrimos", ["Influencer l’électricité", "Vision Supernelle"]),
  "prime-ward": spells("prime", ["Vision Supernelle", "Voile Supernel", "Dissipation Supernelle"]),
  "spirit-envoy": spells("thyrsus", ["Connaître l’esprit", "Toucher de gaze"]),
  "spirit-walk": spells("thyrsus", ["Marche dans l’Ombre", "Toucher de gaze"]),
  healing: spells("life", ["Raccommoder", "Connaître l’esprit"]),
  plague: spells("life", ["Purger la maladie", "Connaître l’esprit"])
};

export const DEMON_SPECIALTIES = {
  pact: ["Psychopomp", "Tempter", ["ockham", "smalltalk"], "scapegoat", "mind"],
  cover: ["Guardian", "Integrator", ["interference", "alibi"], "scapegoat", "voice"],
  decoy: ["Messenger", "Saboteur", ["mercury", "alibi"], "scapegoat", "voice"],
  infrastructure: ["Destroyer", "Saboteur", ["sabotage", "ockham"], "reality", "blade"],
  machine: ["Guardian", "Inquisitor", ["tools", "sabotage"], "reality", "voice"],
  ambush: ["Destroyer", "Saboteur", ["hesitation", "special"], "reality", "blade"],
  signals: ["Messenger", "Inquisitor", ["message", "smalltalk"], "scapegoat", "voice"],
  repair: ["Guardian", "Integrator", ["recover", "transfer"], "break", "mind"],
  interrogate: ["Psychopomp", "Inquisitor", ["special", "mercury"], "scapegoat", "mind"]
};

export const ENTITY_SPECIALTIES = {
  fire: ["power", ["fire", "blast", "awe"]],
  river: ["resistance", ["telekinesis", "guide", "blast"]],
  force: ["power", ["blast", "awe", "fire"]],
  guide: ["finesse", ["guide", "seek", "omen"]],
  care: ["resistance", ["heal", "guide", "telekinesis"]],
  fear: ["power", ["awe", "illusion", "drain"]],
  visions: ["finesse", ["illusion", "omen", "seek"]],
  ward: ["resistance", ["awe", "heal", "blast"]],
  drain: ["power", ["drain", "seek", "heal"]],
  chase: ["finesse", ["seek", "blast", "guide"]],
  machine: ["power", ["telekinesis", "seek", "fire"]],
  omen: ["finesse", ["omen", "seek", "guide"]],
  seek: ["finesse", ["seek", "illusion", "guide"]],
  apparition: ["finesse", ["illusion", "guide", "awe"], ["image"]],
  memory: ["finesse", ["seek", "omen", "illusion"], ["image"]],
  poltergeist: ["power", ["telekinesis", "awe", "blast"], ["fetter"]],
  possession: ["finesse", ["illusion", "drain", "awe"], ["fetter", "possess"]],
  guardian: ["resistance", ["awe", "heal", "telekinesis"], ["fetter"]]
};

export const NIGHTMARE_SPECIALTIES = {
  stalker: ["chameleon", "senses", "entrance"],
  house: ["home", "maze", "eye"],
  mimic: ["skin", "gaze", "chameleon"],
  beast: ["claws", "beasts", "senses"],
  hypnotist: ["gaze", "eye", "entrance"],
  swarm: ["claws", "snare", "shock"],
  toxic: ["poison", "claws", "snare"],
  mist: ["mist", "senses", "chameleon"],
  miracle: ["miracle", "gaze", "eye"],
  crawler: ["wall", "snare", "claws"],
  flame: ["fire", "shock", "entrance"],
  surprise: ["entrance", "shock", "gaze"],
  immortal: ["unbreakable", "shock", "claws"],
  cryptid: ["claws", "senses", "chameleon"],
  legend: ["entrance", "gaze", "eye"]
};
