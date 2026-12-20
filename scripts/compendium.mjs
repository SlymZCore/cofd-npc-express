const PACK_MODULE = "cofd-wtf-fr-compendia";
const NPC_MODULE = "cofd-npc-express";
const PACK_IDS = ["cofd-book", "wtf-book", "hurt-locker-book", "vtr-book", "mta-book", "dtd-book"];
const flagPath = `flags.${PACK_MODULE}.key`;
const getKey = entry => entry.flags?.[PACK_MODULE]?.key;

const keys = {
  Contacts: "cofd-merit-contacts",
  "Sens de l’orientation": "cofd-merit-direction-sense",
  "Sens du danger": "cofd-merit-danger-sense",
  "Mémoire eidétique": "cofd-merit-eidetic-memory",
  "Réflexes rapides": "cofd-merit-fast-reflexes",
  "Vif à la course": "cofd-merit-fleet-of-foot",
  "Endurance de fer": "cofd-merit-iron-stamina",
  Ressources: "cofd-merit-resources",
  "Lieu sûr": "cofd-merit-safe-place",
  "Bon sens": "cofd-merit-common-sense",
  Monture: "wtf-tell-horse",
  "Yeux perçants": "wtf-tell-piercing-eyes",
  "Chair de loup": "wtf-tell-a-wolfs-meat",
  "Doigts habiles": "wtf-tell-clever-fingers",
  "Gilet balistique": "armor-kevlar-vest",
  "Pistolet compact": "firearm-light-pistol",
  "Couteau utilitaire": "melee-knife",
  Résilience: "vtr-discipline-resilience-resilience",
  Quidam: "vtr-discipline-occultation-quidam",
  Puissance: "vtr-discipline-puissance-puissance",
  Célérité: "vtr-discipline-celerite-celerite",
  "Sentir sous la surface": "wtf-facet-scent-beneath-the-surface",
  "Conscience de la meute": "wtf-facet-pack-awareness",
  "Serment contraignant": "wtf-facet-binding-oath",
  "Chasseur rusé": "wtf-facet-sly-hunter",
  Éviscérer: "wtf-facet-eviscerate",
  "Chasseur infatigable": "wtf-facet-tireless-hunter",
  "S’éclipser": "wtf-facet-slip-away",
  "Instinct meurtrier": "wtf-facet-killer-instinct",
  "Peau du guerrier": "wtf-facet-warriors-hide",
  "Chasseur aux mains sanglantes": "wtf-facet-bloody-handed-hunter",
  "Hurlement de guerre": "wtf-facet-war-howl",
  "Voix de gloire": "wtf-facet-voice-of-glory",
  "Chasseur de rêves": "wtf-facet-dream-hunter",
  "Chair de vif-argent": "wtf-facet-quicksilver-flesh",
  "Regard de l’Ombre": "wtf-facet-shadow-gaze",
  "Murmures des esprits": "wtf-facet-spirit-whispers",
  "Chasseur de l’Ombre": "wtf-facet-shadow-hunter",
  Hypnose: "vtr-discipline-domination-hypnose",
  "Édit de fer": "vtr-discipline-domination-edit-de-fer",
  "Ordre dormant": "vtr-discipline-domination-ordre-dormant",
  "Instinct bestial": "vtr-discipline-auspex-instinct-bestial",
  "Perceptions extraordinaires": "vtr-discipline-auspex-perceptions-extraordinaires",
  "Toucher de l’esprit": "vtr-discipline-auspex-toucher-de-lesprit",
  "Toucher de l’ombre": "vtr-discipline-occultation-toucher-de-lombre",
  "Murmures sauvages": "vtr-discipline-animalisme-murmures-sauvages",
  "Manteau de nuit": "vtr-discipline-occultation-manteau-de-nuit",
  Révérence: "vtr-discipline-majeste-reverence",
  Confident: "vtr-discipline-majeste-confident",
  "Mémoire parfaite": "mta-spell-mind-perfect-recall",
  "Domination psychique": "mta-spell-mind-psychic-domination",
  "Voiler la sympathie": "mta-spell-space-veil-sympathy",
  Postcognition: "mta-spell-time-postcognition",
  "Bouclier de Chronos": "mta-spell-time-shield-of-chronos",
  "Geste de protection": "mta-spell-fate-warding-gesture",
  "Influencer l’électricité": "mta-spell-forces-influence-electricity",
  "Coup cinétique": "mta-spell-forces-kinetic-blow",
  "Voile Supernel": "mta-spell-prime-supernal-veil",
  "Regard médico-légal": "mta-spell-death-forensic-gaze",
  "Trouver l’équilibre": "mta-spell-matter-find-the-balance",
  Raccommoder: "mta-spell-life-knit",
  Interférence: "dtd-embed-interference",
  "Rasoir d’Ockham": "dtd-embed-rasoir-d-ockham",
  "Lecture de pensées": "dtd-form-lecture-de-pensees",
  "Mercure en rétrograde": "dtd-embed-mercure-en-retrograde",
  "Une personne spéciale": "dtd-embed-une-personne-speciale",
  "Bouc émissaire": "dtd-exploit-bouc-emissaire",
  Alibi: "dtd-embed-alibi",
  "Voix de l’ange": "dtd-form-voix-de-l-ange",
  Hésitation: "dtd-embed-hesitation",
  "Lame de main": "dtd-form-lame-de-main",
  "Imposer la réalité": "dtd-exploit-imposer-la-realite",
  "En convalescence": "dtd-embed-en-convalescence",
  "Transposer les conséquences": "dtd-embed-transposer-les-consequences",
  "Briser en cas d’urgence": "dtd-exploit-briser-en-cas-d-urgence",
  "Forme de Crépuscule": "cofd-manifest-twilight-form",
  Matérialisation: "cofd-manifest-materialize",
  Hallucination: "cofd-numen-hallucination",
  Effroi: "cofd-numen-awe",
  "Transe de présage": "cofd-numen-omen-trance",
  Recherche: "cofd-numen-seek",
  Guide: "cofd-numen-pathfinder",
  Télékinésie: "cofd-numen-telekinesis",
  Décharge: "cofd-numen-blast",
  Régénération: "cofd-numen-regenerate",
  Ponction: "cofd-numen-drain",
  "Allume-feu": "cofd-numen-firestarter",
  "Œil espion": "cofd-dread-eye-spy",
  "Entrée surprise": "cofd-dread-surprise-entrance",
  Labyrinthe: "cofd-dread-maze",
  "Armes naturelles": "cofd-dread-natural-weapons",
  "Ouvrir l’esprit": "vtr-discipline-auspex-ouvrir-lesprit",
  "Esprit trompeur": "vtr-discipline-domination-esprit-trompeur",
  "Regard obsédant": "vtr-discipline-majeste-regard-obsedant",
  Loyauté: "vtr-discipline-majeste-loyaute",
  "Étranger familier": "vtr-discipline-occultation-etranger-familier",
  "Éveiller le familier": "vtr-discipline-animalisme-eveiller-le-familier",
  "Convoquer la chasse": "vtr-discipline-animalisme-convoquer-la-chasse",
  "Infection sauvage": "vtr-discipline-animalisme-infection-sauvage",
  "Présence terrifiante": "vtr-discipline-cauchemar-presence-terrifiante",
  "Visage bestial": "vtr-discipline-cauchemar-visage-bestial",
  "Grande illusion": "vtr-discipline-cauchemar-grande-illusion",
  "Cauchemar éveillé": "vtr-discipline-cauchemar-cauchemar-eveille",
  "Tombe invisible": "vtr-discipline-proteisme-tombe-invisible",
  "Aspect du prédateur": "vtr-discipline-proteisme-aspect-du-predateur",
  "Peau de bête": "vtr-discipline-proteisme-peau-de-bete",
  "Aspect surnaturel": "vtr-discipline-proteisme-aspect-surnaturel",
  "Invocation de fantôme": "mta-spell-death-ghost-summons",
  "Marques de l’âme": "mta-spell-death-soul-marks",
  "Bouclier spectral": "mta-spell-death-ghost-shield",
  "Blesser un fantôme": "mta-spell-death-damage-ghost",
  "Sculpture d’ombres": "mta-spell-death-shadow-sculpting",
  "Artisanat d’ombre": "mta-spell-death-shadow-crafting",
  "Détecter une substance": "mta-spell-matter-detect-substance",
  "Modifier l’intégrité": "mta-spell-matter-alter-integrity",
  "Timing parfait": "mta-spell-time-perfect-timing",
  "Flux quantique": "mta-spell-fate-quantum-flux",
  "Lire les profondeurs": "mta-spell-mind-read-the-depths",
  "Impulsion émotionnelle": "mta-spell-mind-emotional-urging",
  Correspondance: "mta-spell-space-correspondence",
  "Co-localisation": "mta-spell-space-co-location",
  "Vision Supernelle": "mta-spell-prime-supernal-vision",
  "Dissipation Supernelle": "mta-spell-prime-supernal-dispellation",
  "Connaître l’esprit": "mta-spell-spirit-know-spirit",
  "Toucher de gaze": "mta-spell-spirit-gossamer-touch",
  "Marche dans l’Ombre": "mta-spell-spirit-shadow-walk",
  "Purger la maladie": "mta-spell-life-purge-illness",
  "Les bons outils": "dtd-embed-les-bons-outils",
  "Outils inopérants": "dtd-embed-outils-inoperants",
  "Conversation banale": "dtd-embed-conversation-banale",
  "Message spécial": "dtd-embed-message-special",
  Image: "cofd-manifest-image",
  Liaison: "cofd-manifest-fetter",
  Possession: "cofd-manifest-possess",
  "Horreur caméléon": "cofd-dread-chameleon-horror",
  "Terrain familier": "cofd-dread-home-ground",
  "Sens du chasseur": "cofd-dread-hunters-senses",
  "Regard hypnotique": "cofd-dread-hypnotic-gaze",
  "Sursaut horrifique": "cofd-dread-jump-scare",
  "Forme de brume": "cofd-dread-mist-form",
  Miracle: "cofd-dread-miracle",
  Entrave: "cofd-dread-snare",
  "Voleur de peau": "cofd-dread-skin-taker",
  Toxique: "cofd-dread-toxic",
  "Marche aux murs": "cofd-dread-wall-climb",
  "Élémentaire de feu": "cofd-dread-fire-elemental",
  Indestructible: "cofd-dread-unbreakable",
  "Maître des bêtes": "cofd-dread-beastmaster",
  "Mème agressif": "cofd-numen-aggressive-meme",
  "Aura émotionnelle": "cofd-numen-emotional-aura",
  "Sens du Destin": "cofd-numen-fate-sense",
  Anodin: "cofd-numen-innocuous",
  "Grain de sable": "cofd-numen-left-handed-spanner",
  Extase: "cofd-numen-rapture",
  Vitesse: "cofd-numen-speed",
  Signe: "cofd-numen-sign",
  Inébranlable: "cofd-numen-stalwart",
  "Déclin entropique": "wtf-numen-entropic-decay",
  Démence: "cofd-numen-dement",
  "Mascarade de l’Ombre": "wtf-facet-shadow-masquerade",
  Panoptique: "wtf-facet-panopticon",
  "Boucherie": "wtf-facet-butchery",
  "Spasme cramoisi": "wtf-facet-crimson-spasm",
  "Hurlement aux mille gorges": "wtf-facet-thousand-throat-howl",
  "Fin de l’histoire": "wtf-facet-end-of-story",
  "Liens de parole et de promesse": "wtf-facet-ties-of-word-and-promise",
  "Liens de sang et d’os": "wtf-facet-ties-of-blood-and-bone",
  "Chasseur implacable": "wtf-facet-relentless-hunter",
  "Diviser pour régner": "wtf-facet-divide-and-conquer",
  Brèche: "wtf-facet-breach",
  "Maître des lieux": "vtr-discipline-animalisme-maitre-des-lieux",
  "Projection crépusculaire": "vtr-discipline-auspex-projection-crepusculaire",
  "Terreur mortelle": "vtr-discipline-cauchemar-terreur-mortelle",
  "discipline_power:Possession": "vtr-discipline-domination-possession",
  Idole: "vtr-discipline-majeste-idole",
  Oubliette: "vtr-discipline-occultation-oubliette",
  "Miasme primal": "vtr-discipline-proteisme-miasme-primal"
};
const localTypes = new Set(["general_dice_pool", "combat_dice_pool", "cover", "yantra"]);

export function sourceKey(item) {
  const source = item.flags?.[NPC_MODULE]?.sourceKey;
  if (source) return source;
  if (localTypes.has(item.type)) return null;
  if (item.type === "influence") return `wtf-influence-${item.system.rating}`;
  const typedName = `${item.type}:${item.name}`;
  if (Object.hasOwn(keys, typedName)) return keys[typedName];
  if (Object.hasOwn(keys, item.name)) return keys[item.name];
  throw new Error(`Référence de compendium manquante pour « ${item.name} ».`);
}

function actorItem(document, planned, actorSystem, api) {
  const entry = document.toObject();
  for (const key of ["_id", "_key", "_stats", "ownership", "folder", "sort"]) delete entry[key];
  if (entry.type !== planned.type) throw new Error(`Type de compendium inattendu pour « ${entry.name} ».`);
  api.auditItem(entry);
  if (planned.type === "spell" && planned.system.isPraxis) entry.system.isPraxis = true;
  if (planned.type === "dreadPower" && planned.system.nightmarePool) {
    entry.system.dicePool = { ...entry.system.dicePool, attributes: [], value: planned.system.nightmarePool };
  }
  if (planned.type === "merit") entry.system.rating = planned.system.rating;
  if (planned.type === "armor") entry.system.equipped = planned.system.equipped;
  if (planned.type === "influence") entry.name = planned.name;
  if (planned.type === "firearm") {
    const { capacity, cartridge } = entry.system;
    if (Number.isInteger(capacity) && capacity > 0) entry.system.magazine = {
      name: `Chargeur ${cartridge || entry.name}`, type: "ammo", system: { quantity: capacity, cartridge }
    };
  }
  const effects = api.configuredEffects(entry, actorSystem);
  if (effects) entry.system.effects = effects;
  entry.flags ??= {};
  entry.flags[NPC_MODULE] = { sourceUuid: document.uuid };
  return entry;
}

export async function resolveCompendiumItems(actor) {
  const api = game.modules.get(PACK_MODULE)?.api;
  if (!api?.auditItem || !api.configuredEffects) throw new Error("Activez la version auditée des Compendiums CofD FR.");
  await api.whenReady();
  const entries = actor.items.map(item => [sourceKey(item), item]);
  const wanted = new Set(entries.map(([key]) => key).filter(Boolean));
  if (!wanted.size) return actor.items;
  const packs = PACK_IDS.map(id => game.packs.get(`world.${id}`)).filter(Boolean);
  const results = await Promise.all(packs.map(async pack => [pack, await pack.getIndex({ fields: [flagPath] })]));
  const references = new Map();
  for (const [pack, index] of results) {
    for (const row of index) {
      const key = getKey(row);
      if (wanted.has(key) && !references.has(key)) references.set(key, [pack, row._id]);
    }
  }
  const missing = [...wanted].filter(key => !references.has(key));
  if (missing.length) throw new Error(`Synchronisez les compendiums CofD FR. Entrées manquantes : ${missing.join(", ")}.`);
  const documents = new Map(await Promise.all([...references].map(async ([key, [pack, id]]) => [key, await pack.getDocument(id)])));
  return entries.map(([key, planned]) => {
    if (!key) return planned;
    const document = documents.get(key);
    if (!document) throw new Error(`L’entrée « ${key} » est introuvable dans le compendium.`);
    return actorItem(document, planned, actor.system, api);
  });
}
