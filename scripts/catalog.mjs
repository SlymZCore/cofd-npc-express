export function item(name, type, description, system = {}) {
  return { name, type, system: { description, ...system } };
}

export function dicePool(attributes, comment = "", ignoreUnskilled = false) {
  return { attributes, value: 0, comment, ignoreUnskilled };
}

export const MERITS = {
  contacts: { name: "Contacts", levels: [1, 2, 3, 4, 5], note: "Chaque point représente un cercle qui peut fournir des renseignements." },
  resources: { name: "Ressources", levels: [1, 2, 3, 4, 5], note: "Revenu et accès aux biens en fonction du niveau." },
  safe: { name: "Lieu sûr", levels: [1, 2, 3, 4, 5], note: "Un refuge préparé. Le MJ précise qui y a accès." },
  common: { name: "Bon sens", levels: [3], note: "Le personnage peut prendre du recul et demander conseil au MJ." },
  eidetic: { name: "Mémoire eidétique", levels: [2], note: "Le personnage possède une mémoire particulièrement précise." },
  danger: { name: "Sens du danger", levels: [2], note: "+2 aux jets d’Astuce + Sang-froid pour percevoir une embuscade." },
  direction: { name: "Sens de l’orientation", levels: [1], note: "Le personnage garde le sens de sa position et de sa direction." },
  fleet: { name: "Vif à la course", levels: [1, 2, 3], requires: { athletics: 2 }, note: "+1 Vitesse par point." },
  reflex: { name: "Réflexes rapides", levels: [1, 2, 3], any: { wits: 3, dexterity: 3 }, note: "+1 Initiative par point." },
  stamina: { name: "Endurance de fer", levels: [1, 2, 3], any: { stamina: 3, resolve: 3 }, note: "Réduit les pénalités de blessure à raison d’un point par niveau." }
};

export const KIT = {
  pistol: item("Pistolet compact", "firearm", "Arme de service, chargeur prêt.", {
    damage: 1, damageType: "lethal", initiativeMod: -2, size: 1, strengthReq: 1,
    ranges: { short: 20, medium: 40, long: 80 }, capacity: 10, cartridge: "9mm",
    magazine: { name: "Chargeur 9 mm", type: "ammo", system: { quantity: 10, cartridge: "9mm" } }
  }),
  knife: item("Couteau utilitaire", "melee", "Lame courte de travail, transportée dans un étui.", {
    damage: 0, damageType: "lethal", initiativeMod: -1, size: 1, strengthReq: 1
  }),
  vest: item("Gilet balistique", "armor", "Protection du torse.", {
    rating: 1, ballistic: 3, defenseMod: 0, speedMod: 0, strengthReq: 1,
    coverage: { torso: true, arms: false, legs: false, head: false }, equipped: true
  })
};

const essence = cost => ({ value: cost, misc: "" });
function moon(name, gift, level, cost, description, attributes = [], action = "Instant", duration = "") {
  return item(name, "facet", description, {
    giftType: "moon", gift, level, cost: essence(cost), action, duration, dicePool: dicePool(attributes)
  });
}

const crescent = "Don de la Lune croissante";
const half = "Don de la demi-lune";
const gibbous = "Don de la lune gibbeuse";
const full = "Don de la pleine lune";
const newMoon = "Don de la nouvelle lune";
export const WOLF_MOONS = {
  Ithaeur: ["wisdom", [
    moon("Regard de l’Ombre", crescent, 1, 1, "Examine une influence spirituelle. Opposition par Résistance.",
      ["attributes_mental.wits", "skills_mental.occult", "werewolf_renown.wisdom"]),
    moon("Murmures des esprits", crescent, 2, 1, "Interroge un esprit dormant ou un objet qui en abrite un.",
      ["attributes_social.presence", "skills_social.persuasion", "werewolf_renown.wisdom"]),
    moon("Chasseur de l’Ombre", crescent, 3, 1, "Aide la meute à poursuivre sa proie dans l’Ombre pendant la Chasse sacrée."),
    moon("Mascarade de l’Ombre", crescent, 4, 2, "Emprunte l’apparence spirituelle associée à une Essence.",
      ["attributes_social.manipulation", "skills_mental.occult", "werewolf_renown.wisdom"]),
    moon("Panoptique", crescent, 5, 1, "Étend sa conscience à travers les esprits de la zone.",
      ["attributes_mental.intelligence", "skills_mental.occult", "werewolf_renown.wisdom"], "Extended")
  ]],
  Elodoth: ["honor", [
    moon("Sentir sous la surface", half, 1, 1, "Après avoir observé la cible, repère ses mensonges. Opposition par Sang-froid + Instinct primal.",
      ["attributes_mental.wits", "skills_social.empathy", "werewolf_renown.honor"], "Contested vs", "1 scène"),
    moon("Serment contraignant", half, 2, 1, "Renforce un serment par l’Essence. Opposition par Résolution + Instinct primal.",
      ["attributes_mental.resolve", "skills_social.persuasion", "werewolf_renown.honor"], "Contested vs", "1 mois"),
    moon("Chasseur rusé", half, 3, 1, "Exploite la Chasse sacrée pour orienter une confrontation avec la proie."),
    moon("Liens de parole et de promesse", half, 4, 1, "Mobilise le réseau social de l’Elodoth.",
      ["attributes_social.manipulation", "skills_social.persuasion", "werewolf_renown.honor"], "Extended"),
    moon("Liens de sang et d’os", half, 5, 3, "Agit sur les liens qui unissent la meute.",
      ["attributes_physical.stamina", "skills_social.empathy", "werewolf_renown.honor"])
  ]],
  Cahalith: ["glory", [
    moon("Hurlement de guerre", gibbous, 1, 1, "Les membres de la meute qui entendent gagnent +1L à leurs attaques de Bagarre et d’Armes blanches.",
      ["attributes_social.presence", "skills_social.expression", "werewolf_renown.glory"], "Instant", "1 tour par succès"),
    moon("Voix de gloire", gibbous, 2, 1, "La voix de la Cahalith donne du poids à ses récits et à son appel."),
    moon("Chasseur de rêves", gibbous, 3, 1, "Traverse le rêve d’une cible dans le cadre de la chasse.",
      ["attributes_social.manipulation", "skills_social.empathy", "werewolf_renown.glory"]),
    moon("Hurlement aux mille gorges", gibbous, 4, 2, "Submerge la proie par un hurlement surnaturel.",
      ["attributes_social.presence", "skills_social.intimidation", "werewolf_renown.glory"], "Contested vs"),
    moon("Fin de l’histoire", gibbous, 5, 3, "Entraîne la proie vers la conclusion de la chasse.",
      ["attributes_social.presence", "skills_social.persuasion", "werewolf_renown.glory"], "Contested vs")
  ]],
  Rahu: ["purity", [
    moon("Instinct meurtrier", full, 1, 1, "Relances à 8+ en Bagarre et Armes blanches.", [], "Reflexive", "1 scène"),
    moon("Peau du guerrier", full, 2, 0, "Ajoute la Pureté à la Santé de façon permanente.", [], "Instant", "Permanent"),
    moon("Chasseur aux mains sanglantes", full, 3, 1, "Exploite les blessures infligées pendant la Chasse sacrée."),
    moon("Boucherie", full, 4, 2, "Donne au Rahu un avantage contre des ennemis nombreux.",
      ["attributes_mental.wits", "skills_physical.brawl", "werewolf_renown.purity"], "Reflexive"),
    moon("Spasme cramoisi", full, 5, 1, "Fait affluer la rage de la pleine lune dans son corps.",
      ["attributes_physical.stamina", "skills_physical.survival", "werewolf_renown.purity"])
  ]],
  Irraka: ["cunning", [
    moon("Éviscérer", newMoon, 1, 1, "Une attaque contre une cible surprise ou inconsciente de la présence du loup devient routinière.", [], "Reflexive"),
    moon("S’éclipser", newMoon, 2, 1, "Rend un passage banal difficile à mémoriser. Un acte marquant permet de résister.", [], "Instant", "1 scène"),
    moon("Chasseur implacable", newMoon, 3, 1, "Trouve un chemin vers une proie qui se croit à l’abri."),
    moon("Diviser pour régner", newMoon, 4, 1, "Isole une proie de ses alliés.",
      ["attributes_social.manipulation", "skills_social.subterfuge", "werewolf_renown.cunning"], "Contested vs"),
    moon("Brèche", newMoon, 5, 3, "Permet à l’Irraka de glisser à travers le Voile.",
      ["attributes_mental.wits", "skills_physical.stealth", "werewolf_renown.cunning"])
  ]]
};
export const WOLF_GIFTS = {
  chase: item("Chasseur infatigable", "facet", "Pendant la Chasse sacrée, la Pureté permet d’ignorer des pénalités de fatigue.", {
    giftType: "wolf", gift: "Don de la Chasse", level: 1, cost: essence(1), duration: "1 jour"
  }),
  pack: item("Conscience de la meute", "facet", "Perçoit l’état et la direction des compagnons. La communication mentale coûte 1 Essence.", {
    giftType: "wolf", gift: "Don de la Meute", level: 1, cost: { value: 0, misc: "1 Essence pour la communication mentale" }
  }),
  shape: item("Chair de vif-argent", "facet", "Emprunte temporairement une caractéristique physique d’une autre forme.", {
    giftType: "wolf", gift: "Don du Changement", level: 1, cost: essence(1), duration: "1 scène"
  })
};

function discipline(name, line, level, cost, description, attributes = []) {
  return item(name, "discipline_power", description, { discipline: line, level, cost, dicePool: dicePool(attributes) });
}
export const DISCIPLINES = {
  auspex: ["disciplines_unique", [
    discipline("Instinct bestial", "Auspex", 1, "0, puis 1 Vitae par usage dans la scène", "Perçoit le danger ou la faiblesse.",
      ["attributes_mental.wits", "skills_social.empathy", "disciplines_unique.auspex"]),
    discipline("Perceptions extraordinaires", "Auspex", 2, "0, puis 1 Vitae par cible et scène", "Cherche une vérité cachée sur un sujet.",
      ["attributes_mental.intelligence", "skills_social.empathy", "disciplines_unique.auspex"]),
    discipline("Toucher de l’esprit", "Auspex", 3, "0", "Cherche les traces psychiques inscrites dans un objet ou un lieu.",
      ["attributes_mental.wits", "skills_mental.occult", "disciplines_unique.auspex"]),
    discipline("Ouvrir l’esprit", "Auspex", 4, "1 Vitae", "Explore les pensées de la cible."),
    discipline("Projection crépusculaire", "Auspex", 5, "2 Vitae", "Projette ses sens hors de son corps.",
      ["attributes_mental.intelligence", "skills_mental.occult", "disciplines_unique.auspex"])
  ]],
  dominate: ["disciplines_unique", [
    discipline("Hypnose", "Dominate", 1, "0", "Implante un ordre bref dans l’esprit d’une cible.", ["attributes_mental.intelligence", "skills_social.expression", "disciplines_unique.dominate"]),
    discipline("Édit de fer", "Dominate", 2, "1 Vitae, sauf Vinculum", "Étend la complexité des ordres par l’hypnose."),
    discipline("Ordre dormant", "Dominate", 3, "Selon le pouvoir combiné", "Associe l’ordre à un déclencheur futur.", ["attributes_mental.intelligence", "skills_social.subterfuge", "disciplines_unique.dominate"]),
    discipline("Esprit trompeur", "Dominate", 4, "2 Vitae", "Manipule la mémoire de la cible."),
    discipline("Possession", "Dominate", 5, "1 Vitae et 1 Volonté", "Prend le contrôle du corps de la victime.",
      ["attributes_mental.intelligence", "skills_social.intimidation"])
  ]],
  majesty: ["disciplines_unique", [
    discipline("Révérence", "Majesty", 1, "0", "Captive l’attention de ceux qui perçoivent le vampire."),
    discipline("Confident", "Majesty", 2, "0", "Incite quelqu’un à se confier.", ["attributes_social.presence", "skills_social.empathy"]),
    discipline("Regard obsédant", "Majesty", 3, "1 Vitae", "Approfondit la fixation d’une victime déjà charmée."),
    discipline("Loyauté", "Majesty", 4, "2 Vitae", "Renforce la loyauté et la dévotion de la cible."),
    discipline("Idole", "Majesty", 5, "2 Vitae et 1 Volonté", "Étend l’influence de la Majesté sur une foule.")
  ]],
  obfuscate: ["disciplines_common", [
    discipline("Quidam", "Obfuscate", 1, "0", "Glisse dans l’anonymat et échappe à l’attention ordinaire."),
    discipline("Toucher de l’ombre", "Obfuscate", 2, "1 Vitae", "Dissimule un objet au regard.", ["attributes_mental.wits", "skills_physical.larceny", "disciplines_common.obfuscate"]),
    discipline("Manteau de nuit", "Obfuscate", 3, "1 Vitae", "Échappe aux sens ordinaires tant que la dissimulation est maintenue."),
    discipline("Étranger familier", "Obfuscate", 4, "2 Vitae", "Revêt une apparence familière aux témoins."),
    discipline("Oubliette", "Obfuscate", 5, "3–9 Vitae et 1 Volonté", "Dissimule un lieu aux sens ordinaires.")
  ]],
  animalism: ["disciplines_common", [
    discipline("Murmures sauvages", "Animalism", 1, "0", "Communique avec un animal et peut chercher à le commander.",
      ["attributes_social.manipulation", "skills_social.animalKen", "disciplines_common.animalism"]),
    discipline("Éveiller le familier", "Animalism", 2, "1 Vitae", "Crée un lien temporaire avec un animal."),
    discipline("Convoquer la chasse", "Animalism", 3, "2 Vitae", "Appelle des animaux à la chasse."),
    discipline("Infection sauvage", "Animalism", 4, "2 Vitae", "Déchaîne une réaction bestiale dans les conditions du pouvoir."),
    discipline("Maître des lieux", "Animalism", 5, "3–9 Vitae et 1 Volonté", "Marque un territoire avec sa Vitae.")
  ]],
  nightmare: ["disciplines_unique", [
    discipline("Présence terrifiante", "Nightmare", 1, "0", "Rend la présence du vampire inquiétante."),
    discipline("Visage bestial", "Nightmare", 2, "1 Vitae", "Expose le visage de la Bête."),
    discipline("Grande illusion", "Nightmare", 3, "2 Vitae", "Façonne une illusion terrifiante."),
    discipline("Cauchemar éveillé", "Nightmare", 4, "1 Vitae", "Donne une présence immédiate aux peurs de la cible."),
    discipline("Terreur mortelle", "Nightmare", 5, "1 Vitae et 1 Volonté", "Fait surgir une vision terrifiante.",
      ["attributes_social.presence", "skills_social.intimidation", "disciplines_unique.nightmare"])
  ]],
  protean: ["disciplines_unique", [
    discipline("Tombe invisible", "Protean", 1, "Selon le matériau", "Se réfugie dans la matière qui l’entoure."),
    discipline("Aspect du prédateur", "Protean", 2, "1 Vitae", "Développe des traits prédateurs."),
    discipline("Peau de bête", "Protean", 3, "2 Vitae", "Adopte une forme animale compatible."),
    discipline("Aspect surnaturel", "Protean", 4, "1 Vitae", "Manifeste une propriété physique surnaturelle."),
    discipline("Miasme primal", "Protean", 5, "3 Vitae", "Change son corps en nuage de fumée vorace.")
  ]],
  celerity: ["disciplines_common", [discipline("Célérité", "Celerity", 1, "0 ou 1 Vitae par effet actif", "Accélération et réflexes surnaturels.")]],
  resilience: ["disciplines_common", [discipline("Résilience", "Resilience", 1, "0 ou 1 Vitae par effet actif", "Permet au corps vampirique d’encaisser davantage.")]],
  vigor: ["disciplines_common", [discipline("Puissance", "Vigor", 1, "0 ou 1 Vitae par effet actif", "Augmente la force et l’impact physique.")]]
};

function spell(name, arcanum, level, practice, description, withstand = "", primaryFactor = "Potency") {
  return item(name, "spell", description, { arcanum, level, practice, primaryFactor, withstand });
}
export const SPELLS = {
  death: [spell("Regard médico-légal", "death", 1, "Knowing", "Détermine l’état d’un cadavre et les circonstances de son décès.")],
  forces: [
    spell("Influencer l’électricité", "forces", 1, "Compelling", "Fait fonctionner ou arrête un appareil déjà alimenté.", "", "Duration"),
    spell("Coup cinétique", "forces", 2, "Ruling", "Concentre l’impact d’une attaque contondante pour produire des blessures perforantes.", "", "Duration")
  ],
  life: [spell("Raccommoder", "life", 3, "Perfecting", "Restaure des blessures que le corps pourrait guérir naturellement.")],
  matter: [spell("Trouver l’équilibre", "matter", 2, "Ruling", "Ajuste la densité et l’équilibre d’un outil pour en améliorer le maniement.", "", "Duration")],
  time: [
    spell("Postcognition", "time", 1, "Unveiling", "Observe un événement passé autour d’un sujet."),
    spell("Bouclier de Chronos", "time", 2, "Veiling", "Protège le sujet contre l’observation temporelle.", "", "Duration")
  ],
  fate: [spell("Geste de protection", "fate", 2, "Shielding", "Protège le sujet contre des interventions surnaturelles sur son destin.", "", "Duration")],
  mind: [
    spell("Mémoire parfaite", "mind", 1, "Unveiling", "Retrouve avec exactitude des détails de son propre passé."),
    spell("Domination psychique", "mind", 2, "Ruling", "Transmet un ordre par lien mental.", "Résolution")
  ],
  space: [spell("Voiler la sympathie", "space", 2, "Veiling", "Dissimule une connexion sympathique.", "Sympathie", "Duration")],
  prime: [spell("Voile Supernel", "prime", 2, "Veiling", "Masque une signature magique à la perception surnaturelle.", "", "Duration")]
};

// These spells are reserved for the themed archetypes. Descriptions and rule
// details are loaded from the compendium during creation.
export const SPECIALTY_SPELLS = [
  spell("Invocation de fantôme", "death", 3, "Perfecting", "Appelle un fantôme dans les conditions du sort.", "Rang", "Duration"),
  spell("Marques de l’âme", "death", 1, "Unveiling", "Révèle des marques sur l’âme du sujet.", "Résolution"),
  spell("Bouclier spectral", "death", 2, "Shielding", "Protège contre les effets des fantômes."),
  spell("Blesser un fantôme", "death", 3, "Fraying", "Inflige des blessures à un fantôme."),
  spell("Sculpture d’ombres", "death", 1, "Compelling", "Remodèle les ombres d’un lieu.", "", "Duration"),
  spell("Artisanat d’ombre", "death", 3, "Weaving", "Fabrique des objets avec de l’ombre.", "", "Duration"),
  spell("Détecter une substance", "matter", 1, "Unveiling", "Localise un matériau identifié.", "", "Duration"),
  spell("Modifier l’intégrité", "matter", 3, "Fraying or Perfecting", "Modifie la résistance d’un objet.", "Durability"),
  spell("Timing parfait", "time", 1, "Unveiling", "Révèle le bon moment pour agir.", "", "Duration"),
  spell("Flux quantique", "fate", 1, "Compelling", "Influence des événements mineurs liés au hasard.", "", "Duration"),
  spell("Lire les profondeurs", "mind", 3, "Weaving", "Explore le subconscient d’une personne.", "Résolution"),
  spell("Impulsion émotionnelle", "mind", 2, "Ruling", "Infléchit une émotion.", "Calme"),
  spell("Correspondance", "space", 1, "Knowing", "Éclaire un lien sympathique."),
  spell("Co-localisation", "space", 3, "Fraying", "Fait se recouvrir des espaces.", "", "Duration"),
  spell("Vision Supernelle", "prime", 1, "Unveiling", "Examine une magie à l’œuvre."),
  spell("Dissipation Supernelle", "prime", 4, "Unraveling", "Dissipe un sort sous les conditions prévues."),
  spell("Connaître l’esprit", "spirit", 1, "Knowing", "Identifie les traits d’un esprit.", "Rang"),
  spell("Toucher de gaze", "spirit", 2, "Ruling", "Autorise une interaction spirituelle.", "", "Duration"),
  spell("Marche dans l’Ombre", "spirit", 2, "Veiling", "Facilite une traversée discrète dans l’Ombre.", "", "Duration"),
  spell("Purger la maladie", "life", 2, "Ruling", "Aide le sujet à se libérer d’une maladie.")
];

function embed(name, category, attributes, description, action = "Instant", withstand = "") {
  return item(name, "embed", description, { category, action, withstand, dicePool: dicePool(attributes, "", true) });
}
const manipulation = "attributes_social.manipulation";
const wits = "attributes_mental.wits";
const primum = "demon_traits.primum";
export const EMBEDS = {
  interference: embed("Interférence", "Terrestrial", [manipulation, "skills_social.subterfuge"], "Donne un répit après l’exposition d’une Couverture."),
  alibi: embed("Alibi", "Terrestrial", [manipulation, "skills_physical.stealth"], "Fait apparaître une Couverture à un autre endroit, sans déplacer le démon."),
  hesitation: embed("Hésitation", "Cacophonic", [manipulation, "skills_social.intimidation"], "Provoque un temps d’arrêt avant les premières actions.", "Reflexive", "Résolution"),
  special: embed("Une personne spéciale", "Cacophonic", [wits, "skills_social.empathy"], "Repère la personne d’un groupe qui correspond au critère recherché."),
  mercury: embed("Mercure en rétrograde", "Vocal", [manipulation, "skills_social.subterfuge"], "Provoque des malentendus dans une conversation.", "Instant", "Astuce la plus élevée"),
  ockham: embed("Rasoir d’Ockham", "Terrestrial", [manipulation, "skills_social.persuasion"], "Favorise une explication plausible et simple face aux témoins."),
  recover: embed("En convalescence", "Cacophonic", [wits, "skills_mental.medicine"], "Infléchit l’entropie pour favoriser un rétablissement."),
  transfer: embed("Transposer les conséquences", "Terrestrial", [manipulation, "skills_mental.occult"], "Déplace sur une nouvelle cible une conséquence de la scène.", "Instant", "Selon la conséquence"),
  tools: embed("Les bons outils", "Instrumental", [wits, "skills_mental.crafts"], "Transforme les moyens à disposition en outils adaptés."),
  sabotage: embed("Outils inopérants", "Instrumental", [manipulation, "skills_mental.crafts"], "Empêche un outil de remplir sa fonction."),
  smalltalk: embed("Conversation banale", "Terrestrial", [manipulation, "skills_social.socialize"], "Utilise la banalité d’une conversation pour masquer ses enjeux."),
  message: embed("Message spécial", "Vocal", [manipulation, "skills_social.expression"], "Transmet un message dans les circonstances prévues par l’Encodage.")
};
export const EXPLOITS = {
  scapegoat: {
    requires: ["mercury", "special"],
    power: item("Bouc émissaire", "exploit", "Dirige l’hostilité ambiante contre une cible humaine.", {
      cost: 1, dicePool: dicePool(["attributes_mental.intelligence", "skills_social.intimidation", primum])
    })
  },
  break: {
    requires: ["recover", "transfer"],
    power: item("Briser en cas d’urgence", "exploit", "Brise un objet pour transférer son énergie à un organisme blessé.", {
      cost: 1, dicePool: dicePool(["attributes_physical.strength", "skills_mental.medicine", primum])
    })
  },
  reality: {
    requires: ["hesitation", "ockham"],
    power: item("Imposer la réalité", "exploit", "Ferme localement l’accès à une alimentation en Éther.", {
      cost: 3, dicePool: dicePool(["attributes_social.presence", "skills_mental.academics", primum])
    })
  }
};
export const DEMON_FORMS = {
  blade: item("Lame de main", "formAbility", "Invoque une lame qui remplace une main. Arme 4L, Initiative −3."),
  mind: item("Lecture de pensées", "formAbility", "Lit les pensées immédiates d’une cible visible. Astuce + Persuasion + Primum contre Résolution + Primum.",
    { dicePool: dicePool([wits, "skills_social.persuasion", primum], "Contre Résolution + Primum") }),
  voice: item("Voix de l’ange", "formAbility", "Émet des signaux électroniques et peut produire une décharge acoustique.")
};

const ephemeralPool = ["eph_physical.power", "eph_social.finesse"];
function numen(name, cost, effect, pool = ephemeralPool, extra = {}) {
  return item(name, "numen", `${cost} ${effect}`, { dicePool: dicePool(pool), ...extra });
}
export const NUMINA = {
  seek: numen("Recherche", "0 ou 1 Essence.", "Détecte un ancrage, une Infrastructure ou une résonance pertinente.", ["eph_social.finesse"], { reaching: true }),
  guide: numen("Guide", "Voir le livre.", "Repère le chemin le plus rapide vers un lieu, même si ce chemin présente des dangers.", []),
  awe: numen("Effroi", "3 Essence.", "Projette la peur sur ceux qui perçoivent l’entité."),
  illusion: numen("Hallucination", "1 Essence.", "Altère les perceptions d’une cible. Opposition par Astuce + Sang-froid + Tolérance surnaturelle."),
  telekinesis: numen("Télékinésie", "1 Essence.", "Manipule un objet à distance sans gestes précis.", ephemeralPool, { reaching: true }),
  blast: numen("Décharge", "2 Essence par +1L facultatif.", "Attaque à distance, portée égale à dix fois la Puissance. Bonus maximal égal au Rang."),
  heal: numen("Régénération", "1 Essence.", "Restaure du Corpus contondant ou létal.", []),
  drain: numen("Ponction", "Voir le livre.", "Prélève de l’Essence par contact sur une cible adaptée."),
  omen: numen("Transe de présage", "1 Essence.", "Entre en transe pour obtenir un aperçu du futur.", []),
  fire: numen("Allume-feu", "Voir le livre.", "Enflamme une cible matérielle adéquate."),
  aggressive: item("Mème agressif", "numen", "Propage une idée ou une impulsion au sein d’un groupe."),
  aura: item("Aura émotionnelle", "numen", "Projette une émotion sur les personnes présentes."),
  fate: item("Sens du Destin", "numen", "Perçoit des éléments liés au destin d’une cible."),
  innocuous: item("Anodin", "numen", "Passe inaperçu dans les circonstances indiquées par le pouvoir."),
  spanner: item("Grain de sable", "numen", "Perturbe le fonctionnement d’un dispositif."),
  rapture: item("Extase", "numen", "Provoque un état d’extase."),
  speed: item("Vitesse", "numen", "Accroît la vitesse de déplacement de l’entité."),
  sign: item("Signe", "numen", "Produit un signe perceptible."),
  stalwart: item("Inébranlable", "numen", "Renforce la résistance de l’entité."),
  decay: item("Déclin entropique", "numen", "Dégrade la matière ciblée."),
  dement: item("Démence", "numen", "Perturbe l’état mental de la cible.")
};
export const MANIFESTATIONS = [
  item("Forme de Crépuscule", "manifestation", "L’entité existe dans le Crépuscule et suit les règles d’interaction de cette forme."),
  item("Matérialisation", "manifestation", "Coûte 3 Essence et exige la Condition Open.")
];
export const SPECIALTY_MANIFESTATIONS = {
  image: item("Image", "manifestation", "Rend visible une Forme de Crépuscule sous les conditions de l’effet."),
  fetter: item("Liaison", "manifestation", "Attache l’entité à un support adapté."),
  possess: item("Possession", "manifestation", "Prend temporairement le contrôle d’un hôte compatible.")
};
export const DREAD = {
  claws: item("Armes naturelles", "dreadPower", "Griffes ou crocs. Le modificateur de dégâts est déjà sur l’attaque du profil."),
  eye: item("Œil espion", "dreadPower", "Surveille une cible par des relais liés à son domaine."),
  maze: item("Labyrinthe", "dreadPower", "Son domaine dévie les intrus. Préparer une issue que les PJ peuvent découvrir."),
  entrance: item("Entrée surprise", "dreadPower", "Dépense 1 Volonté pour faire apparaître l’horreur de façon inattendue."),
  chameleon: item("Horreur caméléon", "dreadPower", "Se dissimule en se confondant avec le milieu."),
  home: item("Terrain familier", "dreadPower", "Tire avantage de son territoire."),
  senses: item("Sens du chasseur", "dreadPower", "Affûte la perception d’une catégorie de proies."),
  gaze: item("Regard hypnotique", "dreadPower", "Retient l’attention d’une proie par le regard."),
  shock: item("Sursaut horrifique", "dreadPower", "Revient à l’action après un choc apparent."),
  mist: item("Forme de brume", "dreadPower", "Adopte une forme vaporeuse."),
  miracle: item("Miracle", "dreadPower", "Accorde un souhait avec la contrepartie prévue."),
  snare: item("Entrave", "dreadPower", "Retient les proies dans une zone entravée."),
  skin: item("Voleur de peau", "dreadPower", "Endosse l’apparence de sa victime."),
  poison: item("Toxique", "dreadPower", "Expose les victimes à un poison."),
  wall: item("Marche aux murs", "dreadPower", "Se déplace sur les murs et les plafonds."),
  fire: item("Élémentaire de feu", "dreadPower", "Utilise les propriétés de sa nature ardente."),
  unbreakable: item("Indestructible", "dreadPower", "Résiste aux attaques qui le mettraient hors d’état d’agir."),
  beasts: item("Maître des bêtes", "dreadPower", "Dirige des animaux liés à son domaine.")
};
