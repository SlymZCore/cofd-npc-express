import { NATURES } from "./archetypes.mjs";
import { GROUP_FIELD_LABELS } from "./archetype-families.mjs";
import { powerOptionsFor } from "./power-tiers.mjs";
import { archetypeFor, archetypesFor, archetypeFamiliesFor, archetypeGroupsFor, defaultArchetype } from "./nature-archetypes.mjs";
import { NAME_ORIGINS } from "./names.mjs";
import { generateNPC, ID } from "./generate.mjs";
import { resolveCompendiumItems } from "./compendium.mjs";

const escape = value => foundry.utils.escapeHTML(String(value));
let dialogOpen = false;

function formatPool(pool) {
  return pool.value === 0 ? "dé de chance" : `${pool.value} dés`;
}

function formatSkillFocus(focus) {
  const label = { mental: "Mentales", physical: "Physiques", social: "Sociales" }[focus.group];
  return `Compétences ${label.toLowerCase()} · ${focus.points}/${focus.total} points (${Math.round(100 * focus.points / focus.total)} %)`;
}

function summaryContent({ actor, summary }) {
  const { nature, archetype, tier } = actor.flags[ID];
  const traits = [NATURES[nature], powerOptionsFor(nature)[tier], archetypeFor(nature, archetype).label, summary.affinity]
    .filter(Boolean).map(escape).join(" · ");
  const pools = summary.attack ? [...summary.actions, summary.attack] : summary.actions;
  const lines = pools.map(pool => `<li>${escape(pool.label)} · <strong>${formatPool(pool)}</strong></li>`).join("");
  const items = Object.groupBy(actor.items.filter(entry => !entry.type.endsWith("dice_pool")), entry => {
    if (entry.type === "merit") return "Atouts";
    if (["armor", "firearm", "melee", "yantra"].includes(entry.type)) return "Équipement";
    return "Pouvoirs et liens";
  });
  const lists = Object.entries(items).map(([label, entries]) =>
    `<p><strong>${label}</strong> · ${entries.map(entry => escape(entry.name)).join(", ")}</p>`).join("");
  const resourceKey = { Essence: "essence", Vitae: "vitae", Mana: "mana", Éther: "aether" }[summary.resource];
  const resource = resourceKey ? actor.system[resourceKey] : null;
  const reserves = resource ? ` · ${escape(summary.resource)} ${resource.value}/${resource.max}` : "";
  return `<p><strong>${escape(actor.name)}</strong> · ${traits}</p>
    ${lines ? `<ul>${lines}</ul>` : ""}
    ${summary.skillFocus ? `<p>${formatSkillFocus(summary.skillFocus)}</p>` : ""}
    <p>Santé ${actor.system.health.max} · Volonté disponible ${actor.system.willpower.value}${reserves}</p>
    ${lists}
    ${summary.note ? `<p>${escape(summary.note)}</p>` : ""}
    ${summary.ban ? `<p><strong>Interdit</strong> · ${escape(summary.ban)}</p>` : ""}
    ${summary.motive ? `<p><strong>Objectif</strong> · ${escape(summary.motive)}</p>` : ""}
    ${summary.retreat ? `<p><strong>Repli</strong> · ${escape(summary.retreat)}</p>` : ""}`;
}

function optionsContent(choices, selected) {
  return Object.entries(choices).map(([id, value]) =>
    `<option value="${escape(id)}"${id === selected ? " selected" : ""}>${escape(value.label ?? value)}</option>`).join("");
}

function groupedOptions(groups, selected) {
  const choice = groups.some(({ choices }) => Object.hasOwn(choices, selected))
    ? selected : Object.keys(groups[0]?.choices ?? {})[0];
  return groups.map(({ label, choices }) =>
    `<optgroup label="${escape(label)}">${optionsContent(choices, choice)}</optgroup>`).join("");
}

function familyOptions(nature) {
  return optionsContent({ all: "Toutes les familles", ...archetypeFamiliesFor(nature) }, "all");
}

function select(label, field, options) {
  return `<label class="form-group"><span>${label}</span><select name="${field}">
    ${options}</select></label>`;
}

function readOptions(form) {
  return Object.fromEntries(new FormData(form));
}

function gmNotes({ actor, summary }) {
  const { nature, archetype, tier } = actor.flags[ID];
  const pools = summary.attack ? [...summary.actions, summary.attack] : summary.actions;
  return [
    [NATURES[nature], powerOptionsFor(nature)[tier], archetypeFor(nature, archetype).label, summary.affinity].filter(Boolean).join(" · "),
    ...pools.map(pool => `${pool.label} · ${formatPool(pool)}`),
    summary.skillFocus && formatSkillFocus(summary.skillFocus),
    `Santé ${actor.system.health.max} · Défense ${summary.defense} · Initiative ${summary.initiative}`,
    summary.note,
    summary.ban && `Interdit · ${summary.ban}`,
    summary.motive && `Objectif · ${summary.motive}`,
    summary.retreat && `Repli · ${summary.retreat}`
  ].filter(Boolean).join("\n");
}

export async function createNPC(options = {}) {
  if (!game.user.isGM || !game.user.can("ACTOR_CREATE")) throw new Error("La création de PNJ est réservée au MJ.");
  const preview = generateNPC(options);
  const { actor: source, summary } = preview;
  source.items = await resolveCompendiumItems(source);
  source.system.description = `<p>${escape(NATURES[options.nature ?? "mortal"])} · ${escape(summary.motive ?? summary.note)}</p>`;
  let actor;
  try {
    [actor] = await CONFIG.Actor.documentClass.createDocuments([source]);
    if (!actor) throw new Error("Foundry n’a pas créé la fiche.");
    if (source.flags[ID].nature === "werewolf") await actor.createWerewolfForms();
    const derived = actor.system.derivedTraits;
    const max = derived?.health?.final;
    if (!Number.isInteger(max) || max < 1) throw new Error("Le système mta n’a pas calculé une Santé valide.");
    summary.defense = derived.defense.final;
    summary.initiative = derived.initiativeMod.final;
    source.system.health = { max, value: max, lethal: max, aggravated: max };
    const update = {
      "system.health": source.system.health,
      "system.notes": gmNotes(preview),
      [`flags.${ID}.summary`]: summary
    };
    await actor.update(update);
    return actor;
  } catch (error) {
    if (actor) {
      try { await actor.delete(); }
      catch (cleanupError) {
        console.error(ID, cleanupError);
        throw new Error(`${error.message} Une fiche incomplète (${actor.name}) reste dans Acteurs.`, { cause: error });
      }
    }
    throw error;
  }
}

async function openGenerator() {
  if (dialogOpen || !game.user.isGM) return;
  dialogOpen = true;
  try {
    let seed = Math.floor(Math.random() * 4294967296);
    const choice = await foundry.applications.api.DialogV2.wait({
      window: { title: "PNJ Express" },
      position: { width: 580 },
      classes: ["cofd-npc-express"],
      rejectClose: false,
      content: `
        ${select("Nature", "nature", optionsContent(NATURES, "mortal"))}
        ${select("Puissance", "tier", optionsContent(powerOptionsFor("mortal"), "extra"))}
        ${select(GROUP_FIELD_LABELS.mortal, "archetypeFamily", familyOptions("mortal"))}
        ${select("Archétype", "archetype", groupedOptions(archetypeGroupsFor("mortal"), defaultArchetype("mortal")))}
        ${select("Origine du nom", "nameOrigin", optionsContent(NAME_ORIGINS, "auto"))}
        <label class="form-group"><span>Nom (facultatif)</span><input name="name" type="text" maxlength="100" placeholder="Nom automatique"></label>
        <button type="button" class="cofd-npc-variant"><i class="fa-solid fa-shuffle" inert></i> Autre variante</button>
        <section class="cofd-npc-preview" aria-live="polite"></section>`,
      buttons: [
        { action: "create", label: "Créer", default: true, callback: (_event, button) => ({ ...readOptions(button.form), seed }) },
        { action: "cancel", label: "Annuler" }
      ],
      render: (_event, dialog) => {
        const form = dialog.element.querySelector("form");
        const preview = form.querySelector(".cofd-npc-preview");
        const nature = form.elements.namedItem("nature");
        const tier = form.elements.namedItem("tier");
        const archetype = form.elements.namedItem("archetype");
        const family = form.elements.namedItem("archetypeFamily");
        const familyLabel = family.parentElement.querySelector("span");
        const refresh = () => {
          preview.innerHTML = summaryContent(generateNPC({ ...readOptions(form), seed }));
        };
        nature.addEventListener("change", () => {
          const powers = powerOptionsFor(nature.value);
          tier.innerHTML = optionsContent(powers, Object.hasOwn(powers, tier.value) ? tier.value : "extra");
          family.innerHTML = familyOptions(nature.value);
          familyLabel.textContent = GROUP_FIELD_LABELS[nature.value] ?? "Famille d’archétypes";
          archetype.innerHTML = groupedOptions(archetypeGroupsFor(nature.value), defaultArchetype(nature.value));
        });
        family.addEventListener("change", () => {
          archetype.innerHTML = groupedOptions(archetypeGroupsFor(nature.value, family.value), archetype.value);
        });
        form.addEventListener("change", refresh);
        form.querySelector(".cofd-npc-variant").addEventListener("click", () => {
          seed = (seed + 0x9e3779b9) >>> 0;
          refresh();
        });
        refresh();
      }
    });
    if (!choice || typeof choice !== "object") return;
    const actor = await createNPC(choice);
    ui.notifications.info(`PNJ créé : ${actor.name}`);
    actor.sheet.render(true);
  } finally {
    dialogOpen = false;
  }
}

function injectButton(_directory, html) {
  if (!game.user.isGM || !game.user.can("ACTOR_CREATE")) return;
  const header = html.querySelector(".directory-header .header-actions");
  if (!header || header.querySelector(".cofd-npc-open")) return;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "cofd-npc-open";
  button.innerHTML = '<i class="fa-solid fa-user-plus" inert></i><span>PNJ Express</span>';
  button.addEventListener("click", () => openGenerator().catch(error => {
    console.error(ID, error);
    ui.notifications.error(error.message);
  }));
  header.append(button);
}

function init() {
  if (game.system.id !== "mta") return;
  game.modules.get(ID).api = { generateNPC, createNPC, archetypesFor, powerOptionsFor, nameOrigins: NAME_ORIGINS, open: openGenerator };
  Hooks.on("renderActorDirectory", injectButton);
}

if (game.ready) init();
else Hooks.once("init", init);
