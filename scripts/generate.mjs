import { NATURES, ATTRIBUTES, SKILLS, COMBAT, ALIASES } from "./archetypes.mjs";
import { hasRankedPower, MOTE_TIER, tiersForNature } from "./power-tiers.mjs";
import { NAME_ORIGINS, personName } from "./names.mjs";
import { archetypeFor } from "./nature-archetypes.mjs";
import { COMBAT_STYLES, MERIT_PREFERENCES, meritAffinity } from "./merit-selection.mjs";
import { wolfAdvancement } from "./wolf-advancement.mjs";
import { SPELL_REFERENCE } from "./spell-reference.mjs";
import { variedOrder } from "./variation.mjs";
import { item, MERITS, KIT, WOLF_MOONS, DISCIPLINES, SPELLS, SPECIALTY_SPELLS, EMBEDS, EXPLOITS, NUMINA, MANIFESTATIONS, SPECIALTY_MANIFESTATIONS, DREAD } from "./catalog.mjs";
import { VAMPIRE_SPECIALTIES, GHOUL_SPECIALTIES, MAGE_SPECIALTIES, DEMON_SPECIALTIES, ENTITY_SPECIALTIES, NIGHTMARE_SPECIALTIES } from "./specialties.mjs";

export const ID = "cofd-npc-express";
const fields = Object.fromEntries([...Object.entries(ATTRIBUTES).flatMap(([group, names]) =>
  names.map(name => [name, `attributes_${group}`])), ...Object.entries(SKILLS).flatMap(([group, names]) =>
  names.map(name => [name, `skills_${group}`]))]);
const attributeNames = Object.values(ATTRIBUTES).flat();
const skillNames = Object.values(SKILLS).flat();
const ephemeral = ["ghost", "spirit", "angel"];
const standardPowerReserve = [10, 11, 12, 13, 15, 20, 25, 30, 50, 75];
const demonAether = [10, 11, 12, 13, 14, 15, 20, 30, 50, 100];
export const ICONS = {
  mortal: "icons/svg/mystery-man.svg", hunter: "icons/svg/target.svg", wolfblooded: "icons/svg/pawprint.svg",
  ghoul: "icons/svg/blood.svg", vampire: "icons/svg/blood.svg", werewolf: "icons/svg/pawprint.svg",
  mage: "icons/svg/book.svg", demon: "icons/svg/hazard.svg", spirit: "icons/svg/aura.svg",
  ghost: "icons/svg/terror.svg", angel: "icons/svg/light.svg", nightmare: "icons/svg/terror.svg"
};
const makeTrait = value => ({ value });
const defenseSkill = "athletics";
const statPath = name => `${fields[name]}.${name}`;
const intactHealth = max => ({ max, value: max, lethal: max, aggravated: max });
const spellByName = new Map([...Object.values(SPELLS).flat(), ...SPECIALTY_SPELLS].map(spell => [spell.name, spell]));
const skillGroup = name => fields[name];

function randomSource(seed) {
  let state = Math.imul(seed ^ (seed >>> 16), 0x7feb352d) >>> 0;
  state = Math.imul(state ^ (state >>> 15), 0x846ca68b) >>> 0;
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function pick(list, random) {
  return list[Math.floor(random() * list.length)];
}

function attributeEffect(name, value) {
  return { effectsActive: true, effects: [{ name, value, overFive: true }] };
}

function referencedPower(reference, name, type, system = {}) {
  return { ...item(name, type, "", system), flags: { [ID]: { sourceKey: reference } } };
}

function selectMerits(role, tier, traits, socialSource, nature, random) {
  let remaining = tier.merits;
  const result = [];
  let styleSelected = false;
  const preferences = MERIT_PREFERENCES.flatMap(([key, name, reference, levels, skills, requires, any, requiredNature, pack = "cofd-merit"]) => {
    if (requiredNature && requiredNature !== nature) return [];
    const action = role.actions.findIndex(entry => skills.includes(entry.skill));
    const affinity = meritAffinity(key, role);
    if (action < 0 || affinity < 0) return [];
    return [{ key, name, reference: `${pack}-${reference}`, levels, requires, any,
      score: 9 - action * 2 + affinity }];
  });
  const candidates = variedOrder([...preferences, ...role.merits.map((key, index) =>
    ({ key, ...MERITS[key], score: 6 - index }))], random, merit => merit.score, 4);
  for (const merit of candidates) {
    const { key } = merit;
    const style = COMBAT_STYLES.has(key);
    if (style && styleSelected) continue;
    if (merit.requires && !Object.entries(merit.requires).every(([trait, minimum]) => traits[trait] >= minimum)) continue;
    if (merit.any && !Object.entries(merit.any).some(([trait, minimum]) => traits[trait] >= minimum)) continue;
    const target = key === "relentless" ? Math.min(5, Math.ceil(tier.rank / 2))
      : key === "contacts" || key === "resources" || key === "safe" ? Math.min(5, Math.max(1, tier.will)) : tier.will >= 4 ? 2 : 1;
    const rating = merit.levels.length === 1 ? merit.levels[0] : merit.levels.filter(level => level <= Math.min(target, remaining)).at(-1);
    if (!rating || rating > remaining) continue;
    remaining -= rating;
    styleSelected ||= style;
    const detail = key === "contacts" ? ` Domaine principal : ${socialSource}.` : "";
    const effects = key === "fleet" ? attributeEffect("derivedTraits.speed", rating) :
      key === "reflex" ? attributeEffect("derivedTraits.initiativeMod", rating) : {};
    const planned = item(merit.name, "merit", (merit.note ?? "") + detail, {
      rating, ...effects,
      ...(key === "stamina" ? { effectsActive: true, specialEffects: ["reducedWoundPenalty"] } : {})
    });
    if (merit.reference) planned.flags = { [ID]: { sourceKey: merit.reference } };
    result.push(planned);
  }
  return result;
}

function allocate(role, tier, tierIndex, cap, powers, priority, random) {
  const values = Object.fromEntries([...attributeNames.map(name => [name, 1]), ...skillNames.map(name => [name, 0])]);
  // The target pair is filled before the NPC's background and supernatural skills.
  const available = { attribute: tier.attributes, skill: tier.skills };
  const mainSkills = skillGroup(role.actions[0].skill);
  const mainBudget = Math.round(tier.skills * 0.55);
  const skillBudget = { main: mainBudget, other: tier.skills - mainBudget };
  const weights = Object.fromEntries(Object.keys(values).map(name => [name, attributeNames.includes(name) ? 0.8 : 0]));
  const goals = role.actions.map((action, index) => ({ ...action, target: Math.min(cap * 2, tier.pools[index]) }));
  const combat = { ...COMBAT[role.combat], target: Math.min(cap * 2, role.family === "combat" ? tier.pools[1] : tier.combat) };
  const bucket = name => skillGroup(name) === mainSkills ? "main" : "other";
  const canBuy = (name, kind) => available[kind] > 0 && values[name] < cap &&
    (kind !== "skill" || skillBudget[bucket(name)] > 0);
  const buy = (name, kind) => {
    if (!canBuy(name, kind)) return false;
    values[name]++;
    available[kind]--;
    if (kind === "skill") skillBudget[bucket(name)]--;
    return true;
  };
  if (priority) buy(priority, "attribute");
  if (tierIndex >= 1) {
    buy("stamina", "attribute");
    buy("composure", "attribute");
  }
  if (tierIndex >= 2 && role.family === "combat") {
    buy("dexterity", "attribute");
    buy("wits", "attribute");
    buy(defenseSkill, "skill");
    buy(defenseSkill, "skill");
  }
  const allGoals = [...goals, combat];
  for (const [index, goal] of allGoals.entries()) {
    weights[goal.attribute] += [6, 4, 3, 1][index];
    weights[goal.skill] += [6, 4, 3, 1][index];
    while (values[goal.attribute] + values[goal.skill] < goal.target) {
      const preferSkill = values[goal.skill] < 2 || values[goal.skill] + 1 < values[goal.attribute];
      const bought = preferSkill ? buy(goal.skill, "skill") || buy(goal.attribute, "attribute")
        : buy(goal.attribute, "attribute") || buy(goal.skill, "skill");
      if (!bought) break;
    }
  }
  const powerSkills = [...new Set(powers.flatMap(power =>
    (power.system.dicePool?.attributes ?? []).filter(path => path.startsWith("skills_")).map(path => path.split(".")[1])))];
  for (const skill of powerSkills) {
    if (values[skill] === undefined) continue;
    weights[skill] += 2;
    if (tierIndex >= 2 && !values[skill]) buy(skill, "skill");
  }
  const backgroundSkills = {
    social: ["socialize", "streetwise", "empathy", "subterfuge", "persuasion"],
    investigation: ["occult", "academics", "computer", "streetwise", "investigation"],
    combat: ["weaponry", "intimidation", "survival", "firearms", "athletics"],
    hunt: ["animalKen", "investigation", "athletics", "stealth", "survival"],
    stealth: ["computer", "streetwise", "subterfuge", "weaponry", "larceny"],
    occult: ["empathy", "expression", "persuasion", "crafts", "occult"],
    support: ["investigation", "academics", "science", "empathy", "crafts"]
  };
  for (const name of backgroundSkills[role.family]) weights[name] += 1.5;
  for (const name of ["stamina", "composure", "resolve"]) weights[name] += 1.2;
  weights[defenseSkill] += role.family === "combat" ? 4 : role.family === "hunt" ? 2 : 0.4;

  for (const [kind, names] of [["attribute", attributeNames], ["skill", skillNames]]) {
    for (let remaining = available[kind]; remaining > 0; remaining--) {
      const choices = names.filter(name => canBuy(name, kind) && (kind === "skill" || weights[name] > 0))
        .map(name => {
          const overshoots = allGoals.some(goal => (goal.attribute === name || goal.skill === name) &&
            values[goal.attribute] + values[goal.skill] >= goal.target + (goal === combat && role.family !== "combat" ? 0 : 1));
          return [name, (weights[name] + 0.25) * (overshoots ? 0.12 : 1) *
            (0.78 + random() * 0.44) / (values[name] + 1) ** 2];
        });
      choices.sort((a, b) => b[1] - a[1]);
      if (!choices.length) break;
      buy(choices[0][0], kind);
    }
  }
  // Trade a few secondary dots within the same budget and Skill bracket.
  // The two signature pools, attack and natural durability keep their base.
  const protectedTraits = new Set([priority, "stamina", "composure", ...[...goals.slice(0, 2), combat]
    .flatMap(goal => [goal.attribute, goal.skill])]);
  function varyDots(names, minimum, limit, sameGroup) {
    for (let attempt = 0; attempt < limit; attempt++) {
      const candidates = names.filter(name => !protectedTraits.has(name) && weights[name] > 0);
      const donors = candidates.filter(name => values[name] > (powerSkills.includes(name) ? Math.max(1, minimum) : minimum) && candidates.some(other =>
        other !== name && sameGroup(name, other) && values[other] < cap && values[other] <= values[name]));
      if (!donors.length) return;
      const from = pick(donors, random);
      const choices = candidates.filter(to => to !== from && sameGroup(from, to) && values[to] < cap &&
        values[to] <= values[from] && weights[to] >= weights[from] / 3);
      if (!choices.length) continue;
      const to = pick(choices, random);
      values[from]--;
      values[to]++;
    }
  }
  varyDots(attributeNames, 1, 1, () => true);
  varyDots(skillNames, 0, tierIndex >= 3 ? 2 : 1, (a, b) => skillGroup(a) === skillGroup(b));
  return { values, goals, combat, skillFocus: { group: mainSkills.slice(7), points: mainBudget, total: tier.skills } };
}

function wolfProfile(id, role, tierIndex, rank, random) {
  const auspice = role.variant ?? (id === "leader" ? "Cahalith" : ({
    social: "Elodoth", investigation: "Elodoth", combat: "Rahu", hunt: "Irraka",
    stealth: "Irraka", occult: "Ithaeur", support: "Ithaeur"
  })[role.family]);
  const [signature, moonPowers] = WOLF_MOONS[auspice];
  const { tribe, renown, powers } = wolfAdvancement(auspice, signature, role, rank, random);
  const availableMoons = moonPowers.slice(0, renown[signature]).map(power =>
    power.name === "Peau du guerrier"
      ? { ...power, system: { ...power.system, ...attributeEffect("derivedTraits.health", renown.purity) } }
      : power);
  return {
    affinity: auspice,
    resource: ["essence", "Essence", standardPowerReserve[rank - 1]],
    system: {
      auspice, tribe, werewolf_traits: { primalUrge: makeTrait(rank), harmony: makeTrait(tierIndex >= 4 ? 5 : 7) },
      werewolf_renown: Object.fromEntries(Object.entries(renown).map(([name, value]) => [name, makeTrait(value)]))
    },
    powers: [...availableMoons, ...powers],
    note: `Forme suggérée : ${role.family === "hunt" ? "Urshul en poursuite" : role.family === "stealth" ? "Urhan en reconnaissance" : role.family === "combat" ? "Dalu au contact" : "Hishu au contact des humains"}.`
  };
}

function vampireProfile(role, nature, tierIndex, rank, random) {
  const [clan, first, second] = VAMPIRE_SPECIALTIES[role.variant] ?? ({
    social: ["Ventrue", "dominate", "resilience"],
    investigation: ["Mekhet", "auspex", "obfuscate"],
    occult: ["Mekhet", "auspex", "obfuscate"],
    stealth: ["Mekhet", "obfuscate", "auspex"],
    hunt: ["Gangrel", "animalism", "resilience"],
    combat: ["Daeva", "celerity", "vigor"],
    support: ["Daeva", "majesty", "celerity"]
  })[role.family];
  const ghoul = nature === "ghoul";
  const ghoulPowers = GHOUL_SPECIALTIES[role.variant] ??
    (role.family === "combat" ? ["vigor", "celerity"] : ["resilience", "obfuscate"]);
  const ratings = ghoul ? { [ghoulPowers[0]]: tierIndex >= 5 ? 3 : tierIndex >= 2 ? 2 : 1 }
    : { [first]: Math.min(5, 2 + Math.floor(tierIndex / 2)), [second]: Math.min(3, 1 + Math.floor(tierIndex / 3)) };
  if (!ghoul && rank >= 4) {
    const clanDisciplines = {
      Ventrue: ["animalism", "dominate", "resilience"], Mekhet: ["auspex", "celerity", "obfuscate"],
      Daeva: ["celerity", "majesty", "vigor"], Gangrel: ["animalism", "protean", "resilience"],
      Nosferatu: ["nightmare", "obfuscate", "vigor"]
    };
    const extra = clanDisciplines[clan].find(key => !Object.hasOwn(ratings, key));
    if (extra && ratings[second] > 1 && random() < 0.5) {
      ratings[second]--;
      ratings[extra] = 1;
    }
  }
  const system = { clan: ghoul ? "" : clan, vampire_traits: { bloodPotency: makeTrait(ghoul ? 0 : rank), humanity: makeTrait(tierIndex >= 4 ? 5 : 7) } };
  const powers = [];
  for (const [key, rating] of Object.entries(ratings)) {
    const [group, entries] = DISCIPLINES[key];
    (system[group] ??= {})[key] = makeTrait(rating);
    powers.push(...entries.slice(0, rating).map(power => {
      const effects = key === "resilience" ? attributeEffect("derivedTraits.health", rating) :
        key === "vigor" ? attributeEffect("attributes_physical.strength", rating) :
        key === "celerity" ? attributeEffect("derivedTraits.defense", rating) : {};
      return { ...power, system: { ...power.system, ...effects } };
    }));
  }
  const pool = ghoul ? null : ["vitae", "Vitae", standardPowerReserve[rank - 1]];
  return { affinity: ghoul ? "Goule" : clan, priority: ({ Ventrue: "resolve", Mekhet: "wits", Gangrel: "stamina", Daeva: "dexterity", Nosferatu: "strength" })[clan],
    system, powers, resource: pool, note: ghoul ? "Identifier le vampire qui fournit la Vitae." : "Identifier le refuge et la source de Vitae." };
}

function mageProfile(id, role, tierIndex, rank, random) {
  const specialty = MAGE_SPECIALTIES[role.variant];
  const [path, primary, secondary, inferior] = specialty?.path ?? (id === "medic" ? ["Thyrsus", "life", "spirit", "mind"]
    : id === "technician" ? ["Moros", "matter", "death", "spirit"] : ({
    social: ["Mastigos", "mind", "space", "matter"],
    investigation: ["Acanthus", "time", "fate", "forces"],
    stealth: ["Mastigos", "space", "mind", "matter"],
    hunt: ["Acanthus", "time", "fate", "forces"],
    occult: ["Moros", "death", "matter", "spirit"],
    combat: ["Obrimos", "forces", "prime", "death"],
    support: ["Mastigos", "mind", "space", "matter"]
  })[role.family]);
  const system = { path, mage_traits: { gnosis: makeTrait(rank), wisdom: makeTrait(tierIndex >= 4 ? 6 : 7) } };
  const extra = ["mind", "time", "fate"].find(key => ![primary, secondary, inferior].includes(key));
  const chosen = [primary, secondary, inferior, ...(tierIndex >= 3 ? [extra] : [])];
  const powers = [];
  const themedSpells = specialty?.names.map(name => spellByName.get(name));
  for (const [index, key] of chosen.entries()) {
    const group = ["forces", "life", "matter", "space", "time"].includes(key) ? "arcana_gross" : "arcana_subtle";
    const level = index === 0 ? Math.min(5, 3 + Math.floor(tierIndex / 2))
      : index === 1 ? Math.min(4, 2 + Math.floor(tierIndex / 3)) : index === 2 ? 0 : 2;
    (system[group] ??= {})[key] = { value: level, isRuling: index < 2, isInferior: index === 2 };
    const themed = themedSpells?.filter(spell => spell.system.arcanum === key && spell.system.level <= level);
    const entries = themed?.length ? themed : (SPELLS[key] ?? []).filter(spell => spell.system.level <= level);
    powers.push(...entries);
  }
  const availablePraxis = SPELL_REFERENCE.filter(([, , arcanum, level]) =>
    level <= (system.arcana_gross?.[arcanum]?.value ?? system.arcana_subtle?.[arcanum]?.value ?? 0));
  const names = new Set(powers.map(spell => spell.name));
  for (const [reference, name, arcanum, level] of variedOrder(availablePraxis.filter(record => !names.has(record[1])),
    random, record => Number(record[2] === primary), 2)) {
    if (powers.length >= Math.max(rank, themedSpells?.length ?? 0) + 1) break;
    if (names.has(name)) continue;
    powers.push(referencedPower(reference, name, "spell", { arcanum, level }));
    names.add(name);
  }
  const loadout = powers.map((spell, index) => index < rank
    ? { ...spell, system: { ...spell.system, isPraxis: true } } : spell);
  loadout.push(item("Outil magique dédié", "yantra", "Un objet personnel choisi pour les pratiques habituelles de l’Éveillé.", { isDedicated: true }));
  return { affinity: path, system, powers: loadout, resource: ["mana", "Mana", standardPowerReserve[rank - 1]], note: "Préparer les facteurs et la Portée du sort selon la scène." };
}

function demonProfile(role, tierIndex, rank, coverName, random) {
  const [incarnation, agenda, anchors, exploit, form] = DEMON_SPECIALTIES[role.variant] ?? ({
    social: ["Psychopomp", "Tempter", ["interference", "ockham"], "scapegoat", "mind"],
    combat: ["Destroyer", "Saboteur", ["hesitation", "special"], "reality", "blade"],
    hunt: ["Destroyer", "Inquisitor", ["special", "hesitation"], "scapegoat", "blade"],
    investigation: ["Messenger", "Inquisitor", ["special", "interference"], "scapegoat", "mind"],
    stealth: ["Messenger", "Saboteur", ["alibi", "interference"], "scapegoat", "voice"],
    occult: ["Psychopomp", "Inquisitor", ["ockham", "interference"], "reality", "mind"],
    support: ["Guardian", "Integrator", ["recover", "transfer"], "break", "mind"]
  })[role.family];
  const option = EXPLOITS[exploit];
  const chosenExploit = option.power.system.cost <= rank ? option : null;
  const favored = { Guardian: "tools", Messenger: "message", Psychopomp: "interference", Destroyer: "hesitation" }[incarnation];
  const limit = 4 + Math.floor(tierIndex / 2) - Number(Boolean(chosenExploit));
  const options = variedOrder(Object.keys(EMBEDS), random, key => EMBEDS[key].system.dicePool.attributes.some(path =>
    role.actions.some(action => path === statPath(action.skill))) ? 1 : 0, 2);
  const embedKeys = [...new Set([favored, ...(chosenExploit?.requires ?? []), ...anchors, ...options])].slice(0, limit);
  const powers = embedKeys.map(key => EMBEDS[key]);
  if (chosenExploit) powers.push(chosenExploit.power);
  const formReference = [
    ["armure-de-plates", "Armure de plates"], pick([
      ["reflexes-surhumains", "Réflexes surhumains"], ["acuite-sonore", "Acuité sonore"],
      ["corps-glissant", "Corps glissant"]
    ], random),
    form === "blade" ? ["lame-de-main", "Lame de main"] : ["detecter-les-anges", "Détecter les anges"],
    form === "mind" ? ["lecture-de-pensees", "Lecture de pensées"] : ["decharge-electrique", "Décharge électrique"],
    pick([["peau-miroir", "Peau miroir"], ["sonar", "Sonar"]], random),
    form === "blade" ? ["ailes", "Ailes"] : ["dephasage", "Déphasage"],
    form === "voice" ? ["voix-de-l-ange", "Voix de l’ange"] : ["guerison-des-blessures", "Guérison des blessures"]
  ];
  powers.push(...formReference.map(([id, name]) => referencedPower(`dtd-form-${id}`, name, "formAbility")));
  const rating = Math.min(10, 7 + Math.floor(tierIndex / 2));
  powers.push(item(coverName, "cover", "Identité humaine entretenue. Elle a une routine publique et une personne qui peut attester de son passé.",
    { isActive: true, rating }));
  return { affinity: incarnation, system: { incarnation, agenda, demon_traits: { primum: makeTrait(rank) } }, powers,
    resource: ["aether", "Éther", demonAether[rank - 1]],
    note: `Couverture active : ${coverName}. Première Clé proposée : ${EMBEDS[embedKeys[0]].name}.` };
}

function wolfBloodedSign(family) {
  const [name, note] = ({
    stealth: ["Doigts habiles", "Ses doigts se meuvent étrangement et l’aident dans les manipulations délicates. Voir l’Annexe 1 de Werewolf 2e."],
    support: ["Doigts habiles", "Ses mains inhabituelles sont particulièrement aptes aux tâches qui demandent de la précision. Voir l’Annexe 1 de Werewolf 2e."],
    investigation: ["Yeux perçants", "Son regard traversant lui permet de percevoir le Crépuscule. Voir l’Annexe 1 de Werewolf 2e."],
    occult: ["Monture", "Peut prêter sa voix à un esprit et se soumet alors temporairement à son Interdit. Voir l’Annexe 1 de Werewolf 2e."],
    social: ["Monture", "Peut permettre à un esprit de parler par sa bouche. Elle hérite temporairement de son Interdit. Voir l’Annexe 1 de Werewolf 2e."]
  })[family] ?? ["Chair de loup", "L’argent lui inflige des dégâts aggravés comme à un Uratha. Voir l’Annexe 1 de Werewolf 2e."];
  return item(name, "merit", note, { rating: 0 });
}

function fullProfile(nature, id, role, tier, index, name, random) {
  if (nature === "werewolf") return wolfProfile(id, role, index, tier.rank, random);
  if (nature === "vampire" || nature === "ghoul") return vampireProfile(role, nature, index, tier.rank, random);
  if (nature === "mage") return mageProfile(id, role, index, tier.rank, random);
  if (nature === "demon") return demonProfile(role, index, tier.rank, name, random);
  const signFamily = { medium: "occult", sight: "investigation", hands: "stealth", flesh: "combat" }[role.variant];
  const powers = nature === "wolfblooded" ? [wolfBloodedSign(signFamily ?? role.family)] : [];
  return { system: {}, powers, note: nature === "wolfblooded" ? "Sang-de-Loup sur fiche mortelle avec son Signe." : "" };
}

function generalPool(name, value) {
  return item(name, "general_dice_pool", "Réserve de base du PNJ avant modificateurs de situation.", { value });
}

function combatPool(name, value, damage, damageType, applyDefense = true) {
  return item(name, "combat_dice_pool", "Réserve de base avant la Défense et les autres modificateurs.", {
    value, damage, damageType, applyDefense
  });
}

function actorBasics(name, nature, type, role, tier, rank, seed) {
  const img = ICONS[nature];
  return {
    name, img, type, ownership: { default: 0 },
    prototypeToken: { name, actorLink: false, texture: { src: img } },
    system: {},
    flags: { [ID]: { nature, archetype: role, tier, rank, seed } },
    items: []
  };
}

function createFull(data, nature, id, role, tier, index, random) {
  const profile = fullProfile(nature, id, role, tier, index, data.name, random);
  const power = hasRankedPower(nature) ? tier.rank : null;
  const cap = Math.max(5, power ?? 0);
  const { values, goals, combat, skillFocus } = allocate(role, tier, index, cap, profile.powers, profile.priority, random);
  const characterType = nature === "wolfblooded" ? "mortal" : nature === "ghoul" ? "vampire" : nature;
  const characterVariant = nature === "wolfblooded" ? "mortal" : nature;
  const system = { characterType, characterVariant, ...profile.system };
  const specialization = Object.groupBy(role.actions.slice(0, index === 0 ? 1 : 3), action => action.skill);
  for (const [name, value] of Object.entries(values)) {
    if (!value) continue;
    (system[fields[name]] ??= {})[name] = {
      value, ...(specialization[name] ? { specialties: specialization[name].map(action => action.specialty) } : {})
    };
  }
  const roleKit = role.implementsUsed.filter(key => key !== "vest" || index >= 2);
  const gear = roleKit.map(key => KIT[key]);
  const wolfTraits = { ...profile.system.werewolf_renown, ...profile.system.werewolf_traits };
  const renown = Object.fromEntries(Object.entries(wolfTraits).map(([key, trait]) => [key, trait.value]));
  const merits = selectMerits(role, tier, { ...values, ...renown }, role.actions[0].specialty, nature, random);
  // Passive item effects are applied by mta; the sheet determines the final derived traits.
  const vigor = profile.powers.find(power => power.name === "Puissance")?.system.effects?.[0]?.value ?? 0;
  const baseWill = values.resolve + values.composure;
  system.willpower = { max: baseWill, value: Math.min(tier.will, baseWill) };
  const healthBonus = profile.powers.flatMap(power => power.system.effects ?? []).filter(effect =>
    effect.name === "derivedTraits.health").reduce((sum, effect) => sum + effect.value, 0);
  system.health = intactHealth(5 + values.stamina + healthBonus);
  const resource = nature === "ghoul" ? ["vitae", "Vitae", values.stamina] : profile.resource;
  if (resource) {
    const [key, , max] = resource;
    system[key] = { max, value: Math.min(max, Math.max(1, Math.ceil(max * 0.75))) };
  }
  const total = goal => values[goal.attribute] + values[goal.skill] + (goal.attribute === "strength" ? vigor : 0);
  const actions = goals.map(goal => ({ label: goal.label, value: total(goal), traits: [statPath(goal.attribute), statPath(goal.skill)] }));
  data.system = system;
  data.items = [...merits, ...profile.powers, ...gear];
  return { actions, attack: { label: nature === "werewolf" ? "Bagarre · Griffes ou morsure selon la forme" : combat.label,
    value: total(combat) }, affinity: profile.affinity,
    note: profile.note, resource: resource?.[1], rank: power, skillFocus };
}

function createExtra(data, role, tier, random) {
  const isCombat = role.family === "combat";
  const attributes = Object.fromEntries(attributeNames.map(name => [name, 2]));
  attributes.stamina = isCombat ? 2 : 1;
  const secondaryAdjustment = pick([-1, 0, 1], random);
  const pools = role.actions.map((action, index) => ({
    label: action.label, value: tier.pools[index] + (index === 2 ? secondaryAdjustment : 0)
  }));
  const attack = isCombat ? tier.pools[1] : tier.combat;
  data.system = {
    ...Object.fromEntries(Object.entries(ATTRIBUTES).map(([group, names]) =>
      [`attributes_${group}`, Object.fromEntries(names.map(name => [name, makeTrait(attributes[name])]))])),
    health: intactHealth(attributes.stamina + 5), willpower: { max: 4, value: 0 }
  };
  const weapon = { firearms: KIT.pistol, weaponry: KIT.knife }[role.combat]?.system;
  data.items = [
    ...selectMerits(role, tier, attributes, role.actions[0].specialty, "mortal", random).slice(0, 1),
    ...pools.map(pool => generalPool(pool.label, pool.value)),
    combatPool(COMBAT[role.combat].label, attack, weapon?.damage ?? 0, weapon?.damageType ?? "bashing", role.combat !== "firearms")
  ];
  return { actions: pools, attack: { label: COMBAT[role.combat].label, value: attack },
    note: "Réserves prêtes à lancer. Le MJ applique les modificateurs liés à la situation." };
}

const EPHEMERAL_PROFILES = [
  null, [6, 5, 10, 2], [12, 7, 15, 3], [20, 9, 20, 5], [30, 12, 25, 7], [39, 15, 50, 9]
];
const EPHEMERAL_AFFINITIES = {
  social: ["finesse", "Pactes", ["illusion", "awe", "omen"]],
  investigation: ["finesse", "Traces", ["seek", "omen", "illusion"]],
  hunt: ["power", "Poursuite", ["seek", "guide", "blast"]],
  combat: ["power", "Conflit", ["blast", "awe", "heal"]],
  stealth: ["finesse", "Ombres", ["illusion", "guide", "seek"]],
  occult: ["resistance", "Secrets", ["omen", "illusion", "seek"]],
  support: ["resistance", "Protection", ["heal", "guide", "telekinesis"]]
};
const TIES = {
  ghost: ["Son ancrage se trouve dans un objet de son ancienne vie.", "Doit répondre lorsqu’on prononce son ancien nom.", "Un fragment de son premier tombeau."],
  angel: ["Une Infrastructure maintient sa mission active.", "Doit vérifier chaque interruption de sa mission.", "Un fragment de la première pièce remplacée de cette Infrastructure."]
};

// Ban and Bane of a spirit built from a common archetype, by the domain of its Influence.
const SPIRIT_DOMAIN_TIES = {
  social: ["Doit honorer le premier marché conclu par une poignée de main.", "L’encre d’un contrat rompu."],
  investigation: ["Doit suivre jusqu’au bout la première piste qu’on lui montre.", "L’eau de Javel qui efface les traces."],
  hunt: ["Doit renoncer à une proie qui cesse de fuir et lui fait face.", "Le fil de laiton d’un collet."],
  combat: ["Doit relever le premier défi lancé en face.", "Le tissu d’un drapeau blanc."],
  stealth: ["Doit se montrer à qui le désigne du doigt dans sa cachette.", "La lumière vive braquée sur lui."],
  occult: ["Doit échanger un secret contre tout secret qu’on lui confie.", "La cire d’un sceau brisé."],
  support: ["Doit protéger quiconque lui demande asile sans porter d’arme.", "Une lame qui a blessé la personne qu’elle devait défendre."]
};

function createEntity(data, nature, role, tier, random) {
  const rank = tier.ephemeral;
  const [total, cap, maxEssence, numinaCount] = EPHEMERAL_PROFILES[rank];
  const [baseEmphasis, domain, baseCandidates] = EPHEMERAL_AFFINITIES[role.family];
  const [emphasis, candidates, forms = []] = role.entity ?? ENTITY_SPECIALTIES[role.variant] ?? [baseEmphasis, baseCandidates];
  const anchor = nature === "ghost" ? role.theme : undefined;
  const influence = anchor ? domain : role.theme ?? domain;
  const traits = { power: 1, finesse: 1, resistance: 1 };
  const weights = { power: 2, finesse: 2, resistance: 2, [emphasis]: 3 };
  for (let point = 3; point < total; point++) {
    const chosen = Object.keys(traits).filter(key => traits[key] < cap).sort((a, b) =>
      weights[b] / traits[b] - weights[a] / traits[a])[0];
    traits[chosen]++;
  }
  const { power, finesse, resistance } = traits;
  const [source, bans, banes] = nature === "spirit"
    ? [null, ...(role.ban ? [role.ban, role.bane] : SPIRIT_DOMAIN_TIES[role.family])] : TIES[nature];
  const note = anchor ? `Ancrage proposé : ${anchor}.`
    : source ?? `Résonance liée à son Influence (${influence}).`;
  data.system = {
    characterType: nature, characterVariant: nature,
    eph_physical: { power: makeTrait(power) }, eph_social: { finesse: makeTrait(finesse) },
    eph_mental: { resistance: makeTrait(resistance) }, eph_general: { rank: makeTrait(rank) },
    health: intactHealth(resistance + 5), essence: { max: maxEssence, value: Math.ceil(maxEssence * 0.75) },
    willpower: { max: Math.min(10, finesse + resistance), value: Math.min(tier.will, 10, finesse + resistance) },
    bans, banes, essenceSource: note,
    ...(anchor ? { fetterName: anchor } : {})
  };
  const secondary = [...new Set([...candidates.slice(1), ...Object.keys(NUMINA)])].filter(key => key !== candidates[0]);
  const numina = [candidates[0], ...variedOrder(secondary, random, key => candidates.includes(key) ? 2 : 0, 2.5)]
    .slice(0, numinaCount);
  data.items = [item(influence, "influence", `Influence de rang ${rank} sur le domaine ${influence.toLowerCase()}.`,
    { rating: rank }), ...MANIFESTATIONS,
    ...forms.filter(key => key !== "possess" || rank >= 2).map(key => SPECIALTY_MANIFESTATIONS[key]),
    ...numina.map(key => NUMINA[key])];
  const attack = power + finesse;
  const substitutions = { strength: power, dexterity: finesse, stamina: resistance, intelligence: power, wits: finesse,
    resolve: resistance, presence: power, manipulation: finesse, composure: resistance };
  return { actions: role.actions.map(goal => ({ label: goal.label, value: substitutions[goal.attribute] })),
    attack: { label: "Attaque physique d’entité", value: attack }, rank, resource: "Essence", note,
    ...(nature === "spirit" ? { ban: bans, bane: banes } : {}) };
}

function createMote(data, role) {
  const note = role.theme ? `Résonance naissante liée à « ${role.theme} » dans l’Ombre.`
    : "Résonance naissante près d’une source d’Essence dans l’Ombre.";
  data.system = {
    characterType: "spirit", characterVariant: "spirit",
    eph_physical: { power: makeTrait(0) }, eph_social: { finesse: makeTrait(0) },
    eph_mental: { resistance: makeTrait(0) }, eph_general: { rank: makeTrait(0) },
    // Keep a Corpus box on the native sheet for a narrative mote.
    derivedTraits: { size: { mod: -4 } },
    health: intactHealth(1), essence: { max: 5, value: 5 }, willpower: { max: 0, value: 0 }, essenceSource: note
  };
  return { actions: [], attack: null, rank: 0, resource: "Essence", note };
}

function createNightmare(data, role, index, random) {
  const [profile, best, general, worst, will, powerBudget] = index < 2 ? ["Minion", 5, 2, 0, 2, 3] :
    index < 4 ? ["Horde", 7, 3, 1, 3, 5] : ["LoneTerror", 10, 5, 2, 6, 7];
  const specialty = role.dread ?? NIGHTMARE_SPECIALTIES[role.variant];
  const baseAttack = ["combat", "hunt"].includes(role.family);
  const reserve = {
    social: ["eye", "gaze", "skin", "entrance", "chameleon"],
    investigation: ["eye", "senses", "home", "maze", "entrance"],
    combat: ["claws", "unbreakable", "shock", "senses", "entrance"],
    hunt: ["senses", "snare", "wall", "chameleon", "home"],
    stealth: ["chameleon", "eye", "wall", "mist", "entrance"],
    occult: ["home", "maze", "eye", "mist", "entrance"],
    support: ["home", "eye", "snare", "chameleon", "shock"]
  };
  const themed = specialty ?? [baseAttack ? "claws" : "eye", "entrance", "maze"];
  const required = role.dread
    ? themed.slice(0, Math.min(3, powerBudget))
    : themed.includes("claws") ? [themed[0], "claws"] : themed.slice(0, 1);
  const candidates = [...new Set([...themed, ...reserve[role.family], "senses", "entrance", "eye", "snare", "chameleon", "home"])]
    .filter(key => !required.includes(key));
  const dreadPowers = [...new Set([...required, ...variedOrder(candidates, random,
    key => themed.includes(key) ? 2 : reserve[role.family].includes(key) ? 1 : 0, 2)])].slice(0, powerBudget);
  const attacks = dreadPowers.includes("claws");
  data.system = {
    briefNightmareType: profile,
    best_dice_pool: { value: best, descriptions: role.actions.slice(0, 2).map(action => action.label) },
    worst_dice_pool: { value: worst, descriptions: ["Remplacer son comportement instinctif", "Se faire oublier après la confrontation"] },
    all_other_dicepools: general, health: intactHealth(2 + best),
    willpower: { max: will, value: will }, derivedTraits: { willpower: { mod: will } }, usesDreadPowers: true
  };
  data.items = [
    ...role.actions.map((action, n) => generalPool(action.label, n < 2 ? best : general)),
    combatPool(attacks ? "Griffes ou crocs" : "Attaque du cauchemar", attacks ? best : general, attacks ? 1 : 0, attacks ? "lethal" : "bashing"),
    ...dreadPowers.map(key => key === "gaze" ? { ...DREAD[key], system: { ...DREAD[key].system, nightmarePool: best } } : DREAD[key])
  ];
  return { actions: role.actions.map((action, n) => ({ label: action.label, value: n < 2 ? best : general })),
    attack: { label: attacks ? "Griffes ou crocs" : "Attaque du cauchemar", value: attacks ? best : general },
    affinity: { Minion: "Séide", Horde: "Horde", LoneTerror: "Terreur solitaire" }[profile],
    note: `Actions faibles : ${worst || "dé de chance"}. Volonté par scène : ${will}.` };
}

export function generateNPC({
  nature = "mortal", archetype = "witness", tier = "extra", nameOrigin = "auto",
  seed = Math.floor(Math.random() * 4294967296), name = ""
} = {}) {
  const role = archetypeFor(nature, archetype);
  const isMote = nature === "spirit" && tier === MOTE_TIER;
  const tiers = tiersForNature(nature);
  if (!Object.hasOwn(NATURES, nature) || !role || (!isMote && !Object.hasOwn(tiers, tier))) {
    throw new Error("Choix de génération inconnu.");
  }
  if (!Object.hasOwn(NAME_ORIGINS, nameOrigin)) throw new Error("Origine du nom inconnue.");
  if (!Number.isInteger(seed) || seed < 0 || seed > 0xffffffff) throw new Error("La graine doit être un entier de 0 à 4 294 967 295.");
  const random = randomSource(seed);
  const grade = tiers[tier];
  const index = Object.keys(tiers).indexOf(tier);
  const isEntity = ephemeral.includes(nature);
  const isExtra = nature === "mortal" && tier === "extra";
  const type = nature === "nightmare" ? "brief_nightmare" : isEntity ? "ephemeral" : isExtra ? "simple_antagonist" : "character";
  const useAlias = nameOrigin === "auto" && (isEntity || nature === "nightmare");
  const automaticName = useAlias ? `${role.label} ${pick(ALIASES, random)}` : personName(nameOrigin, random);
  const displayName = typeof name === "string" && name.trim() ? name.trim().slice(0, 100) : automaticName;
  const rank = isMote ? 0 : isEntity ? grade.ephemeral : hasRankedPower(nature) ? grade.rank : null;
  const actor = actorBasics(displayName, nature, type, archetype, tier, rank, seed);
  actor.flags[ID].nameOrigin = nameOrigin;
  const summary = isMote ? createMote(actor, role) : nature === "nightmare" ? createNightmare(actor, role, index, random)
    : isEntity ? createEntity(actor, nature, role, grade, random) : isExtra ? createExtra(actor, role, grade, random)
      : createFull(actor, nature, archetype, role, grade, index, random);
  if (!isMote) {
    summary.motive = role.motive;
    summary.retreat = role.retreat;
  }
  actor.items = actor.items.map(source => structuredClone(source));
  actor.flags[ID].summary = structuredClone(summary);
  return { actor, summary };
}
