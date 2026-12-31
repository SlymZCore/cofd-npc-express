import { ARCHETYPES, COMBAT } from "./archetypes.mjs";
import { LEGACY_SPIRIT_FAMILIES, LEGACY_SPIRIT_TIES, SPIRIT_FAMILIES, SPIRIT_PROFILES, SPIRIT_ROWS } from "./spirit-archetypes.mjs";
import { EXPANDED_NATURES, PROFILE_GROUPS, expandedArchetypesFor } from "./expanded-archetypes.mjs";
import { GROUP_FIELD_LABELS, natureFamily } from "./archetype-families.mjs";

const frenchOrder = new Intl.Collator("fr");

// Each row supplies the two actions that define the archetype in play. The
// common profile provides secondary competencies, equipment and retreat logic.
const rows = {
  mortal: [
    ["street-witness", "Facteur", "witness", ["wits", "streetwise", "Repérer les habitudes du quartier"], ["composure", "empathy", "Se faire écouter sans attirer l’attention"]],
    ["caretaker", "Concierge d’immeuble", "witness", ["wits", "investigation", "Repérer un passage inhabituel"], ["intelligence", "crafts", "Rétablir l’accès à un local"]],
    ["shopkeeper", "Commerçant de nuit", "broker", ["manipulation", "persuasion", "Marchander sans perdre le client"], ["wits", "streetwise", "Reconnaître les habitués de nuit"]],
    ["reporter", "Journaliste d’enquête", "investigator", ["intelligence", "investigation", "Recouper des témoignages"], ["presence", "expression", "Publier un récit convaincant"]],
    ["photographer", "Photographe de terrain", "investigator", ["dexterity", "crafts", "Obtenir une image exploitable"], ["wits", "stealth", "Se fondre dans un attroupement"]],
    ["restorer", "Restaurateur d’archives", "technician", ["intelligence", "academics", "Dater une pièce d’archive"], ["dexterity", "crafts", "Restaurer un document fragile"]],
    ["coroner", "Médecin légiste", "medic", ["intelligence", "medicine", "Établir la cause d’un décès"], ["wits", "investigation", "Préserver les indices sur un corps"]],
    ["paramedic", "Secouriste", "medic", ["wits", "medicine", "Trier les blessés à l’arrivée"], ["stamina", "athletics", "Évacuer un blessé à pied"]],
    ["lawyer", "Avocat", "broker", ["intelligence", "academics", "Démonter un argument juridique"], ["presence", "persuasion", "Négocier un délai"]],
    ["activist", "Syndicaliste", "leader", ["presence", "expression", "Mobiliser des voisins"], ["manipulation", "politics", "Négocier avec la mairie"]],
    ["officer", "Policier de patrouille", "soldier", ["wits", "investigation", "Évaluer une intervention"], ["presence", "persuasion", "Calmer une altercation"]],
    ["security", "Agent de sécurité", "bodyguard", ["wits", "investigation", "Surveiller des accès"], ["presence", "intimidation", "Faire respecter un périmètre"]],
    ["courier", "Coursier", "tracker", ["wits", "streetwise", "Trouver un itinéraire de secours"], ["dexterity", "athletics", "Passer avant la fermeture"]],
    ["driver", "Chauffeur indépendant", "technician", ["dexterity", "drive", "Semer un véhicule suiveur"], ["wits", "streetwise", "Lire la circulation de nuit"]],
    ["locksmith", "Serrurier", "infiltrator", ["dexterity", "larceny", "Examiner une serrure forcée"], ["intelligence", "crafts", "Fabriquer une pièce de remplacement"]],
    ["social-engineer", "Commercial", "broker", ["manipulation", "subterfuge", "Soutenir une couverture improvisée"], ["wits", "empathy", "Repérer une personne crédule"]],
    ["stagehand", "Régisseur de théâtre", "technician", ["intelligence", "crafts", "Remettre une installation en service"], ["wits", "expression", "Coordonner les coulisses"]],
    ["ranger", "Garde forestier", "tracker", ["wits", "survival", "Lire des traces en forêt"], ["intelligence", "animalKen", "Reconnaître un animal dérangé"]],
    ["lab-analyst", "Analyste de laboratoire", "technician", ["intelligence", "science", "Identifier un échantillon"], ["resolve", "investigation", "Poursuivre un protocole minutieux"]],
    ["reach-out", "Médiateur social", "medic", ["presence", "empathy", "Établir un contact avec une personne isolée"], ["manipulation", "socialize", "Mettre d’accord deux services"]]
  ],
  hunter: [
    ["cell-scout", "Éclaireur de cellule", "tracker", ["wits", "survival", "Repérer une piste surnaturelle"], ["dexterity", "stealth", "Reconnaître le terrain sans contact"]],
    ["field-leader", "Chef d’intervention", "leader", ["presence", "expression", "Donner un ordre sous pression"], ["resolve", "investigation", "Maintenir le cap de l’enquête"]],
    ["witchwatch", "Guetteur de sorcellerie", "occultist", ["wits", "occult", "Repérer les préparatifs d’un sort"], ["intelligence", "investigation", "Relier des phénomènes récurrents"]],
    ["blood-investigator", "Enquêteur sur les disparitions", "investigator", ["intelligence", "investigation", "Relier des disparitions à un prédateur"], ["wits", "empathy", "Entendre un survivant sans le brusquer"]],
    ["gravewatch", "Veilleur de cimetière", "occultist", ["intelligence", "occult", "Identifier un ancrage funéraire"], ["wits", "survival", "Repérer un passage hors des allées"]],
    ["threshold-warden", "Protecteur de refuge", "bodyguard", ["wits", "investigation", "Détecter une intrusion au refuge"], ["strength", "brawl", "Intercepter un intrus"]],
    ["containment", "Agent de contention", "bodyguard", ["strength", "athletics", "Maintenir une issue verrouillée"], ["strength", "brawl", "Immobiliser une créature"]],
    ["marksman", "Tireur de couverture", "soldier", ["dexterity", "firearms", "Couvrir la retraite de la cellule"], ["wits", "survival", "Trouver une position discrète"]],
    ["tracker-informant", "Informateur du milieu", "broker", ["manipulation", "streetwise", "Interroger un réseau discret"], ["wits", "subterfuge", "Repérer une taupe"]],
    ["interrogator", "Interrogateur de créatures", "investigator", ["manipulation", "intimidation", "Déstabiliser une créature interrogée"], ["wits", "empathy", "Distinguer terreur et tromperie"]],
    ["relic-custodian", "Conservateur de reliques", "occultist", ["intelligence", "academics", "Attribuer une relique à sa tradition"], ["resolve", "occult", "Sécuriser une pièce dangereuse"]],
    ["trapwright", "Constructeur de pièges", "technician", ["intelligence", "crafts", "Monter un dispositif de contention"], ["wits", "survival", "Choisir un passage obligé"]],
    ["radio-watch", "Opérateur radio", "technician", ["intelligence", "computer", "Recouper des signalements distants"], ["wits", "crafts", "Rétablir des communications"]],
    ["digital-tracer", "Analyste de vidéos et traces", "investigator", ["intelligence", "computer", "Suivre une empreinte numérique"], ["wits", "investigation", "Relever un détail dans une vidéo"]],
    ["field-doctor", "Médecin de cellule", "medic", ["wits", "medicine", "Stabiliser une blessure inhabituelle"], ["intelligence", "science", "Comparer un agent contaminant"]],
    ["survivor-keeper", "Accompagnateur de survivants", "medic", ["presence", "empathy", "Rassurer un survivant"], ["manipulation", "persuasion", "Obtenir l’accord pour l’exfiltration"]],
    ["undercover", "Infiltré dans un culte", "infiltrator", ["manipulation", "subterfuge", "Tenir le rôle d’un initié"], ["intelligence", "occult", "Reconnaître les symboles du culte"]],
    ["driver-cell", "Chauffeur d’exfiltration", "tracker", ["dexterity", "drive", "Sortir d’une poursuite"], ["wits", "streetwise", "Choisir une route de repli"]],
    ["gear-chief", "Intendant de cellule", "technician", ["intelligence", "crafts", "Préparer du matériel fiable"], ["manipulation", "persuasion", "Obtenir un accès logistique"]],
    ["treaty-hunter", "Négociateur de trêve", "broker", ["presence", "persuasion", "Obtenir une trêve vérifiable"], ["intelligence", "occult", "Évaluer le prix du pacte"]]
  ],
  wolfblooded: [
    ["celestial-medium", "Médium de meute", "occultist", ["wits", "occult", "Reconnaître la voix d’un esprit"], ["resolve", "empathy", "Garder son calme lorsqu’il parle"], "medium"],
    ["veil-lookout", "Guetteur du Crépuscule", "investigator", ["wits", "investigation", "Déceler une présence incorporelle"], ["composure", "occult", "Identifier ce qu’elle observe"], "sight"],
    ["den-healer", "Soigneur du repaire", "medic", ["wits", "medicine", "Soigner avant le retour de la meute"], ["presence", "empathy", "Calmer un blessé en crise"], "hands"],
    ["den-keeper", "Gardien du repaire", "bodyguard", ["wits", "investigation", "Repérer une intrusion au repaire"], ["stamina", "brawl", "Tenir l’accès malgré les coups"], "flesh"],
    ["street-kin", "Relais de quartier", "witness", ["wits", "streetwise", "Apprendre ce que les voisins ont vu"], ["manipulation", "socialize", "Étouffer une rumeur"], "sight"],
    ["locus-host", "Hôte d’un locus", "occultist", ["intelligence", "occult", "Interpréter les signes du locus"], ["presence", "persuasion", "Obtenir la patience d’un esprit"], "medium"],
    ["night-messenger", "Messager de meute", "tracker", ["dexterity", "drive", "Franchir le territoire rapidement"], ["wits", "survival", "Retrouver un rendez-vous déplacé"], "sight"],
    ["lock-handler", "Ouvreur d’accès", "infiltrator", ["dexterity", "larceny", "Franchir une serrure sans trace"], ["dexterity", "stealth", "Ouvrir une voie au reste de la meute"], "hands"],
    ["bone-artisan", "Artisan des os", "technician", ["dexterity", "crafts", "Préparer un support rituel"], ["intelligence", "occult", "Choisir les matières correspondantes"], "hands"],
    ["family-fixer", "Protecteur de famille", "broker", ["manipulation", "persuasion", "Éloigner une menace de la famille"], ["wits", "empathy", "Déceler une peur étouffée"], "medium"],
    ["territory-guide", "Guide du territoire", "tracker", ["wits", "survival", "Guider la meute hors des sentiers"], ["intelligence", "streetwise", "Éviter les accès surveillés"], "flesh"],
    ["host-researcher", "Enquêteur sur les Hôtes", "investigator", ["intelligence", "investigation", "Relier des signes d’infestation"], ["wits", "occult", "Reconnaître la nature de l’Hôte"], "sight"],
    ["kennel-friend", "Maître-chien de meute", "tracker", ["manipulation", "animalKen", "Diriger un chien de piste"], ["wits", "survival", "Reprendre une piste perdue"], "flesh"],
    ["quiet-watcher", "Sentinelle silencieuse", "infiltrator", ["dexterity", "stealth", "Observer un lieu sans se signaler"], ["wits", "investigation", "Compter les allées et venues"], "sight"],
    ["pack-diplomat", "Envoyé de la meute", "broker", ["presence", "persuasion", "Convaincre une meute voisine"], ["manipulation", "empathy", "Trouver un terrain d’entente"], "medium"],
    ["pack-driver", "Chauffeur de meute", "technician", ["dexterity", "drive", "Extraire la meute sous pression"], ["intelligence", "crafts", "Garder le véhicule roulant"], "hands"],
    ["pack-recorder", "Archiviste de meute", "occultist", ["intelligence", "academics", "Retracer une dette ancienne"], ["wits", "occult", "Reconnaître un serment oublié"], "sight"],
    ["pack-mesher", "Relais numérique", "technician", ["intelligence", "computer", "Effacer une image compromettante"], ["wits", "investigation", "Retrouver une copie"], "hands"],
    ["moon-sensitive", "Témoin des présages lunaires", "occultist", ["wits", "occult", "Interpréter un présage de Lune"], ["composure", "empathy", "Écouter malgré l’inquiétude"], "medium"],
    ["pack-brawler", "Videur de la meute", "enforcer", ["strength", "brawl", "Écarter une menace de la porte"], ["presence", "intimidation", "Imposer le calme avant la bagarre"], "flesh"]
  ],
  ghoul: [
    ["day-warden", "Gardien diurne", "bodyguard", ["wits", "investigation", "Détecter une intrusion pendant le sommeil"], ["strength", "brawl", "Repousser l’intrus du refuge"], "warden"],
    ["day-courier", "Coursier diurne", "tracker", ["dexterity", "drive", "Déplacer un pli en plein jour"], ["wits", "streetwise", "Remarquer une filature"], "runner"],
    ["armored-retainer", "Garde du corps lié", "soldier", ["dexterity", "firearms", "Couvrir l’évacuation du maître"], ["dexterity", "athletics", "Tenir le rythme de la fuite"], "fighter"],
    ["blood-attendant", "Intendant de la Vitae", "medic", ["intelligence", "medicine", "Surveiller l’état d’un donneur"], ["presence", "empathy", "Apaiser un donneur inquiet"], "warden"],
    ["estate-manager", "Intendant du domaine", "broker", ["intelligence", "politics", "Gérer les appuis du domaine"], ["manipulation", "persuasion", "Éviter une inspection embarrassante"], "veil"],
    ["lawful-face", "Mandataire juridique", "broker", ["intelligence", "academics", "Donner une base solide à un contrat"], ["manipulation", "subterfuge", "Dissimuler l’identité du bénéficiaire"], "veil"],
    ["mortuary-hand", "Auxiliaire funéraire", "medic", ["intelligence", "medicine", "Examiner discrètement un cadavre"], ["dexterity", "stealth", "Garder un transfert hors de vue"], "veil"],
    ["surveillance", "Opérateur de vidéosurveillance", "technician", ["intelligence", "computer", "Suivre une cible par les caméras"], ["wits", "investigation", "Distinguer une anomalie d’une panne"], "veil"],
    ["occult-retainer", "Assistant des rites", "occultist", ["intelligence", "occult", "Préparer les instruments d’un rite"], ["resolve", "academics", "Conserver un protocole exact"], "warden"],
    ["canine-handler", "Maître de chenil", "tracker", ["manipulation", "animalKen", "Diriger les chiens du domaine"], ["wits", "survival", "Suivre un fugitif à travers le parc"], "runner"],
    ["debtor-agent", "Agent de recouvrement", "enforcer", ["presence", "intimidation", "Faire présenter une dette"], ["wits", "streetwise", "Localiser un débiteur"], "fighter"],
    ["club-doorman", "Portier de club", "bodyguard", ["wits", "empathy", "Repérer une présence menaçante"], ["strength", "brawl", "Sortir un fauteur de trouble"], "fighter"],
    ["club-manager", "Gérant de club", "leader", ["manipulation", "socialize", "Guider discrètement les invités"], ["wits", "streetwise", "Gérer la réputation du lieu"], "veil"],
    ["private-detective", "Détective sous contrat", "investigator", ["intelligence", "investigation", "Recouper les affaires du maître"], ["dexterity", "stealth", "Poursuivre une filature diurne"], "runner"],
    ["false-documents", "Faussaire d’identités", "infiltrator", ["intelligence", "crafts", "Produire des papiers cohérents"], ["manipulation", "subterfuge", "Soutenir une identité fabriquée"], "veil"],
    ["recovery-driver", "Chauffeur de récupération", "technician", ["dexterity", "drive", "Extraire un passager endormi"], ["wits", "streetwise", "Contourner un contrôle"], "runner"],
    ["counter-intrusion", "Contre-espion du refuge", "infiltrator", ["wits", "investigation", "Repérer des traces d’effraction"], ["dexterity", "larceny", "Neutraliser une intrusion discrètement"], "veil"],
    ["negotiator-retainer", "Négociant en faveurs", "broker", ["manipulation", "persuasion", "Obtenir une faveur avec peu de moyens"], ["presence", "empathy", "Savoir quel service offrir"], "warden"],
    ["personal-aide", "Secrétaire au courant", "broker", ["intelligence", "academics", "Suivre l’agenda de plusieurs identités"], ["manipulation", "subterfuge", "Répondre au nom du maître"], "veil"],
    ["independent-ghoul", "Goule indépendante", "tracker", ["wits", "streetwise", "Trouver une nouvelle source de Vitae"], ["composure", "subterfuge", "Cacher l’urgence de sa dépendance"], "runner"]
  ],
  werewolf: [
    ["spiritspeaker", "Ithaeur · Interprète des esprits", "occultist", ["wits", "occult", "Lire une influence du Hisil"], ["presence", "persuasion", "Négocier avec un esprit dormant"], "Ithaeur"],
    ["locus-warden", "Ithaeur · Gardien du locus", "bodyguard", ["intelligence", "occult", "Éprouver les protections du locus"], ["wits", "survival", "Repérer une brèche dans le territoire"], "Ithaeur"],
    ["fetish-crafter", "Ithaeur · Artisan de fétiches", "technician", ["intelligence", "crafts", "Fabriquer un foyer pour un esprit"], ["resolve", "occult", "Conduire le travail rituel"], "Ithaeur"],
    ["shadow-guide", "Ithaeur · Guide du Hisil", "tracker", ["wits", "occult", "Identifier un passage dans le Voile"], ["wits", "survival", "Orienter la Chasse dans l’Ombre"], "Ithaeur"],
    ["pack-arbiter", "Elodoth · Arbitre de meute", "broker", ["wits", "empathy", "Repérer une clause dissimulée"], ["resolve", "persuasion", "Fixer un serment tenable"], "Elodoth"],
    ["boundary-diplomat", "Elodoth · Diplomate des frontières", "leader", ["presence", "persuasion", "Négocier une limite de territoire"], ["intelligence", "politics", "Cartographier les obligations"], "Elodoth"],
    ["blood-witness", "Elodoth · Témoin des serments", "investigator", ["wits", "empathy", "Démêler deux récits incompatibles"], ["intelligence", "academics", "Rappeler le précédent d’un serment"], "Elodoth"],
    ["oathkeeper", "Elodoth · Garant des trêves", "broker", ["resolve", "persuasion", "Obtenir une promesse mesurable"], ["manipulation", "socialize", "Faire revenir les parties à la table"], "Elodoth"],
    ["war-singer", "Cahalith · Héraut de guerre", "leader", ["presence", "expression", "Porter la voix de la meute en combat"], ["presence", "intimidation", "Ébranler un adversaire par le cri"], "Cahalith"],
    ["legend-keeper", "Cahalith · Gardien des récits", "occultist", ["presence", "expression", "Raconter une Chasse mémorable"], ["intelligence", "academics", "Comparer deux versions d’une légende"], "Cahalith"],
    ["dream-tracker", "Cahalith · Chasseur de rêves", "investigator", ["manipulation", "empathy", "Lire les peurs d’une proie"], ["wits", "occult", "Reconnaître une piste onirique"], "Cahalith"],
    ["morale-keeper", "Cahalith · Voix du refuge", "medic", ["presence", "expression", "Rendre son courage à la meute"], ["composure", "empathy", "Soutenir un compagnon en crise"], "Cahalith"],
    ["full-moon-vanguard", "Rahu · Avant-garde", "bodyguard", ["strength", "brawl", "Briser la ligne adverse"], ["stamina", "athletics", "Tenir le premier contact"], "Rahu"],
    ["duel-champion", "Rahu · Champion de duel", "enforcer", ["strength", "brawl", "Imposer le rythme du duel aux griffes"], ["wits", "brawl", "Lire la garde de l’adversaire"], "Rahu"],
    ["rampart", "Rahu · Rempart de meute", "bodyguard", ["strength", "brawl", "Intercepter une attaque proche"], ["stamina", "survival", "Encaisser pendant le repli"], "Rahu"],
    ["war-tracker", "Rahu · Chasseur de guerre", "predator", ["strength", "brawl", "Accomplir la mise à terre"], ["wits", "survival", "Lire une piste laissée sous la pression"], "Rahu"],
    ["silent-first", "Irraka · Premier coup", "predator", ["dexterity", "stealth", "Se placer pour une embuscade"], ["strength", "brawl", "Frapper avant le cri d’alarme"], "Irraka"],
    ["trail-runner", "Irraka · Limier de la Fuite", "tracker", ["wits", "survival", "Reprendre une piste rompue"], ["dexterity", "athletics", "Contourner les obstacles en poursuite"], "Irraka"],
    ["crossing-scout", "Irraka · Éclaireur des passages", "infiltrator", ["dexterity", "stealth", "Compter les gardes sans être remarqué"], ["wits", "investigation", "Trouver une issue de traverse"], "Irraka"],
    ["edge-walker", "Irraka · Ombre du milieu urbain", "witness", ["wits", "streetwise", "Trouver une piste dans la foule"], ["dexterity", "stealth", "Échapper au souvenir d’un témoin"], "Irraka"]
  ],
  vampire: [
    ["prince", "Ventrue · Prince de domaine", "leader", ["presence", "politics", "Tenir son domaine par les alliances"], ["intelligence", "expression", "Formuler un ordre précis"], "ventrue-rule"],
    ["dominion-debtor", "Ventrue · Maître des dettes", "broker", ["manipulation", "persuasion", "Rappeler une dette sans preuve"], ["intelligence", "subterfuge", "Préparer un ordre dormant"], "ventrue-rule"],
    ["ghoul-warden", "Ventrue · Patron de goules", "bodyguard", ["intelligence", "expression", "Donner des consignes aux serviteurs"], ["wits", "empathy", "Déceler une loyauté qui faiblit"], "ventrue-hold"],
    ["animal-warden", "Ventrue · Gardien du chenil", "tracker", ["manipulation", "animalKen", "Obtenir la vigilance des chiens"], ["wits", "survival", "Suivre un intrus jusqu’à la sortie"], "ventrue-beast"],
    ["mekhet-seer", "Mekhet · Lecteur de traces", "investigator", ["wits", "occult", "Interroger l’empreinte d’un objet"], ["intelligence", "empathy", "Débusquer une vérité cachée"], "mekhet-eye"],
    ["mekhet-archivist", "Mekhet · Archiviste du sang", "occultist", ["intelligence", "academics", "Dater une trace de la Famille"], ["wits", "occult", "Lire l’histoire d’une relique"], "mekhet-eye"],
    ["mekhet-shadow", "Mekhet · Filature invisible", "infiltrator", ["dexterity", "stealth", "Soutenir une filature sans être vu"], ["wits", "larceny", "Cacher un objet compromettant"], "mekhet-veil"],
    ["mekhet-network", "Mekhet · Intermédiaire de secrets", "broker", ["intelligence", "empathy", "Détecter ce que chacun cache"], ["manipulation", "streetwise", "Vendre un secret au bon acheteur"], "mekhet-eye"],
    ["daeva-host", "Daeva · Hôte de salon", "leader", ["presence", "socialize", "Devenir le centre de la réception"], ["presence", "empathy", "Obtenir les confidences d’un invité"], "daeva-court"],
    ["daeva-tempter", "Daeva · Confident de nuit", "broker", ["presence", "empathy", "Faire parler une personne qui hésite"], ["manipulation", "subterfuge", "Garder le vrai motif secret"], "daeva-court"],
    ["daeva-duelist", "Daeva · Duelliste de cour", "bodyguard", ["strength", "weaponry", "Battre un rival en duel"], ["dexterity", "athletics", "Se déplacer hors de sa garde"], "daeva-duel"],
    ["daeva-closer", "Daeva · Prédateur de foule", "predator", ["presence", "socialize", "Isoler une proie dans la foule"], ["dexterity", "stealth", "Disparaître après avoir chassé"], "daeva-court"],
    ["gangrel-border", "Gangrel · Prédateur des marges", "predator", ["wits", "survival", "Suivre une proie dans un terrain encombré"], ["strength", "brawl", "La maîtriser hors de vue"], "gangrel-body"],
    ["gangrel-keeper", "Gangrel · Maître des bêtes", "tracker", ["manipulation", "animalKen", "Demander aux animaux ce qu’ils ont vu"], ["wits", "survival", "Distinguer la piste d’une proie"], "gangrel-beast"],
    ["gangrel-hideout", "Gangrel · Gardien de tanière", "bodyguard", ["wits", "survival", "Aménager une cache hors des voies"], ["strength", "brawl", "Garder un accès étroit"], "gangrel-body"],
    ["gangrel-courier", "Gangrel · Passeur de territoire", "tracker", ["wits", "survival", "Traverser un domaine par les franges"], ["dexterity", "stealth", "Éviter les guetteurs"], "gangrel-beast"],
    ["nosferatu-toll", "Nosferatu · Maître-chanteur", "broker", ["manipulation", "intimidation", "Faire respecter un prix du silence"], ["wits", "streetwise", "Découvrir un levier de pression"], "nosferatu-terror"],
    ["nosferatu-tunnel", "Nosferatu · Guide des souterrains", "infiltrator", ["wits", "survival", "Trouver le chemin sans remonter"], ["dexterity", "stealth", "Passer devant des ouvriers de nuit"], "nosferatu-veil"],
    ["nosferatu-guard", "Nosferatu · Gardien des oubliés", "bodyguard", ["presence", "intimidation", "Faire reculer un intrus sans le toucher"], ["strength", "brawl", "Intercepter ce qui insiste"], "nosferatu-terror"],
    ["nosferatu-mole", "Nosferatu · Espion de cour", "investigator", ["dexterity", "stealth", "Assister à un conseil invisible"], ["wits", "subterfuge", "Présenter un rapport sans révéler sa source"], "nosferatu-veil"]
  ],
  mage: [
    ["necro-medium", "Moros · Nécromancien médium", "occultist", ["wits", "occult", "Faire parler un mort"], ["presence", "empathy", "Gagner la confiance d’un fantôme"], "dead-medium"],
    ["necro-forensic", "Moros · Nécromancien légiste", "medic", ["intelligence", "medicine", "Reconstituer la mort d’un corps"], ["wits", "investigation", "Prélever un indice funéraire"], "dead-forensic"],
    ["necro-exorcist", "Moros · Exorciste des morts", "bodyguard", ["resolve", "occult", "Rompre une hantise"], ["intelligence", "investigation", "Repérer l’ancre du fantôme"], "dead-exorcist"],
    ["necro-shaper", "Moros · Sculpteur d’ombres", "infiltrator", ["dexterity", "crafts", "Modeler une cache d’ombre"], ["wits", "stealth", "La placer hors de vue"], "dead-shadow"],
    ["alchemist", "Moros · Alchimiste de la matière", "technician", ["intelligence", "science", "Identifier un matériau altéré"], ["dexterity", "crafts", "Modifier l’équilibre d’un outil"], "matter"],
    ["time-forensic", "Acanthus · Enquêteur du passé", "investigator", ["wits", "investigation", "Relier un lieu à un événement passé"], ["intelligence", "academics", "Dater une anomalie temporelle"], "past"],
    ["future-scout", "Acanthus · Éclaireur des possibles", "tracker", ["wits", "survival", "Choisir le passage au bon moment"], ["composure", "investigation", "Comparer plusieurs issues possibles"], "timing"],
    ["luck-broker", "Acanthus · Courtier de hasard", "broker", ["manipulation", "persuasion", "Vendre une chance improbable"], ["wits", "subterfuge", "Faire passer le résultat pour un hasard"], "luck"],
    ["fate-warden", "Acanthus · Protecteur des serments", "leader", ["resolve", "occult", "Reconnaître un destin manipulé"], ["presence", "persuasion", "Consolider un engagement"], "fate-ward"],
    ["mind-reader", "Mastigos · Lecteur de mémoire", "investigator", ["intelligence", "empathy", "Reconstruire un souvenir fragmentaire"], ["wits", "investigation", "Croiser souvenir et trace matérielle"], "memory"],
    ["mind-negotiator", "Mastigos · Diplomate mentaliste", "broker", ["manipulation", "empathy", "Détecter le vrai moteur d’une négociation"], ["presence", "persuasion", "Infléchir un accord tendu"], "influence"],
    ["space-warden", "Mastigos · Gardien des seuils", "bodyguard", ["wits", "investigation", "Identifier une connexion sympathique"], ["resolve", "occult", "Masquer la connexion d’un refuge"], "space-ward"],
    ["sympathetic-tracker", "Mastigos · Pisteur de sympathie", "tracker", ["wits", "occult", "Identifier un lien à distance"], ["intelligence", "investigation", "Trouver l’origine d’une correspondance"], "space-track"],
    ["force-duelist", "Obrimos · Duelliste cinétique", "bodyguard", ["strength", "brawl", "Exploiter l’impact d’une frappe"], ["dexterity", "athletics", "Sortir d’une ligne d’attaque"], "kinetic"],
    ["grid-worker", "Obrimos · Électricien théurge", "technician", ["intelligence", "crafts", "Diagnostiquer un circuit"], ["wits", "science", "Repérer une surcharge imminente"], "electrical"],
    ["supernal-guard", "Obrimos · Garde Supernel", "bodyguard", ["wits", "occult", "Repérer une intrusion magique"], ["resolve", "investigation", "Préserver l’intégrité d’un lieu"], "prime-ward"],
    ["spirit-envoy", "Thyrsus · Négociateur du Hisil", "broker", ["presence", "persuasion", "Gagner l’écoute d’un esprit"], ["wits", "occult", "Identifier son Rang et ses affinités"], "spirit-envoy"],
    ["shadow-walker", "Thyrsus · Marcheur de l’Ombre", "tracker", ["wits", "survival", "Passer sans rompre une piste"], ["intelligence", "occult", "Reconnaître la nature d’un esprit"], "spirit-walk"],
    ["life-healer", "Thyrsus · Guérisseur du vivant", "medic", ["intelligence", "medicine", "Évaluer une blessure avant de la refermer"], ["wits", "empathy", "Aider le patient à tenir l’effort"], "healing"],
    ["bio-sentinel", "Thyrsus · Sentinelle des maladies", "investigator", ["intelligence", "science", "Trouver un foyer d’infection"], ["wits", "medicine", "Différencier une maladie d’un effet magique"], "plague"]
  ],
  demon: [
    ["pact-broker", "Courtier de pactes d’âme", "broker", ["manipulation", "persuasion", "Négocier un engagement durable"], ["manipulation", "subterfuge", "Cacher le coût politique d’un pacte"], "pact"],
    ["identity-broker", "Marchand d’identités", "broker", ["manipulation", "subterfuge", "Rendre une identité crédible"], ["dexterity", "stealth", "Faire disparaître un témoin gênant du dossier"], "cover"],
    ["cover-keeper", "Protecteur de Couverture", "infiltrator", ["manipulation", "subterfuge", "Retisser un récit après une exposition"], ["wits", "investigation", "Repérer qui a remarqué l’incohérence"], "cover"],
    ["double-agent", "Agent double", "infiltrator", ["manipulation", "subterfuge", "Servir deux camps avec le même alibi"], ["wits", "empathy", "Reconnaître le soupçon d’un allié"], "decoy"],
    ["infrastructure-breaker", "Saboteur d’Infrastructure", "technician", ["intelligence", "crafts", "Identifier un organe d’Infrastructure"], ["wits", "occult", "Comprendre à quoi il sert"], "infrastructure"],
    ["infrastructure-mapper", "Cartographe de la Machine-Dieu", "investigator", ["intelligence", "investigation", "Reconstruire le plan d’une Infrastructure"], ["wits", "crafts", "Identifier un raccord essentiel"], "machine"],
    ["angel-tracker", "Traqueur d’anges", "tracker", ["wits", "investigation", "Reconstituer la mission d’un ange"], ["dexterity", "stealth", "Suivre son trajet hors de vue"], "ambush"],
    ["ambush-demon", "Briseur d’embuscades", "bodyguard", ["manipulation", "intimidation", "Créer un instant d’hésitation"], ["strength", "weaponry", "Tenir le premier échange en mêlée"], "ambush"],
    ["sacred-translator", "Traducteur de signaux", "technician", ["intelligence", "computer", "Décoder un signal de la Machine"], ["presence", "expression", "Relayer un message sans ambiguïté"], "signals"],
    ["demon-reporter", "Relais d’informations", "witness", ["wits", "empathy", "Trouver la bonne source dans un groupe"], ["manipulation", "subterfuge", "Faire passer une information sous silence"], "signals"],
    ["retirement-agent", "Extracteur de Déchus", "tracker", ["dexterity", "drive", "Exfiltrer un Déchu poursuivi"], ["manipulation", "stealth", "Détourner la poursuite vers un alibi"], "cover"],
    ["clinic-guardian", "Gardien de la clinique occulte", "medic", ["wits", "medicine", "Maintenir un blessé en état de partir"], ["resolve", "occult", "Identifier une conséquence transférable"], "repair"],
    ["repair-architect", "Récupérateur de technologies", "technician", ["intelligence", "crafts", "Démonter un mécanisme sans l’abîmer"], ["wits", "science", "Trouver une utilisation de secours"], "machine"],
    ["broken-handler", "Réparateur de Couvertures", "broker", ["manipulation", "subterfuge", "Détourner ce qui désigne une Couverture"], ["intelligence", "politics", "Trouver un appui face aux enquêteurs"], "cover"],
    ["scapegoat-architect", "Fabricant de boucs émissaires", "leader", ["intelligence", "intimidation", "Concentrer la colère d’un groupe"], ["manipulation", "subterfuge", "Transformer un malentendu en accusation"], "decoy"],
    ["demon-interrogator", "Interrogateur psychopompe", "investigator", ["wits", "persuasion", "Faire émerger les pensées immédiates"], ["wits", "empathy", "Désigner un témoin parmi plusieurs"], "interrogate"],
    ["rationalist", "Rationaliste de terrain", "occultist", ["presence", "academics", "Imposer une explication conventionnelle"], ["manipulation", "persuasion", "Convaincre les témoins de leur erreur"], "infrastructure"],
    ["storied-demon", "Courtisan des anciens Déchus", "leader", ["manipulation", "socialize", "Réunir des Déchus divisés"], ["manipulation", "persuasion", "Transformer une rencontre en engagement"], "pact"],
    ["ritual-stop", "Interrupteur de rituels", "enforcer", ["manipulation", "intimidation", "Suspendre la première action adverse"], ["presence", "academics", "Pointer les incohérences d’un rite"], "infrastructure"],
    ["medical-debt", "Chirurgien des conséquences", "medic", ["strength", "medicine", "Transformer une ressource en soin"], ["manipulation", "occult", "Déplacer l’issue d’une blessure"], "repair"]
  ],
  spirit: [
    ["fire-spirit", "Esprit d’incendie", "predator", ["strength", "brawl", "Se répandre par un contact brûlant"], ["wits", "survival", "Détecter ce qui alimentera la flamme"], "fire", "Incendie"],
    ["river-spirit", "Esprit de rivière", "tracker", ["stamina", "survival", "Tenir contre le courant"], ["wits", "investigation", "Repérer une traversée troublée"], "river", "Courant"],
    ["storm-spirit", "Esprit d’orage", "enforcer", ["presence", "intimidation", "Imposer le recul par la foudre"], ["strength", "athletics", "Se propager malgré un obstacle"], "force", "Orage"],
    ["crossroads-spirit", "Esprit de carrefour", "tracker", ["wits", "survival", "Trouver la branche la plus rapide"], ["intelligence", "investigation", "Lire les traces laissées au croisement"], "guide", "Carrefours"],
    ["pack-spirit", "Esprit de cohésion", "leader", ["presence", "empathy", "Rallier des individus dispersés"], ["resolve", "persuasion", "Maintenir un groupe soudé"], "care", "Cohésion"],
    ["fear-spirit", "Esprit de peur", "broker", ["presence", "intimidation", "Donner forme à la peur du lieu"], ["wits", "empathy", "Distinguer ce qui terrifie chacun"], "fear", "Peur"],
    ["grief-spirit", "Esprit de deuil", "medic", ["presence", "empathy", "Recueillir ce qui reste du chagrin"], ["resolve", "occult", "Résister à une tentative d’oubli"], "visions", "Deuil"],
    ["anger-spirit", "Esprit de colère", "enforcer", ["presence", "intimidation", "Faire monter la colère jusqu’au conflit"], ["strength", "brawl", "Prendre corps dans l’affrontement"], "force", "Colère"],
    ["echo-spirit", "Esprit de rumeur", "witness", ["manipulation", "streetwise", "Répandre une rumeur déjà entendue"], ["wits", "empathy", "Repérer ceux qui y croient"], "visions", "Rumeurs"],
    ["threshold-spirit", "Esprit de seuil", "bodyguard", ["resolve", "occult", "Veiller sur un passage marqué"], ["wits", "investigation", "Repérer une entrée interdite"], "ward", "Seuils"],
    ["waste-spirit", "Esprit de décharge", "technician", ["intelligence", "crafts", "Distinguer un déchet utile d’un poison"], ["stamina", "survival", "Persister dans un milieu souillé"], "drain", "Déchets"],
    ["dog-spirit", "Esprit de chien", "tracker", ["wits", "survival", "Reconnaître une piste familière"], ["presence", "animalKen", "Avertir les autres animaux"], "chase", "Vigilance canine"],
    ["hunger-spirit", "Esprit de faim", "predator", ["wits", "survival", "Trouver une source de nourriture"], ["strength", "brawl", "Saisir ce qui nourrit"], "drain", "Faim"],
    ["wound-spirit", "Esprit de cicatrices", "medic", ["stamina", "medicine", "Préserver une blessure qui se referme"], ["resolve", "empathy", "Tenir face à la douleur d’un autre"], "care", "Cicatrices"],
    ["mirror-spirit", "Esprit de miroir", "infiltrator", ["dexterity", "stealth", "Se perdre parmi les reflets"], ["manipulation", "subterfuge", "Refaire un geste vu ailleurs"], "visions", "Reflets"],
    ["metal-spirit", "Esprit des machines", "technician", ["intelligence", "crafts", "Retrouver la fonction d’un mécanisme"], ["strength", "athletics", "Actionner une structure lourde"], "machine", "Mécanismes"],
    ["promise-spirit", "Esprit des promesses", "broker", ["manipulation", "persuasion", "Faire se rappeler une promesse"], ["resolve", "empathy", "Tenir un témoin à sa parole"], "ward", "Promesses"],
    ["bird-spirit", "Esprit d’oiseau messager", "tracker", ["wits", "survival", "Repérer une route à découvert"], ["dexterity", "athletics", "Porter un signe hors d’atteinte"], "guide", "Routes aériennes"],
    ["forgotten-spirit", "Esprit des objets abandonnés", "witness", ["wits", "investigation", "Trouver un objet relégué"], ["resolve", "occult", "Maintenir le lien avec un lieu déserté"], "omen", "Objets abandonnés"],
    ["locus-spirit", "Protecteur spirituel de locus", "bodyguard", ["resolve", "occult", "Faire face à la contestation du locus"], ["strength", "brawl", "Repousser ce qui en boit la résonance"], "ward", "Locus"]
  ],
  ghost: [
    ["mourning-ghost", "Défunt qui refuse l’adieu", "witness", ["presence", "empathy", "Faire entendre un dernier regret"], ["resolve", "occult", "Rester lié à son souvenir"], "apparition", "Une lettre jamais remise"],
    ["murder-witness", "Témoin d’un meurtre oublié", "investigator", ["wits", "investigation", "Montrer le détail oublié du meurtre"], ["presence", "expression", "Signaler un nom sans l’écrire"], "memory", "Une montre arrêtée"],
    ["poltergeist", "Poltergeist domestique", "enforcer", ["strength", "crafts", "Soulever les meubles du foyer"], ["presence", "intimidation", "Effrayer qui tente d’entrer"], "poltergeist", "La porte de sa chambre"],
    ["road-ghost", "Fantôme de la route", "tracker", ["wits", "survival", "Montrer l’endroit du dernier virage"], ["dexterity", "drive", "Suivre ceux qui refont le trajet"], "apparition", "Une borne près de l’accident"],
    ["lost-child", "Enfant fantôme en quête d’un proche", "witness", ["wits", "empathy", "Reconnaître une présence familière"], ["resolve", "survival", "Retrouver le chemin de la maison"], "memory", "Un jouet marqué à son nom"],
    ["ward-ghost", "Sentinelle de tombe", "bodyguard", ["resolve", "occult", "Maintenir sa garde autour du tombeau"], ["presence", "intimidation", "Décourager le profanateur"], "guardian", "La pierre de sa tombe"],
    ["betrayed-ghost", "Défunt obsédé par une trahison", "broker", ["manipulation", "empathy", "Rejouer les signes de la trahison"], ["resolve", "intimidation", "Retenir un complice qui se dérobe"], "possession", "Une photographie déchirée"],
    ["haunted-mirror", "Fantôme du miroir interdit", "infiltrator", ["dexterity", "stealth", "Se glisser dans un reflet secondaire"], ["manipulation", "subterfuge", "Faire apparaître un visage impossible"], "visions", "Un miroir fêlé"],
    ["hospital-ghost", "Fantôme d’un service fermé", "medic", ["wits", "medicine", "Rejouer les gestes d’un dernier soin"], ["presence", "empathy", "Alerter sans affoler ceux qui veillent"], "memory", "Une plaque de service"],
    ["flood-ghost", "Noyé des eaux basses", "tracker", ["stamina", "survival", "Suivre ce que l’eau a emporté"], ["presence", "expression", "Attirer l’attention sur la berge"], "apparition", "Un objet ramené par le courant"],
    ["office-ghost", "Employé spectral du dernier étage", "technician", ["intelligence", "investigation", "Refaire une routine de travail"], ["resolve", "crafts", "Actionner le mécanisme qu’il surveillait"], "poltergeist", "Un trousseau de bureau"],
    ["war-ghost", "Fantôme de bataille", "soldier", ["resolve", "survival", "Rester en poste après une déroute"], ["presence", "intimidation", "Donner l’alarme à la scène du combat"], "guardian", "Une médaille perdue"],
    ["masked-ghost", "Fantôme qui emprunte des visages", "infiltrator", ["manipulation", "subterfuge", "Imiter une personne connue"], ["wits", "empathy", "Choisir un visage rassurant"], "possession", "Un masque de scène"],
    ["debt-ghost", "Défunt créancier", "broker", ["manipulation", "persuasion", "Redemander une dette oubliée"], ["resolve", "academics", "Rappeler le détail de l’accord"], "possession", "Un registre de dettes"],
    ["music-ghost", "Musicien de salle condamnée", "technician", ["presence", "expression", "Refaire entendre le dernier morceau"], ["dexterity", "crafts", "Faire vibrer un ancien instrument"], "poltergeist", "Une partition annotée"],
    ["scapegoat-ghost", "Fantôme d’un accusé innocent", "investigator", ["wits", "investigation", "Mettre en évidence un faux indice"], ["presence", "persuasion", "Faire réécouter sa version des faits"], "memory", "Une copie du verdict"],
    ["guardian-family", "Aïeul protecteur", "bodyguard", ["resolve", "empathy", "Veiller sur les descendants isolés"], ["presence", "persuasion", "Leur rappeler un avertissement familial"], "guardian", "Un objet transmis de main en main"],
    ["ritual-ghost", "Défunt pris dans un rite", "occultist", ["resolve", "occult", "Se retenir quand le rite le rappelle"], ["wits", "investigation", "Désigner le véritable foyer du rite"], "visions", "Un élément du rituel"],
    ["mimic-cry", "Fantôme à la voix trompeuse", "infiltrator", ["manipulation", "expression", "Imiter un appel entendu autrefois"], ["wits", "subterfuge", "Faire croire à un écho banal"], "visions", "Un enregistrement de voix"],
    ["door-ghost", "Fantôme de la porte close", "bodyguard", ["resolve", "occult", "S’accrocher à la porte qu’il gardait"], ["strength", "crafts", "Faire grincer les verrous"], "poltergeist", "Une clé qui n’ouvre plus rien"]
  ],
  angel: [
    ["guardian-angel", "Gardien d’Infrastructure", "bodyguard", ["resolve", "occult", "Maintenir un protocole malgré l’intrusion"], ["strength", "brawl", "Tenir le passage jusqu’à la relève"], "ward", "Accès"],
    ["angel-auditor", "Auditeur de mission", "investigator", ["intelligence", "investigation", "Repérer une étape manquante"], ["resolve", "academics", "Recouper des journaux de mission"], "omen", "Contrôle"],
    ["angel-messenger", "Messager à adresse unique", "tracker", ["wits", "survival", "Retrouver le destinataire déplacé"], ["presence", "expression", "Livrer la consigne à la lettre"], "guide", "Acheminement"],
    ["angel-destroyer", "Destructeur de cellule", "enforcer", ["strength", "brawl", "Neutraliser une cible désignée"], ["presence", "intimidation", "Vider le terrain avant l’opération"], "force", "Destruction"],
    ["angel-psychopomp", "Psychopompe de relais", "medic", ["resolve", "occult", "Accompagner une âme jusqu’au relais"], ["presence", "empathy", "Calmer les vivants qui s’y opposent"], "care", "Transition"],
    ["angel-engineer", "Ingénieur de maintenance", "technician", ["intelligence", "crafts", "Remplacer un organe de la Machine"], ["wits", "science", "Distinguer panne et sabotage"], "machine", "Maintenance"],
    ["angel-recorder", "Archiviste des anomalies", "occultist", ["intelligence", "academics", "Classer une déviation de mission"], ["wits", "investigation", "Détecter une archive contradictoire"], "omen", "Archives"],
    ["angel-healer", "Réparateur de témoins", "medic", ["intelligence", "medicine", "Remettre un témoin en état"], ["resolve", "empathy", "Maintenir la procédure face au refus"], "care", "Rétablissement"],
    ["angel-disposer", "Agent d’effacement", "infiltrator", ["dexterity", "stealth", "Retirer une preuve hors de vue"], ["intelligence", "investigation", "Trouver les copies à supprimer"], "visions", "Effacement"],
    ["angel-circuit", "Surveillant de réseau électrique", "technician", ["intelligence", "crafts", "Interpréter un changement de tension"], ["strength", "science", "Réorienter une installation bloquée"], "fire", "Réseau électrique"],
    ["angel-watch", "Observateur à poste fixe", "witness", ["wits", "investigation", "Relever un déplacement hors consigne"], ["resolve", "stealth", "Tenir un poste que personne ne soupçonne"], "seek", "Surveillance"],
    ["angel-adjuster", "Correcteur de trajectoires", "tracker", ["wits", "survival", "Identifier le trajet de correction"], ["resolve", "politics", "Remettre un acteur dans son rôle"], "guide", "Trajectoires"],
    ["angel-interrogator", "Interrogateur de témoins", "investigator", ["presence", "intimidation", "Obtenir un récit exploitable"], ["wits", "empathy", "Éliminer les détails inventés"], "fear", "Audition"],
    ["angel-temporary", "Remplaçant d’un employé mort", "infiltrator", ["manipulation", "subterfuge", "Exécuter le rôle du disparu"], ["wits", "socialize", "Éviter une question inattendue"], "visions", "Substitution"],
    ["angel-allocator", "Répartiteur de ressources", "broker", ["intelligence", "academics", "Fixer la quantité à transférer"], ["resolve", "persuasion", "Faire respecter la répartition prévue"], "drain", "Affectation"],
    ["angel-interceptor", "Intercepteur de Déchus", "tracker", ["wits", "investigation", "Isoler une trace de Couverture"], ["strength", "brawl", "Attraper le Déchu avant la sortie"], "chase", "Récupération"],
    ["angel-evaluator", "Évaluateur de menace", "bodyguard", ["wits", "investigation", "Classer les risques d’un lieu"], ["resolve", "athletics", "Retarder la menace la plus urgente"], "ward", "Évaluation"],
    ["angel-prophet", "Diffuseur de présages", "leader", ["presence", "expression", "Transmettre un avertissement crypté"], ["intelligence", "occult", "Faire reconnaître le symbole prescrit"], "omen", "Présages"],
    ["angel-transport", "Portier de transit", "bodyguard", ["resolve", "occult", "Vérifier qui peut franchir le passage"], ["wits", "investigation", "Déceler un transfert frauduleux"], "guide", "Portes"],
    ["angel-installer", "Installateur d’un site neuf", "technician", ["intelligence", "crafts", "Installer un composant avec précision"], ["presence", "persuasion", "Faire accepter le chantier aux occupants"], "machine", "Installation"]
  ],
  nightmare: [
    ["alley-stalker", "Rôdeur des ruelles", "predator", ["dexterity", "stealth", "Suivre hors du halo des lampes"], ["strength", "brawl", "Saisir quelqu’un au prochain coin"], "stalker"],
    ["forgotten-house", "Maison qui attend", "occultist", ["resolve", "occult", "Maintenir la hantise d’une pièce"], ["wits", "investigation", "Reconnaître l’objet des intrus"], "house"],
    ["mirror-double", "Double des miroirs", "infiltrator", ["manipulation", "subterfuge", "Imiter quelqu’un dans un reflet"], ["dexterity", "stealth", "Changer de miroir sans être vu"], "mimic"],
    ["sewer-beast", "Bête des égouts", "predator", ["strength", "brawl", "Happer une cible depuis une bouche d’égout"], ["wits", "survival", "Suivre les vibrations des conduits"], "beast"],
    ["false-host", "Hôte qui exige une invitation", "broker", ["manipulation", "persuasion", "Obtenir une invitation en douceur"], ["wits", "empathy", "Apprendre ce que l’hôte désire"], "hypnotist"],
    ["crawling-horde", "Horde rampante", "enforcer", ["strength", "brawl", "Refermer les rangs autour d’une cible"], ["stamina", "athletics", "Poursuivre malgré les chutes"], "swarm"],
    ["stage-monster", "Monstre des coulisses", "infiltrator", ["dexterity", "stealth", "Attendre que le rideau tombe"], ["presence", "intimidation", "Faire paniquer toute une rangée"], "stalker"],
    ["toxic-crawler", "Rampant toxique", "predator", ["strength", "brawl", "Empoisonner au premier contact"], ["wits", "survival", "Se cacher dans les recoins humides"], "toxic"],
    ["alley-mist", "Brume qui suit", "tracker", ["dexterity", "stealth", "Glisser au travers d’une issue fermée"], ["wits", "survival", "Rester au contact d’une proie qui fuit"], "mist"],
    ["soulless-bargain", "Vendeur de miracles", "broker", ["manipulation", "persuasion", "Faire accepter la contrepartie d’un souhait"], ["wits", "empathy", "Trouver le désir qui fera céder"], "miracle"],
    ["wall-crawler", "Araignée des plafonds", "predator", ["dexterity", "athletics", "Escalader par l’angle mort"], ["dexterity", "stealth", "Faire patienter une proie sous son piège"], "crawler"],
    ["secret-eater", "Dévoreur de secrets", "investigator", ["wits", "empathy", "Déceler le secret qui obsède une victime"], ["manipulation", "subterfuge", "Prendre la voix d’une connaissance"], "hypnotist"],
    ["endless-stairs", "Escalier sans issue", "occultist", ["wits", "survival", "Détourner le chemin d’une sortie"], ["resolve", "occult", "Refermer le lieu sur ses visiteurs"], "house"],
    ["fire-cinder", "Silhouette des braises", "enforcer", ["presence", "intimidation", "Forcer un groupe à reculer devant la chaleur"], ["strength", "brawl", "Saisir une cible à travers la fumée"], "flame"],
    ["misplaced-child", "Enfant qui surgit dans le noir", "witness", ["presence", "expression", "Se faire prendre pour un enfant perdu"], ["wits", "empathy", "Repérer la première personne qui répond"], "surprise"],
    ["hunter-of-names", "Chasseur qui reconnaît les noms", "tracker", ["wits", "survival", "Reprendre une piste après un changement de lieu"], ["presence", "intimidation", "Faire sortir la proie de sa cache"], "beast"],
    ["trapwright-horror", "Fabriqueur de pièges", "technician", ["intelligence", "crafts", "Disposer une entrave au bon endroit"], ["wits", "investigation", "Choisir la victime qui l’ouvrira"], "crawler"],
    ["animal-mask", "Maître des animaux errants", "tracker", ["manipulation", "animalKen", "Rallier les bêtes autour d’une piste"], ["wits", "survival", "Accompagner leur chasse"], "beast"],
    ["body-thief", "Voleur de corps", "infiltrator", ["manipulation", "subterfuge", "Se faire passer pour la dernière victime"], ["wits", "empathy", "Trouver son prochain visage"], "mimic"],
    ["indestructible-thing", "Chose qui revient toujours", "bodyguard", ["stamina", "athletics", "Reprendre sa poursuite après un choc"], ["strength", "brawl", "Retenir celui qui essaie de s’éloigner"], "immortal"],
    ["cryptid-wendigo", "Wendigo", "predator", ["wits", "survival", "Traquer une proie isolée dans le froid"], ["manipulation", "subterfuge", "Imiter la voix d’un proche pour attirer une victime"], "cryptid", null, { dread: ["claws", "senses", "unbreakable", "chameleon"], motive: "Traquer les voyageurs isolés et nourrir une faim qui ne s’apaise jamais.", retreat: "Recule devant les flammes vives ou un refuge éclairé et gardé." }],
    ["cryptid-skinwalker", "Skinwalker", "infiltrator", ["manipulation", "subterfuge", "Emprunter l’apparence et la voix d’une victime"], ["wits", "survival", "Suivre une piste à travers la nuit sous forme animale"], "cryptid", null, { dread: ["skin", "claws", "beasts", "senses"], motive: "S’infiltrer parmi les proches d’une proie avant de frapper loin des regards.", retreat: "Rompt le contact si son vrai nom est prononcé ou si son déguisement est percé devant un groupe." }],
    ["cryptid-mothman", "Homme-Phalène (Mothman)", "tracker", ["wits", "investigation", "Surgir avant une catastrophe et scruter les témoins"], ["presence", "intimidation", "Figer une cible sous son regard rougeoyant"], "cryptid", null, { dread: ["eye", "entrance", "gaze", "shock"], motive: "Observer les lieux voués au désastre et semer l’effroi chez ceux qui le croisent.", retreat: "Prend son envol dans l’obscurité dès qu’une lumière vive ou un groupe organisé le fixe." }],
    ["cryptid-chupacabra", "Chupacabra", "predator", ["dexterity", "stealth", "S’approcher d’un enclos ou d’un campement sans éveiller l’alerte"], ["strength", "brawl", "Saigner une proie d’une morsure rapide"], "cryptid", null, { dread: ["claws", "senses", "wall", "chameleon"], motive: "Vider ses proies de leur sang avant l’aube sans laisser de survivant.", retreat: "Fuit vers les fourrés si sa proie riposte violemment ou si le jour se lève." }],
    ["cryptid-jersey-devil", "Diable du Jersey", "predator", ["dexterity", "athletics", "Fondre depuis la cime des arbres sur une cible en fuite"], ["presence", "intimidation", "Pousser un hurlement strident qui disperse les témoins"], "cryptid", null, { dread: ["claws", "entrance", "shock", "home"], motive: "Chasser tout intrus traversant ses bois et terroriser les hameaux voisins.", retreat: "Disparaît au-dessus de la canopée si des poursuivants tiennent bon en terrain dégagé." }],
    ["cryptid-sasquatch", "Sasquatch (Bigfoot)", "bodyguard", ["strength", "brawl", "Projeter un intrus ou briser un obstacle à mains nues"], ["dexterity", "stealth", "S’effacer dans la forêt malgré sa stature"], "cryptid", null, { dread: ["unbreakable", "chameleon", "home", "senses"], motive: "Éloigner les intrus de son territoire sauvage sans se laisser capturer.", retreat: "S’enfonce dans les reliefs inaccessibles dès que les intrus quittent son domaine." }],
    ["cryptid-dogman", "Homme-Chien (Dogman)", "tracker", ["wits", "survival", "Pister un véhicule ou un marcheur le long des routes boisées"], ["strength", "brawl", "Arracher une proie à son abri par la force brute"], "cryptid", null, { dread: ["claws", "senses", "beasts", "shock"], motive: "Harceler les voyageurs nocturnes en bordure de forêt jusqu’à les pousser à la faute.", retreat: "Décroche lorsqu’il atteint les limites éclairées d’une agglomération." }],
    ["cryptid-flatwoods", "Monstre de Flatwoods", "occultist", ["presence", "intimidation", "Tétaniser les témoins dans un halo de brume âcre"], ["dexterity", "stealth", "Glisser au ras du sol sans bruit entre les arbres"], "cryptid", null, { dread: ["poison", "mist", "gaze", "entrance"], motive: "Repousser les curieux qui s’approchent du site où il s’est manifesté.", retreat: "Se volatilise dans un nuage nauséabond si ses cibles résistent à la panique." }],
    ["cryptid-dover-demon", "Démon de Dover", "infiltrator", ["dexterity", "athletics", "Escalader murets et arbres avec une agilité contre nature"], ["dexterity", "stealth", "Observer les passants depuis le bord de la route"], "cryptid", null, { dread: ["wall", "chameleon", "eye", "entrance"], motive: "Guetter les routes isolées et disparaître en laissant les témoins gagnés par le doute.", retreat: "Se glisse hors de vue dès qu’on braque des phares sur lui ou qu’on le poursuit." }],
    ["cryptid-rake", "Rake", "predator", ["dexterity", "stealth", "Se glisser jusqu’au pied d’un lit sans faire grincer le sol"], ["strength", "brawl", "Lacérer une victime prise au dépourvu dans l’obscurité"], "cryptid", null, { dread: ["claws", "wall", "entrance", "shock"], motive: "Traquer une victime jusque dans son sommeil et la briser par la terreur.", retreat: "S’enfuit par une ouverture sombre si la victime reste éveillée et entourée." }],
    ["cryptid-beast-gevaudan", "Bête du Gévaudan", "enforcer", ["strength", "brawl", "Égorger une proie en fonçant à travers la ligne de défense"], ["stamina", "athletics", "Encaisser les tirs et poursuivre sur des kilomètres"], "cryptid", null, { dread: ["claws", "unbreakable", "senses", "home"], motive: "Semer la terreur sur un territoire entier en frappant de préférence les isolés.", retreat: "S’évanouit dans les landes dès qu’une battue armée resserre l’étau." }],
    ["cryptid-bunyip", "Bunyip", "predator", ["dexterity", "stealth", "Attendre immergé près de la berge sans rider l’eau"], ["strength", "brawl", "Entraîner une proie sous la surface boueuse"], "cryptid", null, { dread: ["snare", "claws", "home", "chameleon"], motive: "Emporter dans les eaux sombres quiconque s’attarde sur ses rives à la nuit tombée.", retreat: "Plonge au fond des marais si la cible s’éloigne de l’eau." }],
    ["legend-dame-blanche", "Dame Blanche", "witness", ["presence", "persuasion", "Obtenir d’un conducteur qu’il la prenne en stop"], ["presence", "intimidation", "Annoncer le virage mortel dans un cri glacial"], "legend", null, { dread: ["mist", "entrance", "eye", "gaze"], motive: "Monter à bord sur une route déserte pour précipiter ou rejouer l’accident fatal.", retreat: "S’évapore à l’approche d’un carrefour éclairé ou si le conducteur refuse de s’arrêter." }],
    ["legend-bloody-mary", "Bloody Mary", "infiltrator", ["dexterity", "stealth", "Surgir dans le reflet dès que son nom est répété"], ["strength", "brawl", "Griffer ou tirer sa victime vers le miroir"], "legend", null, { dread: ["entrance", "claws", "eye", "gaze"], motive: "Punir quiconque ose l’invoquer devant une glace dans l’obscurité.", retreat: "Recule si le miroir est brisé, recouvert ou baigné d’une lumière vive." }],
    ["legend-slenderman", "Slenderman", "occultist", ["dexterity", "stealth", "Apparaître immobile à l’arrière-plan puis se rapprocher hors champ"], ["manipulation", "intimidation", "Brouiller l’esprit et les appareils de ceux qui le fixent"], "legend", null, { dread: ["chameleon", "gaze", "maze", "entrance"], motive: "Isoler ses cibles dans un labyrinthe de paranoïa jusqu’à les faire disparaître.", retreat: "Cesse de se montrer si ses cibles détournent le regard et quittent son territoire." }],
    ["legend-kuchisake-onna", "Kuchisake-onna", "enforcer", ["manipulation", "persuasion", "Piéger un passant isolé avec sa question fatale"], ["strength", "brawl", "Frapper aux ciseaux avant que la cible ne puisse fuir"], "legend", null, { dread: ["claws", "entrance", "shock", "gaze"], motive: "Contraindre un passant nocturne à répondre à sa question et le marquer à son image.", retreat: "Hésite et laisse fuir sa proie si on lui donne une réponse ambiguë ou si on la distrait." }],
    ["legend-black-eyed-kids", "Enfants aux yeux noirs", "broker", ["manipulation", "persuasion", "Insister d’une voix monotone pour obtenir l’autorisation d’entrer"], ["presence", "intimidation", "Instiller une angoisse sourde qui paralyse le refus"], "legend", null, { dread: ["gaze", "entrance", "eye", "miracle"], motive: "Obtenir une invitation explicite pour franchir le seuil d’une maison ou d’un véhicule.", retreat: "Ne peut franchir le seuil et s’éloigne si l’invitation lui est fermement refusée." }],
    ["legend-hook-man", "Homme au Crochet", "enforcer", ["dexterity", "stealth", "Approcher d’un véhicule stationné à l’écart dans la nuit"], ["strength", "brawl", "Fendre la tôle ou frapper de son crochet"], "legend", null, { dread: ["claws", "shock", "unbreakable", "entrance"], motive: "Surprendre les isolés garés loin de la ville et ne laisser qu’un crochet en guise d’avertissement.", retreat: "Se fond dans l’obscurité si les victimes démarrent et regagnent une route fréquentée." }],
    ["legend-teke-teke", "Teke-Teke", "predator", ["dexterity", "athletics", "Poursuivre sa proie à une vitesse fulgurante sur les mains"], ["strength", "brawl", "Faucher sa cible à hauteur de taille avant qu’elle ne s’échappe"], "legend", null, { dread: ["claws", "wall", "shock", "entrance"], motive: "Rattraper les passants nocturnes près des voies ferrées pour leur infliger son propre sort.", retreat: "Abandonne la chasse une fois la cible hors de portée des rails et des passages souterrains." }],
    ["legend-hat-man", "Homme au Chapeau", "occultist", ["presence", "intimidation", "Clouer sa victime sur place dans une paralysie glacée"], ["wits", "empathy", "Se nourrir de l’angoisse d’un foyer fragilisé"], "legend", null, { dread: ["gaze", "mist", "eye", "home"], motive: "Veiller dans l’encadrement des portes et écraser les dormeurs sous la terreur.", retreat: "Se retire dans les ombres si la victime rompt la paralysie ou allume la pièce." }],
    ["legend-babysitter-caller", "Appel venu de l’étage", "infiltrator", ["manipulation", "subterfuge", "Harceler sa cible depuis l’intérieur même du bâtiment"], ["dexterity", "stealth", "Se déplacer de pièce en pièce sans jamais être aperçu"], "legend", null, { dread: ["home", "eye", "entrance", "chameleon"], motive: "Faire comprendre trop tard à sa victime qu’elle est déjà enfermée avec lui.", retreat: "S’éclipse par une issue dérobée si la victime sort immédiatement du bâtiment et appelle du renfort." }],
    ["legend-phantom-clown", "Clown des carrefours", "broker", ["presence", "expression", "Attirer l’attention d’un passant par un comportement absurde et glaçant"], ["dexterity", "stealth", "Surgir dans les angles morts d’un parking ou d’un parc"], "legend", null, { dread: ["entrance", "shock", "snare", "gaze"], motive: "Provoquer une panique contagieuse et entraîner les curieux hors de la zone éclairée.", retreat: "Disparaît derrière un angle dès que plusieurs témoins font bloc." }],
    ["legend-la-llorona", "La Llorona", "tracker", ["presence", "expression", "Attirer les victimes vers la berge par des sanglots trompeurs"], ["strength", "brawl", "Saisir sa proie pour l’entraîner dans le courant"], "legend", null, { dread: ["mist", "snare", "gaze", "home"], motive: "Errer le long des rivières à la nuit tombée et emporter ceux qui répondent à ses pleurs.", retreat: "Ne peut poursuivre loin des berges et s’efface aux premières lueurs de l’aube." }],
    ["legend-croque-mitaine", "Croque-Mitaine", "infiltrator", ["dexterity", "stealth", "Jaillir d’un placard, d’une cave ou du dessous d’un lit"], ["presence", "intimidation", "Transformer un lieu sûr en piège suffocant"], "legend", null, { dread: ["entrance", "maze", "chameleon", "snare"], motive: "Frapper là où ses victimes se croient le plus en sécurité et les entraîner dans le noir.", retreat: "Recule devant la lumière franche et la présence solidaire d’autres occupants." }],
    ["cryptid-nessie", "Monstre du Loch Ness", "predator", ["dexterity", "stealth", "Glisser sous la surface noire du lac sans éveiller l’alerte"], ["strength", "brawl", "Renverser une embarcation ou saisir une proie dans les remous"], "cryptid", null, { dread: ["snare", "home", "chameleon", "unbreakable"], motive: "Défendre les profondeurs de son lac et faire disparaître les intrus trop curieux.", retreat: "Plonge dans les fosses abyssales dès que des embarcations s’approchent en nombre." }],
    ["cryptid-bodmin-beast", "Bête de Bodmin Moor", "predator", ["dexterity", "stealth", "Rôder dans la bruyère et la brume sans un bruit"], ["strength", "brawl", "Bondir sur une proie isolée dans la lande"], "cryptid", null, { dread: ["claws", "chameleon", "senses", "home"], motive: "Chasser sur les landes désertes et ne laisser derrière elle que des traces inexplicables.", retreat: "Se fond dans le brouillard de la lande si des projecteurs ou des chiens la cernent." }],
    ["cryptid-tatzelwurm", "Tatzelwurm", "predator", ["dexterity", "athletics", "Jaillir d’une crevasse rocheuse sur un sentier alpin"], ["strength", "brawl", "Mordre et envelopper sa cible d’un souffle venimeux"], "cryptid", null, { dread: ["poison", "claws", "wall", "snare"], motive: "Surprendre les randonneurs et bergers égarés dans les cols escarpés.", retreat: "Se réfugie dans une faille étroite si ses proies tiennent à distance avec le feu ou le bruit." }],
    ["cryptid-basajaun", "Basajaun", "bodyguard", ["strength", "brawl", "Écarter un intrus d’un coup massif dans la brume des bois"], ["wits", "survival", "Dérouter les voyageurs sur les sentiers de montagne"], "cryptid", null, { dread: ["unbreakable", "home", "beasts", "mist"], motive: "Veiller sur les forêts profondes et chasser quiconque manque de respect à son territoire.", retreat: "S’enfonce dans les gorges brumeuses une fois les intrus reconduits hors des bois." }],
    ["cryptid-black-shuck", "Black Shuck", "tracker", ["wits", "survival", "Suivre un voyageur solitaire sur les chemins côtiers"], ["presence", "intimidation", "Glacer le sang par son regard ardent et son grondement sourd"], "cryptid", null, { dread: ["claws", "senses", "entrance", "gaze"], motive: "Annoncer la mort imminente et traquer ceux qui osent le regarder dans les yeux.", retreat: "Disparaît au seuil d’un lieu consacré ou aux premières lueurs de l’aube." }],
    ["cryptid-kelpie", "Kelpie", "broker", ["manipulation", "persuasion", "Attirer un voyageur fatigué sous l’aspect d’une monture docile"], ["strength", "brawl", "Entraîner sa victime au fond du loch sans qu’elle puisse lâcher prise"], "cryptid", null, { dread: ["snare", "gaze", "skin", "home"], motive: "Piéger les imprudents près des eaux sombres pour les noyer et les dévorer.", retreat: "Lâche prise si sa bride est saisie ou si la proie s’éloigne de la berge." }],
    ["cryptid-tarasque", "Tarasque", "enforcer", ["strength", "brawl", "Broyer un adversaire ou briser un abri sous sa carapace"], ["stamina", "athletics", "Encaisser les assauts sans ralentir sa charge"], "cryptid", null, { dread: ["claws", "unbreakable", "snare", "shock"], motive: "Ravager les berges du fleuve et dévorer quiconque tente de franchir son passage.", retreat: "Se replie dans son antre fluvial si elle est repoussée par un feu nourri ou un rituel d’apaisement." }],
    ["cryptid-owlman", "Homme-Hibou de Mawnan", "predator", ["dexterity", "stealth", "Observer depuis le clocher ou la cime des pins avant de fondre"], ["presence", "intimidation", "Pousser un sifflement aigu qui sidère les témoins"], "cryptid", null, { dread: ["claws", "entrance", "eye", "shock"], motive: "Guetter les bois et les cimetières isolés et fondre sur ceux qui s’attardent au crépuscule.", retreat: "S’élève au-dessus des arbres dès qu’un groupe s’éclaire et reste soudé." }],
    ["cryptid-selma", "Selma (Serpent du Seljord)", "predator", ["dexterity", "stealth", "Suivre une barque à fleur d’eau entre les brumes du fjord"], ["strength", "brawl", "Enserrer ou faire chavirer une cible près du rivage"], "cryptid", null, { dread: ["snare", "home", "chameleon", "senses"], motive: "Régner sur les eaux froides du lac et engloutir ceux qui troublent ses profondeurs.", retreat: "Disparaît sous les vagues dès que les témoins regagnent la terre ferme." }],
    ["cryptid-barghest", "Barghest", "predator", ["dexterity", "stealth", "Surgir dans une ruelle sombre avec le fracas de ses griffes"], ["strength", "brawl", "Déchirer une cible isolée avant qu’elle ne franchisse un pont"], "cryptid", null, { dread: ["claws", "senses", "entrance", "shock"], motive: "Rôder dans les ruelles et les landes nocturnes en quête d’une proie solitaire.", retreat: "Ne peut franchir un cours d’eau courante et s’évanouit à l’approche du jour." }],
    ["cryptid-beast-vosges", "Bête des Vosges", "tracker", ["wits", "survival", "Parcourir des kilomètres de forêt en contournant les battues"], ["strength", "brawl", "Frapper un troupeau ou un promeneur isolé puis disparaître"], "cryptid", null, { dread: ["claws", "senses", "chameleon", "home"], motive: "Chasser de vallée en vallée sans jamais se laisser fixer sur un seul versant.", retreat: "Gagne les crêtes boisées dès qu’une traque coordonnée se met en place." }],
    ["cryptid-lou-carcolh", "Lou Carcolh", "occultist", ["dexterity", "stealth", "Tendre ses tentacules depuis une galerie souterraine humide"], ["strength", "brawl", "Attirer et engloutir un imprudent dans sa coquille géante"], "cryptid", null, { dread: ["snare", "poison", "home", "unbreakable"], motive: "Happer quiconque s’aventure trop près des cavernes et des marais boisés.", retreat: "Se rétracte dans sa carapace et s’enfonce sous terre si la proie rompt son emprise." }],
    ["legend-spring-heeled-jack", "Jack Talons-à-Ressort", "infiltrator", ["dexterity", "athletics", "Bondir par-dessus murs et toits pour couper la fuite d’un passant"], ["strength", "brawl", "Lacérer de ses griffes métalliques dans un souffle de flamme bleue"], "legend", null, { dread: ["fire", "claws", "entrance", "wall"], motive: "Terroriser les passants nocturnes par des apparitions acrobatiques et brutales.", retreat: "S’élance d’un bond prodigieux par-dessus les toits dès que le voisinage donne l’alerte." }],
    ["legend-krampus", "Krampus", "enforcer", ["presence", "intimidation", "Faire résonner ses chaînes et ses cloches pour paralyser sa cible"], ["strength", "brawl", "Capturer un fautif et l’entraver dans son sac ou ses chaînes"], "legend", null, { dread: ["claws", "snare", "shock", "entrance"], motive: "Traquer ceux qui ont rompu les règles et les emporter dans la nuit d’hiver.", retreat: "Cesse la poursuite à l’aube ou face à un foyer protégé et sans faute avouée." }],
    ["legend-dullahan", "Dullahan", "tracker", ["wits", "survival", "Galoper droit vers la maison de celui dont l’heure est venue"], ["presence", "intimidation", "Prononcer le nom de sa cible pour sceller son sort"], "legend", null, { dread: ["entrance", "gaze", "unbreakable", "senses"], motive: "Collecter l’âme qu’il est venu réclamer sans qu’aucune porte ne puisse lui résister.", retreat: "Recule brusquement devant l’or pur, seule matière qu’il redoute." }],
    ["legend-banshee", "Banshee", "occultist", ["presence", "expression", "Pousser une plainte déchirante qui brise le sang-froid des témoins"], ["wits", "investigation", "Repérer la personne marquée par un drame imminent"], "legend", null, { dread: ["mist", "shock", "eye", "entrance"], motive: "Annoncer un malheur fatal et hanter les proches jusqu’à son accomplissement.", retreat: "S’efface dans la brume une fois son avertissement entendu ou au lever du soleil." }],
    ["legend-baba-yaga", "Baba Yaga", "occultist", ["manipulation", "persuasion", "Imposer une épreuve impossible en échange d’une faveur ou d’un passage"], ["resolve", "occult", "Retourner les sentiers de la forêt autour de sa cabane"], "legend", null, { dread: ["home", "maze", "miracle", "eye"], motive: "Mettre à l’épreuve les intrus qui franchissent sa clairière et dévorer ceux qui échouent.", retreat: "Laisse repartir quiconque réussit ses épreuves sans tricher ni céder à la peur." }],
    ["legend-leshy", "Leshy", "tracker", ["wits", "survival", "Effacer les pistes et faire tourner les voyageurs en rond dans les bois"], ["manipulation", "subterfuge", "Imiter un appel familier pour égarer un membre du groupe"], "legend", null, { dread: ["maze", "home", "beasts", "chameleon"], motive: "Égarer ceux qui profanent la forêt jusqu’à ce qu’ils perdent tout repère.", retreat: "Relâche son emprise si les voyageurs s’excusent, retournent leurs vêtements ou quittent les bois." }],
    ["legend-alp", "Alp", "infiltrator", ["dexterity", "stealth", "S’introduire dans une chambre close sous forme d’ombre ou de brume"], ["presence", "intimidation", "Opprimer la poitrine d’un dormeur pour lui insuffler un cauchemar suffocant"], "legend", null, { dread: ["mist", "gaze", "entrance", "chameleon"], motive: "Épuiser sa victime nuit après nuit en se nourrissant de sa terreur nocturne.", retreat: "Fuit si on le nomme, si la pièce est illuminée ou si son couvre-chef est saisi." }],
    ["legend-lorelei", "Lorelei", "broker", ["presence", "expression", "Captiver les voyageurs par un chant envoûtant au bord des rapides"], ["manipulation", "persuasion", "Faire dévier un pilote ou un marcheur vers le précipice"], "legend", null, { dread: ["gaze", "snare", "mist", "home"], motive: "Attirer ceux qui longent le fleuve jusqu’aux rochers où ils sombrent.", retreat: "Se tait et disparaît dans la brume dès que ses cibles résistent à son chant et s’éloignent." }],
    ["legend-nokken", "Nøkken", "broker", ["presence", "expression", "Attirer une proie vers la rive par une mélodie hypnotique"], ["strength", "brawl", "Saisir l’imprudent qui touche l’eau et l’entraîner vers le fond"], "legend", null, { dread: ["gaze", "snare", "skin", "home"], motive: "Attirer les solitaires dans les lacs et rivières sombres grâce à sa musique ou ses illusions.", retreat: "Plonge hors de vue si on prononce son nom ou si l’acier est jeté dans l’eau." }],
    ["legend-erlkonig", "Roi des Aulnes (Erlkönig)", "broker", ["manipulation", "persuasion", "Murmurer des promesses envoûtantes que seule sa cible entend"], ["dexterity", "stealth", "Suivre une fuite à travers la forêt brumeuse sans jamais perdre de terrain"], "legend", null, { dread: ["mist", "gaze", "maze", "entrance"], motive: "Arracher une proie fragile à ses protecteurs en la fascinant dans le brouillard.", retreat: "Cesse la poursuite dès que les fuyards atteignent un abri habité et éclairé." }],
    ["legend-black-annis", "Black Annis", "predator", ["dexterity", "stealth", "Guetter depuis les branches d’un vieux chêne au-dessus du chemin"], ["strength", "brawl", "Saisir une proie de ses griffes de fer pour la traîner dans sa grotte"], "legend", null, { dread: ["claws", "home", "senses", "entrance"], motive: "Chasser à la tombée du soir autour de son antre et ramener ses victimes sous terre.", retreat: "Se terre dans sa caverne dès que le jour paraît ou que des chasseurs approchent avec des torches." }],
    ["legend-strigoi", "Strigoï", "predator", ["dexterity", "stealth", "Revenir hanter ses anciens proches sous un visage presque familier"], ["strength", "brawl", "Drainer la vitalité d’une victime isolée dans la nuit"], "legend", null, { dread: ["claws", "skin", "mist", "unbreakable"], motive: "Revenir d’entre les morts pour s’en prendre aux vivants de son ancien voisinage.", retreat: "Recule devant l’ail, l’eau courante ou le feu, et se retire avant le lever du soleil." }]
  ]
};

function toAction([attribute, skill, label]) {
  return { attribute, skill, label, specialty: label };
}

function compile([id, label, base, first, second, variant, theme, extra]) {
  const template = ARCHETYPES[base];
  const actions = [toAction(first), toAction(second)];
  const uses = action => actions.some(entry => entry.attribute === action.attribute && entry.skill === action.skill);
  const third = template.actions.find(action => !uses(action)) ?? template.actions[2];
  const combat = actions.find(action => Object.hasOwn(COMBAT, action.skill))?.skill ?? template.combat;
  const implementsUsed = template.implementsUsed.filter(key => combat === template.combat || !["knife", "pistol"].includes(key));
  const weapon = { weaponry: "knife", firearms: "pistol" }[combat];
  if (weapon && !implementsUsed.includes(weapon)) implementsUsed.push(weapon);
  return [id, {
    ...template, label, actions: [...actions, third], combat, implementsUsed,
    ...(variant ? { variant } : {}),
    ...(theme ? { theme } : {}),
    ...(extra ?? {})
  }];
}

export const NATURE_ARCHETYPES = Object.fromEntries(Object.entries(rows).map(([nature, entries]) =>
  [nature, Object.fromEntries(entries.map(compile))]));

for (const nature of ["vampire", "werewolf", "mage", "demon"]) {
  for (const role of Object.values(NATURE_ARCHETYPES[nature])) {
    const family = natureFamily(nature, role);
    if (family && role.label.startsWith(`${family} · `)) role.label = role.label.slice(family.length + 3);
  }
}

for (const [family, ids] of Object.entries(LEGACY_SPIRIT_FAMILIES)) {
  for (const id of ids) Object.assign(NATURE_ARCHETYPES.spirit[id], { spiritFamily: family }, LEGACY_SPIRIT_TIES[id]);
}

for (const [id, label, theme, profile, first, second, ban, bane, family] of SPIRIT_ROWS) {
  const [base, emphasis, numina, firstTraits, secondTraits] = SPIRIT_PROFILES[profile];
  const [, role] = compile([id, label, base, [...firstTraits, first], [...secondTraits, second], null, theme]);
  NATURE_ARCHETYPES.spirit[id] = { ...role, spiritFamily: family, entity: [emphasis, numina], ban, bane };
}

for (const nature of EXPANDED_NATURES) {
  const specific = NATURE_ARCHETYPES[nature];
  for (const { row, group, motive, background } of expandedArchetypesFor(nature)) {
    const [id, role] = compile(row);
    const [first, second] = role.actions;
    if (first.attribute === second.attribute && first.skill === second.skill) {
      [role.actions[0], role.actions[1], role.actions[2]] = [second, role.actions[2], first];
    }
    specific[id] = { ...role, profileGroup: group, motive, background };
  }
}

function naturalCombat(role) {
  return {
    ...role, combat: "brawl",
    implementsUsed: role.implementsUsed.filter(key => key !== "knife" && key !== "pistol"),
    actions: role.actions.map(action => ["weaponry", "firearms"].includes(action.skill)
      ? { ...action, attribute: "strength", skill: "brawl", label: "Frapper aux griffes ou mordre", specialty: "Armes naturelles" }
      : action)
  };
}

for (const [id, role] of Object.entries(NATURE_ARCHETYPES.werewolf)) {
  NATURE_ARCHETYPES.werewolf[id] = naturalCombat(role);
}
const commonUratha = Object.fromEntries(Object.entries(ARCHETYPES).map(([id, role]) => [id, naturalCombat(role)]));

export function archetypesFor(nature) {
  return Object.hasOwn(NATURE_ARCHETYPES, nature)
    ? { ...NATURE_ARCHETYPES[nature], ...(nature === "werewolf" ? commonUratha : ARCHETYPES) } : {};
}

export function archetypeFor(nature, id) {
  if (!Object.hasOwn(NATURE_ARCHETYPES, nature)) return undefined;
  const specific = NATURE_ARCHETYPES[nature];
  if (Object.hasOwn(specific, id)) return specific[id];
  const common = nature === "werewolf" ? commonUratha : ARCHETYPES;
  return Object.hasOwn(common, id) ? common[id] : undefined;
}

export function archetypeFamiliesFor(nature) {
  if (!Object.hasOwn(NATURE_ARCHETYPES, nature)) return {};
  if (nature === "spirit") return SPIRIT_FAMILIES;
  if (!Object.hasOwn(GROUP_FIELD_LABELS, nature)) return { base: "Profils de départ", ...PROFILE_GROUPS };
  const families = new Set(Object.entries(NATURE_ARCHETYPES[nature]).map(([id, role]) => natureFamily(nature, role, id) ?? "Autres profils"));
  return Object.fromEntries([...families].sort(frenchOrder.compare).map(label => [label, label]));
}

export function archetypeGroupsFor(nature, family = "all") {
  if (!Object.hasOwn(NATURE_ARCHETYPES, nature)) return [];
  const specific = NATURE_ARCHETYPES[nature];
  const common = { label: "Archétypes communs", choices: nature === "werewolf" ? commonUratha : ARCHETYPES };
  const prefix = nature === "spirit" ? "Esprit" : "Archétypes de la nature";
  const ordered = Object.entries(specific).sort(([, a], [, b]) => frenchOrder.compare(a.label, b.label));
  const groups = Object.entries(archetypeFamiliesFor(nature)).filter(([id]) => family === "all" || family === id)
    .map(([id, label]) => ({
      label: `${prefix} · ${label}`,
      choices: Object.fromEntries(ordered.filter(([archetype, role]) =>
        (Object.hasOwn(GROUP_FIELD_LABELS, nature) ? natureFamily(nature, role, archetype) ?? "Autres profils"
          : role.spiritFamily ?? role.profileGroup ?? "base") === id))
    }));
  return [...groups, common];
}

export function defaultArchetype(nature) {
  return Object.keys(NATURE_ARCHETYPES[nature] ?? {})[0];
}
