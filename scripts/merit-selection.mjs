// Reviewed, directly usable core merits. Narrative prerequisites are left to
// the GM unless the archetype itself establishes them.
export const MERIT_PREFERENCES = [
  ["eye", "Œil pour l’étrange", "eye-for-the-strange", [2], ["occult"], { resolve: 2, occult: 1 }],
  ["observer", "Observateur entraîné", "trained-observer", [1], ["investigation", "survival", "stealth"], {}, { wits: 3, composure: 3 }],
  ["prodigy", "Prodige de l’enquête", "investigative-prodigy", [1], ["investigation"], { wits: 3, investigation: 3 }],
  ["library", "Bibliothèque", "library", [1], ["academics", "occult", "science"]],
  ["driver", "Pilote chevronné", "crack-driver", [2], ["drive"], { drive: 3 }],
  ["mechanic", "Génie automobile", "automotive-genius", [1], ["drive"], { crafts: 3, drive: 1, science: 1 }],
  ["parkour", "Parkour", "parkour", [1], ["athletics", "stealth"], { dexterity: 3, athletics: 2 }],
  ["fingers", "Doigts de fée", "sleight-of-hand", [2], ["larceny"], { larceny: 3 }],
  ["barfly", "Habitué des bars", "barfly", [2], ["socialize", "streetwise"], { socialize: 2 }],
  ["fasttalk", "Bagout", "fast-talking", [1], ["subterfuge", "persuasion"], { manipulation: 3, subterfuge: 2 }],
  ["inspire", "Inspirant", "inspiring", [3], ["expression", "persuasion"], { presence: 3 }],
  ["unit", "Tactiques de petite unité", "small-unit-tactics", [2], ["brawl", "firearms", "expression"], { presence: 3 }],
  ["grappling", "Lutte", "grappling", [1, 2, 3], ["brawl"], { stamina: 3, strength: 2, athletics: 2, brawl: 2 }],
  ["martial", "Arts martiaux", "martial-arts", [1, 2, 3, 4, 5], ["brawl"], { resolve: 3, dexterity: 3, athletics: 2, brawl: 2 }],
  ["improvised", "Armes improvisées", "improvised-weaponry", [1], ["weaponry"], { wits: 3, weaponry: 1 }],
  ["marksman", "Tir de précision", "marksmanship", [1], ["firearms"], { composure: 3, resolve: 3, firearms: 2 }],
  ["ironwill", "Volonté de fer", "iron-will", [2], ["intimidation", "persuasion"], { resolve: 4 }],
  ["controlled", "Rage contenue", "controlled-burn", [2], ["brawl", "intimidation"], { resolve: 3, composure: 3 }, null, "werewolf", "wtf-merit"],
  ["fading", "Effacement", "fading", [3], ["stealth", "larceny"], { cunning: 2 }, null, "werewolf", "wtf-merit"],
  ["mediator", "Médiateur impartial", "impartial-mediator", [3], ["persuasion", "empathy"], { honor: 2 }, null, "werewolf", "wtf-merit"],
  ["creative", "Tacticien créatif", "creative-tactician", [3], ["brawl", "survival", "weaponry"], { purity: 2 }, null, "werewolf", "wtf-merit"],
  ["relentless", "Assaut implacable", "relentless-assault", [1, 2, 3, 4, 5], ["brawl"], { strength: 3, stamina: 3, brawl: 2 }, null, "werewolf", "wtf-merit"],
  ["duel", "Défi", "call-out", [2], ["intimidation", "brawl", "persuasion"], { honor: 2, intimidation: 2, composure: 3 }, null, "werewolf", "wtf-merit"],
  ["flank", "Prise de flanc", "flanking", [2], ["stealth", "brawl"], { cunning: 2, wits: 3, stealth: 2, brawl: 2 }, null, "werewolf", "wtf-merit"],
  ["canine", "Défense instinctive", "instinctive-defense", [2], ["athletics", "survival", "brawl"], { primalUrge: 2, athletics: 2 }, null, "werewolf", "wtf-merit"],
  ["spiritual", "Blocage spirituel", "spiritual-blockage", [2], ["occult", "brawl"], { wisdom: 2, brawl: 1, occult: 3, wits: 3 }, null, "werewolf", "wtf-merit"],
  ["shift", "Métamorphose tactique", "tactical-shifting", [1, 2, 3, 4, 5], ["athletics", "brawl"], { wits: 3, dexterity: 3, athletics: 2 }, null, "werewolf", "wtf-merit"],
  ["packdynamics", "Dynamique de meute", "pack-dynamics", [3, 4, 5], ["empathy", "expression", "survival", "brawl"], {}, null, "werewolf", "wtf-merit"],
  ["shaper", "Sculpteur de résonance", "resonance-shaper", [3], ["occult", "crafts"], { wisdom: 2 }, null, "werewolf", "wtf-merit"],
  ["song", "Une chanson dans le cœur", "song-in-your-heart", [3], ["expression"], { glory: 2 }, null, "werewolf", "wtf-merit"],
  ["warcry", "Cri de guerre", "warcry", [2], ["expression", "intimidation"], { glory: 2, presence: 3, expression: 2, intimidation: 2 }, null, "werewolf", "wtf-merit"],
  ["packbond", "Lien de meute", "pack-bond", [1], ["empathy", "survival", "persuasion", "crafts"], {}, null, "wolfblooded", "wtf-wb-merit"],
  ["astral", "Adepte astral", "astral-adept", [3], ["occult"], {}, null, "mage", "mta-merit"],
  ["dream", "Rêve", "dream", [1], ["occult", "empathy"], { composure: 3, wits: 3 }, null, "mage", "mta-merit"],
  ["hideout", "Cachette", "cachette", [1], ["stealth", "subterfuge", "crafts"], {}, null, "demon", "dtd-merit"],
  ["versatile", "Transformation versatile", "transformation-versatile", [1], ["brawl", "stealth"], {}, null, "demon", "dtd-merit"],
  ["menace", "Aura de menace", "air-of-menace", [2], ["intimidation"], { intimidation: 2 }, null, null, "hl-merit"],
  ["unseen", "Sens de l’invisible", "unseen-sense", [2], ["occult", "investigation", "empathy", "persuasion", "crafts", "stealth", "brawl"], {}, null, "mortal", "cofd-merit"],
  ["mediumMerit", "Médium", "medium", [3], ["occult", "investigation", "empathy", "persuasion", "crafts", "stealth", "brawl"], {}, null, "mortal", "cofd-merit"],
  ["aura", "Lecture d’aura", "aura-reading", [3], ["occult", "investigation", "empathy", "persuasion", "crafts", "stealth", "brawl"], {}, null, "mortal", "cofd-merit"],
  ["autoWrite", "Écriture automatique", "automatic-writing", [2], ["occult", "investigation", "empathy", "persuasion", "crafts", "stealth", "brawl"], {}, null, "mortal", "cofd-merit"],
  ["clairvoyance", "Clairvoyance", "clairvoyance", [3], ["occult", "investigation", "empathy", "persuasion", "crafts", "stealth", "brawl"], {}, null, "mortal", "cofd-merit"],
  ["omens", "Sensibilité aux présages", "omen-sensitivity", [3], ["occult", "investigation", "empathy", "persuasion", "crafts", "stealth", "brawl"], {}, null, "mortal", "cofd-merit"],
  ["psychometry", "Psychométrie", "psychometry", [3], ["occult", "investigation", "empathy", "persuasion", "crafts", "stealth", "brawl"], {}, null, "mortal", "cofd-merit"],
  ["telepathy", "Télépathie", "telepathy", [3], ["occult", "investigation", "empathy", "persuasion", "crafts", "stealth", "brawl"], {}, null, "mortal", "cofd-merit"],
  ["layingHands", "Imposition des mains", "laying-on-hands", [3], ["occult", "investigation", "empathy", "persuasion", "crafts", "stealth", "brawl"], {}, null, "mortal", "cofd-merit"],
  ["esotericArmory", "Arsenal ésotérique", "esoteric-armory", [1, 2, 3], ["occult", "investigation", "empathy", "persuasion", "crafts", "stealth", "brawl"], {}, null, "mortal", "cofd-merit"],
  ["blessAmulet", "Bénir une amulette", "bless-amulet", [1, 2, 3], ["occult", "investigation", "empathy", "persuasion", "crafts", "stealth", "brawl"], { occult: 2 }, null, "mortal", "hl-merit"],
  ["exorcistMerit", "Exorciste endurci", "hardened-exorcist", [1], ["occult", "investigation", "empathy", "persuasion", "crafts", "stealth", "brawl"], {}, null, "mortal", "hl-merit"],
  ["evilEye", "Mauvais œil", "evil-eye", [2], ["occult", "investigation", "empathy", "persuasion", "crafts", "stealth", "brawl"], {}, null, "mortal", "hl-merit"],
  ["curseEffigy", "Effigie maudite", "curse-effigy", [3], ["occult", "investigation", "empathy", "persuasion", "crafts", "stealth", "brawl"], {}, null, "mortal", "hl-merit"]
];

export const COMBAT_STYLES = new Set(["relentless", "grappling", "martial", "shift"]);

const OCCULT_MORTAL_BACKGROUNDS = new Set(["occult-seers", "occult-practitioners", "occult-fringe"]);

// Match what the full rule actually does to the archetype's declared actions.
// A negative match leaves a narrow or contextual merit out of the automatic pool.
export function meritAffinity(key, role) {
  const actions = role.actions.map(action => action.label).join(" ");
  const context = `${role.label ?? ""} ${actions} ${role.motive}`;
  const isOccultMortal = OCCULT_MORTAL_BACKGROUNDS.has(role.background) || role.family === "occult";
  switch (key) {
    case "relentless": return /charges?|choc|barrage|griffes|rage|morsure/iu.test(actions) ? 2 : -1;
    case "duel": return /duel|défi|affrontement convenu|protéger|défendre/iu.test(context) ? 3 : -1;
    case "grappling": return /saisir|immobili|lutte|retenir|intercep|agripp/iu.test(actions) ? 3 : 0;
    case "martial": return /duel|garde|distance|frapp|adversaire/iu.test(actions) ? 2 : 0;
    case "flank": return /meute|allié/iu.test(context) ? 2 : -1;
    case "packdynamics":
    case "unit":
    case "creative": return /meute|groupe|rallier|coordonn|équipe|alliés/iu.test(context) ? 2 : -1;
    case "shaper":
    case "spiritual": return /essence|esprits?|locus|résonance|hisil|ombre/iu.test(context) ? 3 : -1;
    case "song":
    case "warcry": return /hurle|récit|ralli|proie|meneur/iu.test(context) ? 3 : -1;
    case "canine": return role.family === "hunt" || role.family === "stealth" ? 2 : 0;
    case "unseen": return isOccultMortal ? (/médium|spirite|fantôme|exorciste|invisible|occult/iu.test(context) ? 5 : 3) : -1;
    case "mediumMerit": return isOccultMortal ? (/médium|spirite|fantôme|exorciste/iu.test(context) ? 6 : 2) : -1;
    case "aura": return isOccultMortal ? (/voyant|tarologue|astrologue|guérisseur|gourou|parapsychologue/iu.test(context) ? 5 : 2) : -1;
    case "autoWrite": return isOccultMortal ? (/médium|spirite|voyant|tarologue|astrologue/iu.test(context) ? 5 : 2) : -1;
    case "clairvoyance": return isOccultMortal ? (/voyant|tarologue|astrologue|parapsychologue/iu.test(context) ? 6 : 2) : -1;
    case "omens": return isOccultMortal ? (/voyant|tarologue|astrologue|présage/iu.test(context) ? 6 : 2) : -1;
    case "psychometry": return isOccultMortal ? (/collectionneur|relique|parapsychologue|fantôme|médium/iu.test(context) ? 6 : 2) : -1;
    case "telepathy": return isOccultMortal ? (/gourou|parapsychologue|voyant/iu.test(context) ? 5 : 1) : -1;
    case "layingHands": return isOccultMortal ? (/guérisseur|exorciste/iu.test(context) ? 6 : -1) : -1;
    case "esotericArmory": return isOccultMortal ? (/collectionneur|relique|alchimiste|exorciste|fantôme|sorci/iu.test(context) ? 5 : 1) : -1;
    case "blessAmulet": return isOccultMortal ? (/sorci|alchimiste|exorciste|praticien|guérisseur|relique/iu.test(context) ? 5 : 2) : -1;
    case "exorcistMerit": return isOccultMortal ? (/exorciste|fantôme|médium|spirite/iu.test(context) ? 6 : -1) : -1;
    case "evilEye": return isOccultMortal ? (/sorci|praticien|gourou|maudit/iu.test(context) ? 5 : 1) : -1;
    case "curseEffigy": return isOccultMortal ? (/sorci|praticien|maudit|alchimiste/iu.test(context) ? 5 : -1) : -1;
    default: return 0;
  }
}
