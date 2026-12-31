import { NATURES } from "./archetypes.mjs";
import { GROUP_FIELD_LABELS } from "./archetype-families.mjs";
import { powerOptionsFor } from "./power-tiers.mjs";
import { archetypeFor, archetypesFor, archetypeFamiliesFor, archetypeGroupsFor, defaultArchetype } from "./nature-archetypes.mjs";
import { NAME_ORIGINS } from "./names.mjs";
import { generateNPC, ID } from "./generate.mjs";
import { resolveCompendiumItems } from "./compendium.mjs";

const escape = value => foundry.utils.escapeHTML(String(value));
const SUPPORTED_ACTOR_TYPES = new Set(["character", "ephemeral", "simple_antagonist", "brief_nightmare"]);
const ACTOR_TYPE_NATURES = {
  character: ["mortal", "hunter", "wolfblooded", "ghoul", "werewolf", "vampire", "mage", "demon"],
  ephemeral: ["spirit", "ghost", "angel"],
  simple_antagonist: ["mortal"],
  brief_nightmare: ["nightmare"]
};
let dialogOpen = false;

function naturesForActorType(actorType) {
  if (!actorType) return NATURES;
  const allowed = ACTOR_TYPE_NATURES[actorType] ?? [];
  return Object.fromEntries(allowed.filter(id => Object.hasOwn(NATURES, id)).map(id => [id, NATURES[id]]));
}

function tiersForActorType(nature, actorType) {
  const options = powerOptionsFor(nature);
  if (actorType === "character" && nature === "mortal") {
    return Object.fromEntries(Object.entries(options).filter(([id]) => id !== "extra"));
  }
  if (actorType === "simple_antagonist") {
    return Object.hasOwn(options, "extra") ? { extra: options.extra } : {};
  }
  return options;
}

function defaultTierFor(nature, actorType, preferred) {
  const options = tiersForActorType(nature, actorType);
  if (preferred && Object.hasOwn(options, preferred)) return preferred;
  if (Object.hasOwn(options, "extra")) return "extra";
  return Object.keys(options)[0];
}

function initialOptionsFor(targetActor) {
  const allowedNatures = naturesForActorType(targetActor?.type);
  const candidates = [
    targetActor?.flags?.[ID]?.nature,
    targetActor?.system?.characterVariant,
    targetActor?.system?.characterType
  ];
  const nature = candidates.find(id => id && Object.hasOwn(allowedNatures, id)) ?? Object.keys(allowedNatures)[0];
  const tier = defaultTierFor(nature, targetActor?.type, targetActor?.flags?.[ID]?.tier);
  const savedArchetype = targetActor?.flags?.[ID]?.archetype;
  const archetype = savedArchetype && Object.hasOwn(archetypesFor(nature), savedArchetype)
    ? savedArchetype : defaultArchetype(nature);
  const savedOrigin = targetActor?.flags?.[ID]?.nameOrigin;
  const nameOrigin = savedOrigin && Object.hasOwn(NAME_ORIGINS, savedOrigin) ? savedOrigin : "auto";
  const name = targetActor ? targetActor.name : "";
  return { nature, tier, archetype, nameOrigin, name };
}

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
    ${summary.bane ? `<p><strong>Fléau</strong> · ${escape(summary.bane)}</p>` : ""}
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

function normalizeSearch(value) {
  return String(value ?? "").normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
}

function flattenGroups(groups) {
  return groups.flatMap(({ label, choices }) =>
    Object.entries(choices).map(([id, role]) => ({
      id,
      label: role.label ?? role,
      group: label,
      search: normalizeSearch(`${role.label ?? role} ${label}`)
    })));
}

function renderComboboxList(listEl, entries, selectedId, activeIndex) {
  if (!entries.length) {
    listEl.innerHTML = `<div class="cofd-npc-combobox-empty">Aucun archétype correspondant</div>`;
    return;
  }
  let html = "";
  let currentGroup = null;
  entries.forEach((entry, idx) => {
    if (entry.group !== currentGroup) {
      currentGroup = entry.group;
      html += `<div class="cofd-npc-combobox-group">${escape(currentGroup)}</div>`;
    }
    const classes = ["cofd-npc-combobox-option"];
    if (entry.id === selectedId) classes.push("is-selected");
    if (idx === activeIndex) classes.push("is-active");
    html += `<div class="${classes.join(" ")}" role="option" data-id="${escape(entry.id)}" data-index="${idx}" aria-selected="${entry.id === selectedId}">${escape(entry.label)}</div>`;
  });
  listEl.innerHTML = html;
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
    summary.bane && `Fléau · ${summary.bane}`,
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

export async function applyNPC(actor, options = {}) {
  if (!game.user.isGM) throw new Error("La génération de PNJ est réservée au MJ.");
  if (!actor || !SUPPORTED_ACTOR_TYPES.has(actor.type)) {
    throw new Error("Type de fiche non pris en charge par PNJ Express.");
  }
  if (!actor.canUserModify?.(game.user, "update") && !actor.isOwner) {
    throw new Error("Droits insuffisants pour modifier cette fiche.");
  }
  const preview = generateNPC(options);
  const { actor: source, summary } = preview;
  if (source.type !== actor.type) {
    throw new Error("Ce choix nécessite un autre type de fiche Foundry.");
  }
  const resolvedItems = await resolveCompendiumItems(source);
  const blankSystem = new CONFIG.Actor.documentClass({ name: source.name, type: actor.type }).toObject().system;
  const system = foundry.utils.mergeObject(blankSystem, source.system, { inplace: false });
  system.description = `<p>${escape(NATURES[options.nature ?? "mortal"])} · ${escape(summary.motive ?? summary.note)}</p>`;
  const oldName = actor.name;
  const initialUpdate = {
    name: source.name,
    system,
    [`flags.==${ID}`]: source.flags[ID]
  };
  if (!actor.isToken && actor.prototypeToken?.name === oldName && source.name !== oldName) {
    initialUpdate["prototypeToken.name"] = source.name;
  }
  await actor.update(initialUpdate);
  const existingIds = actor.items.map(item => item.id);
  if (existingIds.length) await actor.deleteEmbeddedDocuments("Item", existingIds);
  if (resolvedItems.length) await actor.createEmbeddedDocuments("Item", resolvedItems);
  if (source.flags[ID].nature === "werewolf") await actor.createWerewolfForms();
  const derived = actor.system.derivedTraits;
  const max = derived?.health?.final;
  if (!Number.isInteger(max) || max < 1) throw new Error("Le système mta n’a pas calculé une Santé valide.");
  summary.defense = derived.defense.final;
  summary.initiative = derived.initiativeMod.final;
  source.system.health = { max, value: max, lethal: max, aggravated: max };
  await actor.update({
    "system.health": source.system.health,
    "system.notes": gmNotes(preview),
    [`flags.${ID}.summary`]: summary
  });
  return actor;
}

async function openGenerator(targetActor = null) {
  if (dialogOpen || !game.user.isGM) return;
  dialogOpen = true;
  try {
    const actorType = targetActor?.type ?? null;
    const initial = initialOptionsFor(targetActor);
    const natures = naturesForActorType(actorType);
    const tiers = tiersForActorType(initial.nature, actorType);
    const namePlaceholder = targetActor ? "Laisser vide pour un nom aléatoire" : "Nom automatique";
    const hint = targetActor
      ? `<p class="cofd-npc-hint">Remplace les traits, objets et notes de cette fiche (le portrait et le token sont conservés).</p>`
      : "";
    const initialGroups = archetypeGroupsFor(initial.nature);
    const initialArchetypeLabel = archetypeFor(initial.nature, initial.archetype)?.label ?? "";
    let seed = Math.floor(Math.random() * 4294967296);
    const choice = await foundry.applications.api.DialogV2.wait({
      window: { title: targetActor ? `PNJ Express — ${targetActor.name}` : "PNJ Express" },
      position: { width: 580 },
      classes: ["cofd-npc-express", "mta-sheet", "dialogue"],
      rejectClose: false,
      content: `
        ${hint}
        <div class="cofd-npc-fields">
          ${select("Nature", "nature", optionsContent(natures, initial.nature))}
          ${select("Puissance", "tier", optionsContent(tiers, initial.tier))}
          ${select(GROUP_FIELD_LABELS[initial.nature] ?? "Famille d’archétypes", "archetypeFamily", familyOptions(initial.nature))}
          <div class="form-group cofd-npc-archetype-row">
            <span>Archétype</span>
            <div class="cofd-npc-combobox">
              <input type="hidden" name="archetype" value="${escape(initial.archetype)}">
              <div class="cofd-npc-combobox-input">
                <input type="text" class="cofd-npc-archetype-search" value="${escape(initialArchetypeLabel)}" placeholder="Rechercher un archétype…" autocomplete="off" role="combobox" aria-autocomplete="list" aria-expanded="false">
                <button type="button" class="cofd-npc-combobox-clear" title="Effacer et tout afficher" aria-label="Effacer"><i class="fa-solid fa-xmark" inert></i></button>
              </div>
              <div class="cofd-npc-combobox-list" role="listbox" hidden></div>
            </div>
          </div>
          ${select("Origine du nom", "nameOrigin", optionsContent(NAME_ORIGINS, initial.nameOrigin))}
          <label class="form-group"><span>Nom (facultatif)</span><input name="name" type="text" maxlength="100" value="${escape(initial.name)}" placeholder="${namePlaceholder}"></label>
        </div>
        <button type="button" class="cofd-npc-variant stoneButton"><i class="fa-solid fa-shuffle" inert></i> Autre variante</button>
        <section class="cofd-npc-preview" aria-live="polite"></section>`,
      buttons: [
        { action: "create", label: targetActor ? "Appliquer" : "Créer", class: "stoneButton green", default: true, callback: (_event, button) => ({ ...readOptions(button.form), seed }) },
        { action: "cancel", label: "Annuler", class: "stoneButton" }
      ],
      render: (_event, dialog) => {
        const form = dialog.element.querySelector("form");
        const preview = form.querySelector(".cofd-npc-preview");
        const nature = form.elements.namedItem("nature");
        const tier = form.elements.namedItem("tier");
        const archetype = form.elements.namedItem("archetype");
        const family = form.elements.namedItem("archetypeFamily");
        const familyLabel = family.parentElement.querySelector("span");
        const combobox = form.querySelector(".cofd-npc-combobox");
        const searchInput = combobox.querySelector(".cofd-npc-archetype-search");
        const clearButton = combobox.querySelector(".cofd-npc-combobox-clear");
        const listEl = combobox.querySelector(".cofd-npc-combobox-list");

        let allEntries = flattenGroups(initialGroups);
        let filteredEntries = allEntries;
        let activeIndex = -1;
        let isOpen = false;

        const labelForId = id => allEntries.find(entry => entry.id === id)?.label ?? "";

        const refresh = () => {
          preview.innerHTML = summaryContent(generateNPC({ ...readOptions(form), seed }));
        };

        const openList = (query = "") => {
          const terms = normalizeSearch(query).split(/\s+/).filter(Boolean);
          filteredEntries = terms.length
            ? allEntries.filter(entry => terms.every(term => entry.search.includes(term)))
            : allEntries;
          activeIndex = terms.length
            ? (filteredEntries.length ? 0 : -1)
            : Math.max(0, filteredEntries.findIndex(entry => entry.id === archetype.value));
          renderComboboxList(listEl, filteredEntries, archetype.value, activeIndex);
          listEl.hidden = false;
          isOpen = true;
          searchInput.setAttribute("aria-expanded", "true");
          const activeEl = listEl.querySelector(".is-active, .is-selected");
          activeEl?.scrollIntoView({ block: "nearest" });
        };

        const closeList = (restoreLabel = true) => {
          listEl.hidden = true;
          isOpen = false;
          searchInput.setAttribute("aria-expanded", "false");
          if (restoreLabel) searchInput.value = labelForId(archetype.value);
        };

        const selectEntry = entry => {
          if (!entry) return;
          archetype.value = entry.id;
          searchInput.value = entry.label;
          closeList(false);
          refresh();
        };

        const syncEntries = preferredId => {
          allEntries = flattenGroups(archetypeGroupsFor(nature.value, family.value));
          const chosen = allEntries.find(entry => entry.id === preferredId) ?? allEntries[0];
          if (chosen) {
            archetype.value = chosen.id;
            searchInput.value = chosen.label;
          }
          closeList(false);
        };

        searchInput.addEventListener("focus", () => {
          searchInput.select();
          openList("");
        });
        searchInput.addEventListener("click", () => {
          if (!isOpen) openList("");
        });
        searchInput.addEventListener("input", () => {
          openList(searchInput.value);
        });
        searchInput.addEventListener("keydown", event => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            if (!isOpen) { openList(searchInput.value); return; }
            if (filteredEntries.length) {
              activeIndex = (activeIndex + 1) % filteredEntries.length;
              renderComboboxList(listEl, filteredEntries, archetype.value, activeIndex);
              listEl.querySelector(".is-active")?.scrollIntoView({ block: "nearest" });
            }
          } else if (event.key === "ArrowUp") {
            event.preventDefault();
            if (!isOpen) { openList(searchInput.value); return; }
            if (filteredEntries.length) {
              activeIndex = (activeIndex - 1 + filteredEntries.length) % filteredEntries.length;
              renderComboboxList(listEl, filteredEntries, archetype.value, activeIndex);
              listEl.querySelector(".is-active")?.scrollIntoView({ block: "nearest" });
            }
          } else if (event.key === "Enter" && isOpen) {
            event.preventDefault();
            event.stopPropagation();
            if (filteredEntries[activeIndex]) selectEntry(filteredEntries[activeIndex]);
            else if (filteredEntries[0]) selectEntry(filteredEntries[0]);
            else closeList(true);
          } else if (event.key === "Escape" && isOpen) {
            event.preventDefault();
            event.stopPropagation();
            closeList(true);
          }
        });
        searchInput.addEventListener("blur", () => {
          setTimeout(() => {
            if (!combobox.contains(document.activeElement)) closeList(true);
          }, 0);
        });
        listEl.addEventListener("mousedown", event => {
          event.preventDefault();
          const option = event.target.closest(".cofd-npc-combobox-option");
          if (!option) return;
          const entry = filteredEntries[Number(option.dataset.index)];
          selectEntry(entry);
        });
        clearButton.addEventListener("mousedown", event => {
          event.preventDefault();
          searchInput.value = "";
          searchInput.focus();
          openList("");
        });

        nature.addEventListener("change", () => {
          const powers = tiersForActorType(nature.value, actorType);
          tier.innerHTML = optionsContent(powers, defaultTierFor(nature.value, actorType, tier.value));
          family.innerHTML = familyOptions(nature.value);
          familyLabel.textContent = GROUP_FIELD_LABELS[nature.value] ?? "Famille d’archétypes";
          syncEntries(defaultArchetype(nature.value));
        });
        family.addEventListener("change", () => {
          syncEntries(archetype.value);
        });
        form.addEventListener("change", event => {
          if (event.target === searchInput) return;
          refresh();
        });
        form.querySelector(".cofd-npc-variant").addEventListener("click", () => {
          seed = (seed + 0x9e3779b9) >>> 0;
          refresh();
        });
        refresh();
      }
    });
    if (!choice || typeof choice !== "object") return;
    if (targetActor) {
      const actor = await applyNPC(targetActor, choice);
      ui.notifications.info(`PNJ mis à jour : ${actor.name}`);
    } else {
      const actor = await createNPC(choice);
      ui.notifications.info(`PNJ créé : ${actor.name}`);
      actor.sheet.render(true);
    }
  } finally {
    dialogOpen = false;
  }
}

function getActorFromApp(app) {
  if (app?.actor?.documentName === "Actor") return app.actor;
  if (app?.document?.documentName === "Actor") return app.document;
  if (app?.object?.documentName === "Actor") return app.object;
  return null;
}

function rootElement(value) {
  if (!value) return null;
  if (value instanceof HTMLElement) return value;
  if (value[0] instanceof HTMLElement) return value[0];
  return null;
}

function findHeader(app, renderedElement) {
  if (app?.window?.header instanceof HTMLElement) return app.window.header;
  const appRoot = rootElement(app?.element);
  if (appRoot) {
    const header = appRoot.querySelector(".window-header");
    if (header) return header;
  }
  const renderRoot = rootElement(renderedElement);
  if (renderRoot) {
    const localHeader = renderRoot.querySelector(".window-header");
    if (localHeader) return localHeader;
    const windowApp = renderRoot.closest(".window-app, .application");
    const parentHeader = windowApp?.querySelector(".window-header");
    if (parentHeader) return parentHeader;
  }
  return null;
}

function injectSheetButton(app, renderedElement) {
  if (!game.user.isGM) return;
  const actor = getActorFromApp(app);
  if (!actor || !SUPPORTED_ACTOR_TYPES.has(actor.type)) return;
  if (app?.isEditable === false) return;
  if (!actor.canUserModify?.(game.user, "update") && !actor.isOwner) return;
  const header = findHeader(app, renderedElement);
  if (!header || header.querySelector(".cofd-npc-sheet-button")) return;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "cofd-npc-sheet-button";
  button.title = "PNJ Express — Générer sur cette fiche";
  button.dataset.tooltip = "PNJ Express — Générer sur cette fiche";
  button.setAttribute("aria-label", "PNJ Express — Générer sur cette fiche");
  button.innerHTML = '<i class="fa-solid fa-bolt" inert></i>';
  button.addEventListener("click", event => {
    event.preventDefault();
    event.stopPropagation();
    openGenerator(actor).catch(error => {
      console.error(ID, error);
      ui.notifications.error(error.message);
    });
  });
  const closeButton = header.querySelector("button[data-action='close'], .close, [data-action='close']");
  if (closeButton?.parentElement === header) header.insertBefore(button, closeButton);
  else header.append(button);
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
  game.modules.get(ID).api = { generateNPC, createNPC, applyNPC, archetypesFor, powerOptionsFor, nameOrigins: NAME_ORIGINS, open: openGenerator };
  Hooks.on("renderActorDirectory", injectButton);
  Hooks.on("renderActorSheet", injectSheetButton);
  Hooks.on("renderActorSheetV2", injectSheetButton);
  Hooks.on("renderApplicationV1", (app, html) => {
    if (getActorFromApp(app)) injectSheetButton(app, html);
  });
  Hooks.on("renderApplicationV2", (app, element) => {
    if (getActorFromApp(app)) injectSheetButton(app, element);
  });
}

if (game.ready) init();
else Hooks.once("init", init);
