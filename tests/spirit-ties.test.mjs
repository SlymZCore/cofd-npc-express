import test from "node:test";
import assert from "node:assert/strict";
import { archetypesFor } from "../scripts/nature-archetypes.mjs";
import { generateNPC } from "../scripts/generate.mjs";
import { SPIRIT_ROWS, LEGACY_SPIRIT_TIES } from "../scripts/spirit-archetypes.mjs";

const make = (nature, archetype, tier = "novice") => generateNPC({ nature, archetype, tier, seed: 1 });
const specialized = [...SPIRIT_ROWS.map(([id]) => id), ...Object.keys(LEGACY_SPIRIT_TIES)];

test("chaque esprit généré porte son Interdit et son Fléau, sur la fiche et dans le résumé", () => {
  for (const id of Object.keys(archetypesFor("spirit"))) {
    const { actor, summary } = make("spirit", id);
    assert.ok(actor.system.bans?.endsWith("."), `${id} : Interdit`);
    assert.ok(actor.system.banes?.endsWith("."), `${id} : Fléau`);
    assert.deepEqual([summary.ban, summary.bane], [actor.system.bans, actor.system.banes]);
    assert.ok(!/undefined|null/.test(summary.note), id);
  }
});

test("les 164 esprits spécialisés ont chacun un Interdit et un Fléau distincts", () => {
  const made = specialized.map(id => make("spirit", id).actor.system);
  assert.equal(made.length, 164);
  const repeated = key => made.map(system => system[key]).filter((value, index, all) => all.indexOf(value) !== index);
  assert.deepEqual([repeated("bans"), repeated("banes")], [[], []]);
});

test("fantômes et anges gardent les leurs", () => {
  for (const nature of ["ghost", "angel"]) {
    const { actor, summary } = make(nature, Object.keys(archetypesFor(nature))[0]);
    assert.ok(actor.system.bans && actor.system.banes);
    assert.equal(summary.bane, undefined);
  }
});
