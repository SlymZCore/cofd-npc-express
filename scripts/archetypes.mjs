export const NATURES = {
  mortal: "Humain",
  hunter: "Chasseur de monstres",
  wolfblooded: "Sang-de-Loup",
  ghoul: "Goule",
  werewolf: "Uratha",
  vampire: "Vampire",
  mage: "Mage",
  demon: "Déchu",
  spirit: "Esprit",
  ghost: "Fantôme",
  angel: "Ange",
  nightmare: "Cauchemar bref"
};

// Les budgets de traits et cibles de réserves sont des repères de PNJ.
export const TIERS = {
  extra: { label: "Figurant", rank: 1, ephemeral: 1, attributes: 8, skills: 8, merits: 2, pools: [5, 4, 3], combat: 2, will: 0 },
  novice: { label: "Novice", rank: 1, ephemeral: 1, attributes: 10, skills: 13, merits: 4, pools: [6, 5, 4], combat: 3, will: 1 },
  trained: { label: "Confirmé", rank: 2, ephemeral: 2, attributes: 12, skills: 18, merits: 5, pools: [7, 6, 5], combat: 4, will: 2 },
  veteran: { label: "Vétéran", rank: 3, ephemeral: 3, attributes: 15, skills: 22, merits: 7, pools: [8, 7, 6], combat: 5, will: 3 },
  elder: { label: "Ancien", rank: 5, ephemeral: 4, attributes: 19, skills: 30, merits: 9, pools: [10, 8, 7], combat: 6, will: 4 },
  legend: { label: "Légende", rank: 7, ephemeral: 5, attributes: 24, skills: 38, merits: 12, pools: [12, 10, 8], combat: 7, will: 5 }
};

export const ATTRIBUTES = {
  physical: ["strength", "dexterity", "stamina"],
  mental: ["intelligence", "wits", "resolve"],
  social: ["presence", "manipulation", "composure"]
};

export const SKILLS = {
  physical: ["athletics", "brawl", "drive", "firearms", "larceny", "stealth", "survival", "weaponry"],
  mental: ["academics", "computer", "crafts", "investigation", "medicine", "occult", "politics", "science"],
  social: ["animalKen", "empathy", "expression", "intimidation", "persuasion", "socialize", "streetwise", "subterfuge"]
};

function action(label, attribute, skill, specialty) {
  return { label, attribute, skill, specialty };
}

function archetype(label, family, actions, combat, merits, motive, retreat, implementsUsed = []) {
  return { label, family, actions, combat, merits, motive, retreat, implementsUsed };
}

export const ARCHETYPES = {
  witness: archetype("Témoin du quartier", "social", [
    action("Reconnaître les habitués", "wits", "streetwise", "Le quartier"),
    action("Retrouver un passage discret", "wits", "survival", "Milieu urbain"),
    action("Sentir une mauvaise intention", "wits", "empathy", "Menaces voilées")
  ], "brawl", ["contacts", "direction", "danger"], "Protéger ses habitudes et ses proches.", "Se retire dès que la situation devient violente."),
  investigator: archetype("Enquêteur", "investigation", [
    action("Reconstituer les faits", "intelligence", "investigation", "Scène de crime"),
    action("Suivre une filature", "wits", "stealth", "Filature"),
    action("Repérer un mensonge", "wits", "empathy", "Interrogatoire")
  ], "brawl", ["eidetic", "contacts", "danger", "reflex"], "Recouper assez d’indices pour nommer un responsable.", "Change de piste si les preuves contredisent sa théorie."),
  tracker: archetype("Traqueur", "hunt", [
    action("Suivre une piste", "wits", "survival", "Pistage"),
    action("Préparer une approche discrète", "dexterity", "stealth", "Embuscade"),
    action("Traverser un terrain hostile", "stamina", "athletics", "Endurance")
  ], "brawl", ["direction", "fleet", "stamina", "danger"], "Isoler sa proie avant qu’elle trouve du secours.", "Rompt la poursuite si le terrain expose sa meute."),
  bodyguard: archetype("Garde du corps", "combat", [
    action("Intercepter au corps à corps", "strength", "brawl", "Protection rapprochée"),
    action("Repérer une menace", "wits", "investigation", "Surveillance"),
    action("Évacuer sous pression", "dexterity", "athletics", "Repli")
  ], "brawl", ["danger", "reflex", "stamina", "fleet"], "Ramener la personne protégée vivante.", "Se replie dès que la personne protégée peut sortir.", ["vest"]),
  enforcer: archetype("Homme de main", "combat", [
    action("Imposer une menace", "presence", "intimidation", "Pression"),
    action("Maîtriser un adversaire", "strength", "brawl", "Lutte"),
    action("Tirer sous pression", "dexterity", "firearms", "Tir rapproché")
  ], "firearms", ["stamina", "reflex", "danger", "contacts"], "Faire respecter la consigne de son employeur.", "Décroche quand son employeur retire son soutien.", ["pistol", "vest"]),
  soldier: archetype("Soldat", "combat", [
    action("Tirer avec précision", "dexterity", "firearms", "Tir sous pression"),
    action("Prendre une position", "dexterity", "athletics", "Franchissement"),
    action("Repérer un mouvement suspect", "wits", "investigation", "Surveillance")
  ], "firearms", ["reflex", "danger", "stamina", "fleet"], "Tenir sa position et protéger son unité.", "Se replie pour éviter l’encerclement.", ["pistol", "vest"]),
  broker: archetype("Courtier de pactes", "social", [
    action("Négocier un engagement", "manipulation", "persuasion", "Marchandage"),
    action("Cacher le vrai prix", "manipulation", "subterfuge", "Demi-vérités"),
    action("Recueillir un secret", "wits", "streetwise", "Informateurs")
  ], "brawl", ["contacts", "resources", "safe", "eidetic"], "Obtenir une dette qu’il pourra réclamer plus tard.", "Rompt les pourparlers si la preuve de ses engagements sort au jour."),
  leader: archetype("Chef de faction", "social", [
    action("Rallier des soutiens", "presence", "persuasion", "Discours"),
    action("Prévoir les alliances", "intelligence", "politics", "Rapports de force"),
    action("Mobiliser son cercle", "manipulation", "socialize", "Réseau")
  ], "brawl", ["contacts", "resources", "safe", "danger"], "Conserver l’appui de sa faction.", "Négocie dès que ses alliés commencent à faire défection."),
  infiltrator: archetype("Infiltrateur", "stealth", [
    action("Se glisser hors de vue", "dexterity", "stealth", "Intrusion"),
    action("Contourner un verrou", "dexterity", "larceny", "Serrures"),
    action("Soutenir une fausse identité", "manipulation", "subterfuge", "Imitation")
  ], "weaponry", ["reflex", "fleet", "danger", "contacts"], "Entrer, emporter une preuve et sortir.", "Abandonne l’objet si son identité risque d’être révélée.", ["knife"]),
  occultist: archetype("Occultiste", "occult", [
    action("Identifier un phénomène", "intelligence", "occult", "Rituels"),
    action("Recouper les sources", "intelligence", "academics", "Textes anciens"),
    action("Remarquer un signe surnaturel", "wits", "investigation", "Indices occultes")
  ], "brawl", ["eidetic", "contacts", "common", "safe"], "Comprendre le prix d’un rituel avant son terme.", "Interrompt le rituel si le prix menace un proche."),
  medic: archetype("Soignant", "support", [
    action("Diagnostiquer une blessure", "intelligence", "medicine", "Traumatologie"),
    action("Stabiliser sous pression", "wits", "medicine", "Urgences"),
    action("Rassurer un témoin", "presence", "empathy", "Choc")
  ], "brawl", ["common", "eidetic", "stamina", "contacts"], "Éviter une victime de plus.", "Quitte la scène après avoir mis les blessés à l’abri."),
  technician: archetype("Technicien", "support", [
    action("Réparer un appareil", "intelligence", "crafts", "Électronique"),
    action("Lire une trace numérique", "intelligence", "computer", "Journaux système"),
    action("Improviser un outil", "wits", "crafts", "Dépannage")
  ], "brawl", ["eidetic", "common", "resources", "contacts"], "Identifier la panne et sauvegarder le matériel.", "Évacue dès qu’il a sauvé les données utiles."),
  predator: archetype("Prédateur", "hunt", [
    action("Saisir une cible isolée", "strength", "brawl", "Prédation"),
    action("Approcher sans bruit", "dexterity", "stealth", "Embuscade"),
    action("Retrouver une proie en fuite", "wits", "survival", "Pistage")
  ], "brawl", ["danger", "fleet", "stamina", "reflex"], "Saisir une proie sans alerter son entourage.", "Abandonne la proie si elle retrouve un groupe.")
};

export const COMBAT = {
  brawl: action("Bagarre", "strength", "brawl", "Corps à corps"),
  firearms: action("Tir", "dexterity", "firearms", "Tir sous pression"),
  weaponry: action("Mêlée", "strength", "weaponry", "Arme prête")
};

export const ALIASES = ["du Passage", "des Verrières", "de la Veille", "du Déversoir", "des Archives", "de la Traverse"];
