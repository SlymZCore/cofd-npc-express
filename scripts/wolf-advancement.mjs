import { item, dicePool } from "./catalog.mjs";
import { GIFT_REFERENCE } from "./gift-reference.mjs";
import { variedOrder } from "./variation.mjs";

const affinities = {
  Cahalith: ["Don de l’Inspiration", "Don du Savoir"],
  Elodoth: ["Don de l’Intuition", "Don de la Protection"],
  Irraka: ["Don de l’Évasion", "Don de la Furtivité"],
  Ithaeur: ["Don des Éléments", "Don du Façonnage"],
  Rahu: ["Don de la Dominance", "Don de la Force"]
};
const tribes = {
  social: ["Storm Lords", "honor", "Don de la Dominance"],
  investigation: ["Iron Masters", "cunning", "Don de la Technologie"],
  combat: ["Blood Talons", "glory", "Don de la Rage"],
  hunt: ["Hunters in Darkness", "purity", "Don de la Nature"],
  stealth: ["Iron Masters", "cunning", "Don de la Technologie"],
  occult: ["Bone Shadows", "wisdom", "Don de la Mort"],
  support: ["Bone Shadows", "wisdom", "Don de l’Intuition"]
};
const wolfGifts = {
  social: "Don de la Meute", investigation: "Don de la Chasse", combat: "Don de la Meute",
  hunt: "Don de la Chasse", stealth: "Don du Changement", occult: "Don du Changement", support: "Don de la Meute"
};
const scores = { cunning: 0, glory: 0, honor: 0, purity: 0, wisdom: 0 };

function referenceItem(key, name, type, system = {}) {
  return {
    ...item(name, type, "", system),
    flags: { "cofd-npc-express": { sourceKey: key } }
  };
}

export function wolfAdvancement(auspice, signature, role, rank, random) {
  const [tribe, tribeRenown, tribalGift] = tribes[role.family];
  const renown = { ...scores };
  renown[signature]++;
  renown[tribeRenown]++;
  const freeRenown = Object.keys(renown).find(key => !renown[key]);
  renown[freeRenown]++;
  renown[signature] = Math.max(renown[signature], Math.min(5, 1 + Math.floor(rank / 2)));
  if (rank >= 4) renown[tribeRenown] = Math.max(2, renown[tribeRenown]);
  if (rank >= 6) renown.wisdom = Math.max(1, renown.wisdom);
  const shadowGifts = [...new Set(rank >= 4 ? [...affinities[auspice], tribalGift] : affinities[auspice])];
  const skills = role.actions.map(action => action.skill);
  const facetScore = entry => entry[5].reduce((score, path) => score + (skills.includes(path.split(".")[1]) ? 4 : 0), 0)
    + renown[entry[3]];
  const eligible = gift => variedOrder(
    GIFT_REFERENCE.filter(entry => entry[2] === gift && renown[entry[3]] > 0 && entry[4] <= rank),
    random, facetScore, 3);
  const shadow = shadowGifts.flatMap(gift => eligible(gift).slice(0, rank >= 7 ? 3 : rank >= 4 ? 2 : 1));
  const wolf = eligible(wolfGifts[role.family]).slice(0, rank >= 6 ? 2 : rank >= 3 || renown[signature] === 1 ? 1 : 0);
  const facets = (entries, giftType) => entries.map(([key, name, gift, relevantRenown, cost, attributes]) =>
    referenceItem(key, name, "facet", { giftType, gift, relevantRenown, cost: { value: cost }, dicePool: dicePool(attributes) }));
  const powers = [...facets(shadow, "shadow"), ...facets(wolf, "wolf")];
  powers.push(referenceItem("wtf-rite-sacred-hunt", "Chasse sacrée", "werewolf_rite", { level: 2 }));
  return { tribe, renown, powers };
}
