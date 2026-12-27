import { DEMON_SPECIALTIES, MAGE_SPECIALTIES, VAMPIRE_SPECIALTIES } from "./specialties.mjs";

const signs = { medium: "Monture", sight: "Yeux perçants", hands: "Doigts habiles", flesh: "Chair de loup" };
const services = { warden: "Gardes et intendants", runner: "Messagers et agents de liaison", fighter: "Exécutants", veil: "Agents d’influence et de discrétion" };
const hauntings = { apparition: "Apparitions", memory: "Échos et souvenirs", poltergeist: "Poltergeists", possession: "Possesseurs", guardian: "Gardiens d’ancrage", visions: "Visions et illusions" };
const missions = {
  guide: "Acheminement", seek: "Surveillance", omen: "Audit et présages", care: "Préservation",
  ward: "Garde", force: "Destruction", fire: "Destruction", machine: "Maintenance", visions: "Dissimulation",
  fear: "Interrogatoire", drain: "Répartition des ressources", chase: "Interception"
};
const nightmares = {
  stalker: "Traques", house: "Lieux impossibles", mimic: "Impostures", beast: "Prédateurs", hypnotist: "Emprises",
  swarm: "Nuées et essaims", toxic: "Contaminations", mist: "Brumes et ombres", miracle: "Marchés et tentations",
  crawler: "Pièges et entraves", flame: "Feu et chaleur", surprise: "Apparitions soudaines", immortal: "Menaces qui reviennent",
  cryptid: "Cryptides", legend: "Légendes urbaines"
};

const civilianGroups = {
  mortal: {
    "Commerce et services": "food-market night-bakery boarding-house laundry shopkeeper caretaker coffee-shop real-estate retail-store beauty-salon",
    "Transports et terrain": "waterfront subway night-bus campground courier driver ranger railway airport freight maritime",
    "Culture et médias": "public-library cinema community-radio local-newspaper reporter photographer restorer stagehand university theater-music publishing heritage",
    "Santé et entraide": "animal-shelter street-kitchen youth-center pharmacy funeral-home coroner paramedic reach-out hospital dental-care mental-care fire-rescue",
    "Institutions et sécurité": "civil-records lawyer officer security activist street-witness social-engineer justice defense finance public-office",
    "Artisanat et technique": "garage electrical-shop locksmith lab-analyst construction wood-metal engineering digital-craft",
    "Antagonistes et bas-fonds": "street-crime gang-crew drug-trade organized-crime black-market urban-predators",
    "Occulte et ésotérisme": "occult-seers occult-practitioners occult-fringe",
    "Nuit, charme et zones grises": "adult-work nightlife-clubs gambling-vice shady-professions"
  },
  hunter: {
    "Prédateurs et territoires": "drained-victims eaten-block werewolf-clues forest-calls blood-investigator cell-scout",
    "Hantises et anomalies": "returning-dead missed-time urban-locus strange-sleep occult-contamination gravewatch witchwatch",
    "Cultes et emprise": "believers psychic-compulsion old-pact red-market relic-custodian undercover interrogator tracker-informant",
    "Cellule et secours": "survivor-shelter witness-transport city-truce field-leader threshold-warden containment marksman trapwright field-doctor survivor-keeper driver-cell gear-chief treaty-hunter",
    "Infrastructures et disparitions": "blackout false-identities empty-homes infrastructure-patrol digital-tracer radio-watch"
  }
};
const civilianFamilies = Object.fromEntries(Object.entries(civilianGroups).map(([nature, groups]) =>
  [nature, Object.fromEntries(Object.entries(groups).flatMap(([group, ids]) => ids.split(" ").map(id => [id, group])))]));

export function natureFamily(nature, role, id) {
  const { variant } = role;
  switch (nature) {
    case "mortal":
    case "hunter": return civilianFamilies[nature][role.background ?? id];
    case "vampire": return VAMPIRE_SPECIALTIES[variant]?.[0];
    case "werewolf": return variant;
    case "mage": return MAGE_SPECIALTIES[variant]?.path[0];
    case "demon": return DEMON_SPECIALTIES[variant]?.[0];
    case "wolfblooded": return signs[variant];
    case "ghoul": return services[variant];
    case "ghost": return hauntings[variant];
    case "angel": return missions[variant];
    case "nightmare": return nightmares[variant];
    default: return undefined;
  }
}

export const GROUP_FIELD_LABELS = {
  mortal: "Milieu", hunter: "Dossier de la Veille",
  vampire: "Clan", werewolf: "Auspice", mage: "Voie", demon: "Incarnation", wolfblooded: "Signe",
  ghoul: "Service", ghost: "Type de hantise", angel: "Mission", nightmare: "Type de menace"
};
