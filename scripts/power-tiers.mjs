import { NATURES, TIERS } from "./archetypes.mjs";

const titles = {
  hunter: ["Recrue de la Veille", "Chasseur de cellule", "Chasseur aguerri", "Vétéran de la Veille",
    "Pilier de la Veille", "Légende de la Veille"],
  wolfblooded: ["Sang-de-Loup nouvellement marqué", "Proche de la meute", "Allié éprouvé",
    "Gardien de la parenté", "Pilier de la meute", "Figure de la lignée"],
  ghoul: ["Goule fraîchement liée", "Serviteur de confiance", "Goule de maison", "Lieutenant du maître",
    "Goule de longue date", "Goule séculaire"],
  vampire: ["Nouveau-né de l’Étreinte", "Nouveau-né de la cour", "Ancilla", "Ancilla influent",
    "Ancien", "Ancien de cour", "Ancien vénérable", "Ancien millénaire"],
  werewolf: ["Première Mue", "Jeune Uratha", "Chasseur de meute", "Vétéran de la Chasse",
    "Ancien Uratha", "Chasseur de renom", "Protecteur légendaire", "Légende de la Chasse"],
  mage: ["Disciple nouvellement éveillé", "Disciple de cabale", "Adepte émergent",
    "Adepte accompli", "Maître d’Arcane", "Maître chevronné", "Maître vénérable", "Maître de légende"],
  demon: ["Fraîchement Déchu", "Déchu sous couverture", "Déchu aguerri", "Vétéran de la Chute",
    "Ancien Déchu", "Déchu insaisissable", "Déchu d’un autre âge", "Déchu millénaire"],
  spirit: ["Hursih émergent (Hursihim)", "Hursih établi (Hursihim)", "Hursah (Hursihim)",
    "Ensih (Ensihim)", "Ensah (Ensihim)", "Dihir (Dihim)"],
  ghost: ["Écho du défunt", "Ombre ancrée", "Revenant", "Spectre", "Spectre majeur", "Hantise légendaire"],
  angel: ["Serviteur mineur", "Agent d’Infrastructure", "Émissaire confirmé", "Émissaire supérieur",
    "Haut émissaire", "Puissance de la Machine"],
  nightmare: ["Séide discret", "Séide menaçant", "Horde naissante", "Horde déchaînée",
    "Terreur solitaire", "Terreur solitaire légendaire"]
};

const rankTraits = {
  vampire: "Puissance du sang",
  werewolf: "Instinct primal",
  mage: "Gnose",
  demon: "Primum"
};
const rankedTiers = {
  extra: { ...TIERS.extra, rank: 1 },
  novice: { ...TIERS.novice, rank: 2 },
  trained: { ...TIERS.trained, rank: 3 },
  veteran: { ...TIERS.veteran, rank: 4 },
  elder: { ...TIERS.elder, rank: 5 },
  master: { rank: 6, attributes: 21, skills: 34, merits: 10, pools: [11, 9, 7], combat: 7, will: 5 },
  exalted: { rank: 7, attributes: 24, skills: 38, merits: 12, pools: [12, 10, 8], combat: 8, will: 5 },
  legend: { rank: 8, attributes: 27, skills: 43, merits: 14, pools: [13, 11, 9], combat: 9, will: 6 }
};
const entityNatures = ["spirit", "ghost", "angel"];
export const MOTE_TIER = "muthra";

export function hasRankedPower(nature) {
  return Object.hasOwn(rankTraits, nature);
}

export function tiersForNature(nature) {
  return hasRankedPower(nature) ? rankedTiers : TIERS;
}

export function powerOptionsFor(nature) {
  if (!Object.hasOwn(NATURES, nature)) return {};
  const options = nature === "spirit" ? { [MOTE_TIER]: "Muthra · Rang 0" } : {};
  for (const [index, [id, tier]] of Object.entries(tiersForNature(nature)).entries()) {
    const title = titles[nature]?.[index] ?? tier.label;
    const trait = rankTraits[nature];
    options[id] = trait ? `${title} · ${trait} ${tier.rank}`
      : entityNatures.includes(nature) ? `${title} · Rang ${tier.ephemeral}` : title;
  }
  return options;
}
