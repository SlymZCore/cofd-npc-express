export const PROFILE_GROUPS = {
  observe: "Enquête et observation",
  negotiate: "Influence et négociation",
  defend: "Intervention et protection",
  infiltrate: "Infiltration et poursuite",
  support: "Assistance et préparation"
};

// Each tradition or background is available in five roles. The role supplies
// the primary action and secondary traits; the background supplies its own
// action, supernatural options and motivation.
const roles = {
  mortal: [
    ["Enquêteur", "investigator", "wits", "investigation", "Repérer une incohérence sur place"],
    ["Intermédiaire", "broker", "manipulation", "persuasion", "Obtenir une faveur d’un contact"],
    ["Protecteur", "bodyguard", "strength", "brawl", "S’interposer pendant une altercation"],
    ["Guetteur", "infiltrator", "dexterity", "stealth", "Se faire oublier sur le terrain"],
    ["Logisticien", "technician", "intelligence", "crafts", "Prévoir le matériel et organiser un repli"]
  ],
  hunter: [
    ["Analyste de cellule", "investigator", "intelligence", "investigation", "Cartographier les habitudes d’une menace"],
    ["Agent de liaison", "broker", "presence", "persuasion", "Marchander des renseignements entre cellules"],
    ["Protecteur de terrain", "bodyguard", "strength", "brawl", "Évacuer un partenaire sous pression"],
    ["Éclaireur de la Veille", "infiltrator", "dexterity", "stealth", "Reconnaître un site avant l’intervention"],
    ["Préparateur de cellule", "technician", "intelligence", "crafts", "Adapter le matériel au terrain de la Veille"]
  ],
  wolfblooded: [
    ["Veille de la parenté", "investigator", "wits", "investigation", "Repérer le changement qui inquiète la parenté"],
    ["Porte-parole", "broker", "presence", "empathy", "Faire entendre une inquiétude à la meute"],
    ["Protecteur du foyer", "bodyguard", "strength", "brawl", "Mettre la parenté à l’abri d’une intrusion"],
    ["Éclaireur du territoire", "tracker", "wits", "survival", "Reconnaître une voie de retour sur le territoire"],
    ["Intendant du repaire", "technician", "intelligence", "crafts", "Préparer le repaire pour un retour d’urgence"]
  ],
  ghoul: [
    ["Observateur diurne", "investigator", "wits", "investigation", "Repérer les signes d’une surveillance de jour"],
    ["Mandataire mortel", "broker", "manipulation", "persuasion", "Conclure un arrangement au nom du patron"],
    ["Garde de jour", "bodyguard", "strength", "brawl", "Retenir un intrus jusqu’à la fermeture du refuge"],
    ["Agent hors cour", "infiltrator", "dexterity", "stealth", "Faire un déplacement sans laisser de témoin"],
    ["Intendant du refuge", "technician", "intelligence", "crafts", "Préparer le refuge avant l’aube"]
  ],
  vampire: [
    ["Observateur du domaine", "investigator", "wits", "investigation", "Repérer la rupture d’un rituel de cour"],
    ["Figure de cour", "broker", "manipulation", "persuasion", "Convaincre un témoin de soutenir une faveur"],
    ["Protecteur du domaine", "bodyguard", "strength", "brawl", "Repousser un intrus loin d’un refuge"],
    ["Chasseur discret", "infiltrator", "dexterity", "stealth", "Choisir une approche à l’écart des témoins"],
    ["Intendant nocturne", "technician", "intelligence", "crafts", "Renforcer les ressources utiles à la nuit"]
  ],
  werewolf: [
    ["Observateur du Hisil", "investigator", "wits", "occult", "Déchiffrer une anomalie dans l’Ombre"],
    ["Porte-parole de meute", "leader", "presence", "expression", "Coordonner la meute autour d’un objectif"],
    ["Défenseur de territoire", "bodyguard", "strength", "brawl", "Tenir le passage pendant le repli de la meute"],
    ["Pisteur de la Chasse", "tracker", "wits", "survival", "Reprendre une piste laissée à la frontière"],
    ["Soutien du locus", "occultist", "resolve", "occult", "Stabiliser la préparation autour d’un locus"]
  ],
  mage: [
    ["Chercheur de Mystères", "investigator", "intelligence", "occult", "Relier une signature magique à un Mystère"],
    ["Négociateur de cabale", "broker", "manipulation", "persuasion", "Obtenir l’accès à une ressource magique"],
    ["Protecteur du sanctum", "bodyguard", "resolve", "athletics", "Maintenir une issue ouverte sous pression"],
    ["Explorateur du Voile", "infiltrator", "dexterity", "stealth", "Atteindre discrètement un lieu surveillé"],
    ["Préparateur de rites", "occultist", "intelligence", "crafts", "Choisir les éléments physiques d’un rite"]
  ],
  demon: [
    ["Auditeur de la Machine", "investigator", "wits", "investigation", "Remonter d’une anomalie à sa tâche d’origine"],
    ["Intermédiaire de pactes", "broker", "manipulation", "subterfuge", "Négocier tout en protégeant sa Couverture"],
    ["Opérateur sous pression", "bodyguard", "strength", "brawl", "Défendre le point de sortie d’une Couverture menacée"],
    ["Agent sous Couverture", "infiltrator", "dexterity", "stealth", "Éviter de compromettre sa Couverture en filature"],
    ["Soutien de réseau", "technician", "intelligence", "crafts", "Préparer un relais avant qu’une Couverture tombe"]
  ],
  ghost: [
    ["Témoin spectral", "investigator", "wits", "investigation", "Attirer l’attention sur une trace de sa mort"],
    ["Créancier spectral", "broker", "manipulation", "empathy", "Faire sentir aux vivants ce qui reste à accomplir"],
    ["Sentinelle de l’ancrage", "bodyguard", "resolve", "occult", "Résister à une tentative de séparation de son ancrage"],
    ["Présence furtive", "infiltrator", "dexterity", "stealth", "Reprendre sa hantise hors du regard des vivants"],
    ["Guide des vivants", "medic", "composure", "empathy", "Réconforter quelqu’un près du lieu de sa mort"]
  ],
  angel: [
    ["Vérificateur de mission", "investigator", "wits", "investigation", "Détecter qu’un ordre a été modifié dans la chaîne"],
    ["Émissaire d’Infrastructure", "broker", "manipulation", "persuasion", "Faire accepter une consigne à un intermédiaire"],
    ["Sentinelle du protocole", "bodyguard", "strength", "brawl", "Interdire l’accès au cœur d’une Infrastructure"],
    ["Observateur invisible", "infiltrator", "dexterity", "stealth", "Surveiller un cycle sans révéler sa présence"],
    ["Auxiliaire de maintenance", "technician", "resolve", "crafts", "Remettre une étape du protocole sur ses rails"]
  ],
  nightmare: [
    ["Guetteur de signes", "investigator", "wits", "investigation", "Apprendre ce que la victime redoute en silence"],
    ["Tentateur", "broker", "manipulation", "subterfuge", "Obtenir une invitation en jouant sur une faiblesse"],
    ["Exécuteur", "enforcer", "strength", "brawl", "Couper la retraite au moment de la panique"],
    ["Traqueur", "predator", "dexterity", "stealth", "Faire sentir sa présence en restant hors de vue"],
    ["Tisseur de pièges", "occultist", "resolve", "occult", "Maintenir le décor du cauchemar jusqu’au piège"]
  ]
};

// ID, background, trait pair, signature action, motivation, and (where used)
// specialized supernatural kit(s). Themes on ephemeral actors are anchors
// for ghosts and Influences for angels.
const backgrounds = {
  mortal: [
    ["food-market", "Marché couvert", "wits", "streetwise", "Retrouver un vendeur parti en avance", "Préserver l’entraide entre commerçants."],
    ["night-bakery", "Boulangerie de nuit", "wits", "crafts", "Reconnaître un changement au milieu d’une fournée", "Éviter que la boutique ferme au petit matin."],
    ["waterfront", "Docks", "stamina", "athletics", "Déplacer une charge sur un quai glissant", "Empêcher qu’un inconnu mette un collègue en danger."],
    ["subway", "Métro", "wits", "survival", "Retrouver la sortie la plus proche après une coupure", "Rétablir l’accès pour les voyageurs bloqués."],
    ["public-library", "Bibliothèque municipale", "intelligence", "academics", "Retrouver un numéro archivé", "Rendre une information accessible à ceux qui en ont besoin."],
    ["boarding-house", "Pension de famille", "wits", "empathy", "Distinguer un habitué d’un visiteur inquiet", "Préserver un lieu de repos pour ses pensionnaires."],
    ["cinema", "Cinéma de quartier", "dexterity", "crafts", "Remettre une projection sur pied", "Sauver la dernière séance sans affoler la salle."],
    ["garage", "Garage indépendant", "intelligence", "crafts", "Identifier une panne à son bruit", "Garder son atelier ouvert et protéger sa réputation."],
    ["funeral-home", "Pompes funèbres", "composure", "empathy", "Orienter une famille au moment d’une formalité", "Faire respecter les dernières volontés d’un défunt."],
    ["animal-shelter", "Refuge animalier", "presence", "animalKen", "Rassurer un animal récemment arrivé", "Trouver une place sûre pour les animaux dont il s’occupe."],
    ["community-radio", "Radio associative", "presence", "expression", "Faire passer une information clairement à l’antenne", "Faire entendre un témoignage ignoré ailleurs."],
    ["night-bus", "Bus de nuit", "dexterity", "drive", "Adapter la conduite à un détour imprévu", "Ramener les voyageurs malgré la fermeture des routes."],
    ["street-kitchen", "Cantine solidaire", "manipulation", "socialize", "Organiser une distribution sans dispute", "Servir les habitués même quand les ressources manquent."],
    ["civil-records", "État civil", "intelligence", "politics", "Suivre une demande entre deux services", "Conserver l’accès aux dossiers dont dépend une famille."],
    ["campground", "Camping saisonnier", "wits", "survival", "Reconnaître les traces près d’un emplacement isolé", "Ramener un campeur qui manque à l’appel."],
    ["laundry", "Laverie", "wits", "investigation", "Reconstituer l’ordre des visites avec des objets oubliés", "Faire parvenir un objet perdu à son propriétaire."],
    ["electrical-shop", "Atelier de réparation", "dexterity", "crafts", "Isoler une panne avant qu’elle se propage", "Tenir un engagement envers un client."],
    ["local-newspaper", "Journal local", "intelligence", "investigation", "Recouper des versions incompatibles", "Publier un fait que quelqu’un cherche à étouffer."],
    ["youth-center", "Centre jeunesse", "presence", "empathy", "Gagner la confiance d’une personne qui refuse de parler", "Mettre un jeune à l’abri d’une pression extérieure."],
    ["pharmacy", "Pharmacie de garde", "intelligence", "medicine", "Hiérarchiser des demandes simultanées", "Assurer la continuité d’un traitement urgent."],
    ["coffee-shop", "Café-brasserie", "wits", "socialize", "Gérer un service chargé tout en écoutant les habitués", "Garder une clientèle fidèle et une salle calme."],
    ["real-estate", "Agence immobilière", "manipulation", "persuasion", "Évaluer un bien et conclure un bail difficile", "Boucler la vente sans mauvaise surprise sur le dossier."],
    ["retail-store", "Commerce de détail", "wits", "empathy", "Cerner rapidement ce qu’un client cherche vraiment", "Tenir son chiffre et éviter les vols en rayon."],
    ["beauty-salon", "Salon et soins", "dexterity", "crafts", "Exécuter un geste précis tout en mettant le client à l’aise", "Fidéliser ses clients et préserver la réputation du salon."],
    ["railway", "Réseau ferroviaire", "wits", "investigation", "Repérer une anomalie sur une rame ou une voie", "Maintenir la sécurité et la ponctualité des trains."],
    ["airport", "Plateforme aéroportuaire", "composure", "science", "Appliquer une procédure stricte sous pression", "Assurer le départ des passagers sans incident."],
    ["freight", "Transport et logistique", "dexterity", "drive", "Livrer une cargaison fragile dans les délais", "Respecter la tournée sans endommager la marchandise."],
    ["maritime", "Activité maritime", "wits", "survival", "Lire la météo et les courants avant de prendre la mer", "Ramener l’équipage et le bateau à bon port."],
    ["university", "Enseignement et recherche", "intelligence", "academics", "Retrouver une référence clé ou vulgariser un sujet complexe", "Faire progresser ses élèves ou ses travaux de recherche."],
    ["theater-music", "Spectacle vivant", "presence", "expression", "Captiver une salle dès la première réplique ou note", "Réussir la représentation malgré les imprévus."],
    ["publishing", "Édition et création", "intelligence", "expression", "Mettre en forme une œuvre ou traduire une nuance délicate", "Livrer un travail irréprochable avant le bouclage."],
    ["heritage", "Patrimoine et art", "intelligence", "academics", "Authentifier une pièce ancienne et retracer sa provenance", "Préserver des objets rares des faussaires et des pillards."],
    ["hospital", "Milieu hospitalier", "intelligence", "medicine", "Poser un diagnostic fiable dans l’urgence", "Sauver le patient malgré le manque de moyens."],
    ["dental-care", "Cabinet de soins", "dexterity", "medicine", "Soulager un patient par un geste technique précis", "Offrir un suivi durable et rassurant."],
    ["mental-care", "Accompagnement et soin", "composure", "empathy", "Apaiser une personne en détresse psychologique", "Aider ses patients à retrouver leur autonomie."],
    ["fire-rescue", "Secours et monde rural", "stamina", "athletics", "Tenir un effort physique intense sur le terrain", "Protéger les personnes, les bêtes et les récoltes."],
    ["justice", "Système judiciaire", "intelligence", "politics", "Conduire une procédure ou démonter un dossier fragile", "Faire aboutir l’enquête ou le jugement selon la loi."],
    ["defense", "Forces de l’ordre et sûreté", "wits", "investigation", "Évaluer une menace et sécuriser une zone sensible", "Protéger le public et neutraliser le danger."],
    ["finance", "Banque et comptabilité", "intelligence", "academics", "Repérer une irrégularité dans un bilan financier", "Protéger les actifs de ses clients et éviter le scandale."],
    ["public-office", "Fonction publique", "manipulation", "politics", "Débloquer un dossier bloqué entre plusieurs administrations", "Faire avancer un projet d’intérêt général."],
    ["construction", "Chantier et bâtiment", "strength", "crafts", "Monter ou réparer un ouvrage solide dans les règles de l’art", "Livrer le chantier à temps et en sécurité."],
    ["wood-metal", "Artisanat d’atelier", "dexterity", "crafts", "Façonner une pièce sur mesure avec précision", "Honorer son savoir-faire et ses commandes."],
    ["engineering", "Ingénierie et travaux", "intelligence", "science", "Calculer la résistance d’une structure et coordonner les équipes", "Garantir la fiabilité de l’ouvrage sur le long terme."],
    ["digital-craft", "Numérique et précision", "intelligence", "computer", "Diagnostiquer un bug complexe ou réparer un mécanisme fin", "Maintenir les systèmes en état de marche."],
    ["street-crime", "Petite délinquance", "dexterity", "larceny", "Détourner l’attention d’une cible et disparaître dans la foule", "Faire un coup rapide sans se faire coincer par la police."],
    ["gang-crew", "Gang de quartier", "presence", "intimidation", "Imposer la loi du gang sur un coin de rue", "Défendre le territoire du gang et sa réputation."],
    ["drug-trade", "Trafic de stupéfiants", "wits", "streetwise", "Écouler la marchandise en repérant les civils et la police", "Protéger le point de deal et la recette du soir."],
    ["organized-crime", "Crime organisé", "manipulation", "persuasion", "Faire comprendre le prix d’une dette sans hausser le ton", "Préserver les affaires de l’organisation et faire taire les témoins."],
    ["black-market", "Marché noir", "intelligence", "subterfuge", "Livrer une marchandise illégale sans laisser de trace", "Encaisser le paiement et couper tout lien avec l’acheteur."],
    ["urban-predators", "Bas-fonds et menaces", "manipulation", "subterfuge", "Piéger une cible vulnérable avant qu’elle ne comprenne", "Tirer profit du chaos ou accomplir son obsession."],
    ["occult-seers", "Voyance et spiritisme", "wits", "occult", "Capter un présage ou lire les tourments d’un client", "Gagner sa vie entre intuition réelle et mise en scène."],
    ["occult-practitioners", "Pratiques occultes", "intelligence", "occult", "Reconnaître un symbole ancien ou improviser un rituel de protection", "Repousser ou maîtriser des forces qui le dépassent."],
    ["occult-fringe", "Marges ésotériques", "wits", "investigation", "Remonter la piste d’un phénomène étrange ou d’une relique", "Prouver l’existence de l’invisible ou en tirer profit."],
    ["adult-work", "Charme et travail du sexe", "presence", "persuasion", "Séduire un client et obtenir ses confidences sans baisser sa garde", "Protéger son indépendance, son argent et sa sécurité."],
    ["nightlife-clubs", "Vie nocturne", "wits", "socialize", "Lire l’ambiance d’une salle bondée avant qu’un incident éclate", "Faire tourner la nuit et gérer les clients difficiles."],
    ["gambling-vice", "Jeux et vices clandestins", "manipulation", "streetwise", "Tenir les paris et repérer un tricheur ou un indicateur", "Encaisser sa part sans attirer la descente de police."],
    ["shady-professions", "Zones grises", "manipulation", "subterfuge", "Effacer une trace gênante ou monnayer un secret compromettant", "Vendre ses services au plus offrant sans se faire prendre."]
  ],
  hunter: [
    ["drained-victims", "Disparitions liées à la Vitae", "intelligence", "medicine", "Repérer une perte de sang difficile à expliquer", "Retrouver une personne avant son prochain rendez-vous nocturne."],
    ["eaten-block", "Périmètre d’une meute", "wits", "survival", "Distinguer une piste de territoire d’un passage ordinaire", "Éviter qu’un quartier devienne le terrain d’une chasse."],
    ["blackout", "Pannes rituelles", "intelligence", "science", "Recouper des coupures qui suivent le même cycle", "Interrompre la prochaine panne sans exposer la cellule."],
    ["believers", "Culte de façade", "manipulation", "subterfuge", "Tenir une histoire préparée face aux initiés", "Extraire un proche d’une emprise qui se resserre."],
    ["returning-dead", "Défunts qui reviennent", "resolve", "occult", "Éprouver le lien entre un objet et une apparition", "Rendre un lieu praticable à ceux qui y vivent."],
    ["werewolf-clues", "Pistes d’argent", "wits", "investigation", "Comparer des blessures relevées dans plusieurs affaires", "Identifier l’origine d’une attaque avant d’accuser un innocent."],
    ["psychic-compulsion", "Témoins sous influence", "composure", "empathy", "Distinguer une conviction d’un récit appris", "Ramener un témoin à sa version des faits."],
    ["missed-time", "Temps manquant", "intelligence", "academics", "Réconcilier des heures incompatibles dans un dossier", "Retrouver l’événement autour duquel la mémoire se dérobe."],
    ["false-identities", "Identités contradictoires", "wits", "subterfuge", "Déceler les détails qu’une fausse biographie oublie", "Établir qui bénéficiait de la confusion."],
    ["old-pact", "Pacte mis au jour", "manipulation", "politics", "Repérer à qui profite une clause oubliée", "Empêcher une dette cachée de passer à un innocent."],
    ["urban-locus", "Accès à un locus", "intelligence", "occult", "Distinguer le passage d’un effet secondaire", "Établir une veille autour du point de passage."],
    ["strange-sleep", "Cauchemars contagieux", "wits", "empathy", "Reconnaître la première image partagée par les témoins", "Trouver le point de départ d’un rêve qui s’étend."],
    ["red-market", "Marché de reliques", "manipulation", "streetwise", "Reconnaître une provenance inventée dans une vente", "Retirer une relique dangereuse de la circulation."],
    ["empty-homes", "Logements abandonnés", "wits", "larceny", "Lire dans une serrure les signes d’un accès forcé", "Retrouver les occupants disparus sans alerter leurs poursuivants."],
    ["forest-calls", "Appels en forêt", "wits", "animalKen", "Distinguer un cri animal d’une imitation", "Faire revenir une équipe qui suit le mauvais appel."],
    ["infrastructure-patrol", "Infrastructure sous veille", "intelligence", "computer", "Comparer trois traces d’accès au même site", "Comprendre le rôle du site avant qu’il change d’emplacement."],
    ["survivor-shelter", "Asile des survivants", "presence", "empathy", "Faire accepter son aide à un survivant méfiant", "Éviter qu’une personne sauvée soit localisée de nouveau."],
    ["witness-transport", "Transfert de témoins", "dexterity", "drive", "Rester sur un trajet praticable malgré un détour", "Amener un témoin à l’abri avant la tombée du jour."],
    ["occult-contamination", "Contamination occulte", "intelligence", "science", "Reconnaître la première divergence dans des échantillons", "Séparer le phénomène de ses victimes."],
    ["city-truce", "Trêve de quartier", "presence", "persuasion", "Faire garantir un passage aux deux parties", "Obtenir un répit pour les personnes entre deux factions."]
  ],
  wolfblooded: [
    ["pack-dinner", "Table de la meute", "presence", "socialize", "Éviter une querelle autour d’un repas de meute", "Maintenir le foyer ouvert aux membres qui reviennent.", "medium"],
    ["harmony-watch", "Retour de Chasse", "composure", "empathy", "Reconnaître une tension qui persiste après le repli", "Aider un proche à reprendre sa place parmi les siens.", "sight"],
    ["locus-boundary", "Bordure du locus", "wits", "occult", "Suivre un changement de résonance", "Maintenir la parenté à distance d’un passage instable.", "sight"],
    ["night-shift", "Relais de nuit", "wits", "streetwise", "Repérer la personne qui peut transmettre un message", "Garder une ligne ouverte vers les proches.", "medium"],
    ["rural-den", "Repaire isolé", "intelligence", "survival", "Prévoir un trajet abrité jusqu’à la route", "Garder le repaire accessible malgré l’isolement.", "flesh"],
    ["toolshed", "Atelier du territoire", "dexterity", "crafts", "Réparer un objet utile avant la prochaine sortie", "Mettre un matériel fiable à portée de la meute.", "hands"],
    ["stolen-relic", "Relique de la parenté", "intelligence", "academics", "Retrouver l’origine d’un objet transmis", "Restituer une pièce qui intéresse plusieurs proches.", "sight"],
    ["shadows-on-porch", "Ombres au seuil", "resolve", "occult", "Faire parler une présence au seuil", "Apprendre ce qui attire un esprit vers sa famille.", "medium"],
    ["safe-route", "Chemin de retour", "dexterity", "drive", "Ramener un proche hors du chemin visible", "Conserver un trajet sûr quand la meute se replie.", "hands"],
    ["scent-training", "Apprentissage de piste", "wits", "animalKen", "Repérer le moment où le chien perd la piste", "Éviter qu’un jeune de la parenté se perde dehors.", "flesh"],
    ["emergency-care", "Soins du repaire", "wits", "medicine", "Traiter en priorité une blessure qui s’aggrave", "Rendre un blessé à sa famille dans un état stable.", "hands"],
    ["pack-contracts", "Accords de voisinage", "manipulation", "persuasion", "Faire tenir un accord oral après un incident", "Épargner aux voisins un conflit entre meutes.", "medium"],
    ["sound-witness", "Écoute du Crépuscule", "composure", "investigation", "Localiser le départ d’un bruit sans source", "Comprendre un avertissement avant qu’il se répète.", "sight"],
    ["broken-fence", "Frontière du territoire", "presence", "intimidation", "Faire rebrousser chemin à un intrus hésitant", "Maintenir une limite que la parenté traverse souvent.", "flesh"],
    ["animal-sheltering", "Refuge pour les bêtes", "presence", "animalKen", "Calmer les animaux après le passage d’un esprit", "Préserver un abri connu de la meute.", "flesh"],
    ["hidden-letters", "Messages scellés", "dexterity", "larceny", "Évaluer si un contenant a déjà été ouvert", "Faire parvenir un signe intact à la personne prévue.", "hands"],
    ["first-change", "Veille de la Première Mue", "presence", "empathy", "Reconnaître qu’un proche redoute ce qui lui arrive", "Préparer une présence rassurante au moment de la Mue.", "sight"],
    ["old-tongue", "Souvenirs de la Langue Première", "intelligence", "expression", "Restituer un mot entendu uniquement en rêve", "Transmettre un avertissement que la meute peut vérifier.", "medium"],
    ["family-hiding", "Identité de la parenté", "manipulation", "subterfuge", "Justifier une absence sans livrer un proche", "Protéger l’identité d’un membre exposé.", "hands"],
    ["adopted-kin", "Parenté adoptive", "presence", "persuasion", "Faire accepter un allié qui ne connaît pas les usages", "Donner une place sûre à quelqu’un que la meute a recueilli.", "medium"]
  ],
  ghoul: [
    ["sire-missing", "Maître introuvable", "wits", "streetwise", "Retrouver le dernier intermédiaire du maître", "Comprendre qui a interrompu son approvisionnement.", "runner"],
    ["court-ledgers", "Comptes du domaine", "intelligence", "politics", "Relier une faveur à son véritable bénéficiaire", "Préserver les preuves d’une dette due à sa maison.", "veil"],
    ["day-rest", "Maison du sommeil diurne", "composure", "investigation", "Relever un signe de passage près d’une chambre close", "Tenir le refuge intact jusqu’au réveil.", "warden"],
    ["mortuary-keys", "Chambres funéraires", "intelligence", "medicine", "Discerner les traces qui compromettent une version officielle", "Faire disparaître une contradiction avant sa découverte.", "veil"],
    ["daytime-dispute", "Litige en plein jour", "presence", "intimidation", "Faire cesser un conflit avant qu’il atteigne le refuge", "Éviter que le maître doive répondre d’un incident mortel.", "fighter"],
    ["classified-refuge", "Refuge sous fausse adresse", "manipulation", "subterfuge", "Justifier l’accès à une adresse absente du registre", "Empêcher qu’un observateur remonte au véritable refuge.", "veil"],
    ["day-courier", "Courses avant le coucher du soleil", "dexterity", "drive", "Rester à l’heure malgré l’interruption d’un trajet", "Remettre un bien avant que le domaine ne ferme.", "runner"],
    ["borrowed-haven", "Asile d’un second maître", "wits", "empathy", "Distinguer l’hospitalité de la prise de contrôle", "Se ménager un refuge sans trahir son premier engagement.", "warden"],
    ["dance-floor", "Porte du club", "presence", "socialize", "Choisir qui peut rejoindre une salle privée", "Empêcher les affaires du domaine de déborder en public.", "fighter"],
    ["old-blood", "Dernier flacon", "resolve", "medicine", "Repérer les symptômes d’un besoin qui s’aggrave", "Protéger la réserve qui lui permet de tenir.", "warden"],
    ["doctor-house", "Cabinet de soins privé", "intelligence", "medicine", "Faire passer une consultation pour une visite ordinaire", "Garder les traces du service hors des dossiers publics.", "veil"],
    ["transfer-favors", "Faveurs à remettre", "manipulation", "persuasion", "Transmettre une offre sans engager deux fois sa maison", "Faire respecter la part de son maître dans un arrangement.", "runner"],
    ["backstock", "Dépôt du domaine", "intelligence", "crafts", "Anticiper une rupture matérielle avant le réveil", "Conserver les équipements indispensables au refuge.", "warden"],
    ["day-scuffle", "Débiteur récalcitrant", "strength", "athletics", "Faire lâcher prise dans une bousculade", "Obtenir qu’un débiteur se présente au prochain rendez-vous.", "fighter"],
    ["dead-letter", "Dépôt de courrier secret", "dexterity", "larceny", "Repérer un dépôt fouillé avant le retrait", "Protéger la chaîne de messagers du domaine.", "runner"],
    ["old-contract", "Succession falsifiée", "intelligence", "academics", "Reconstituer la transmission officielle d’un bien", "Éviter que le refuge change de mains sur le papier.", "veil"],
    ["day-dog", "Chenil du refuge", "manipulation", "animalKen", "Prévenir un aboiement intempestif", "Conserver une alerte fiable pendant le jour.", "warden"],
    ["formal-retinue", "Suite en visite", "composure", "socialize", "Reconnaître une offense lors d’une présentation", "Préserver le maître d’une querelle de préséance.", "runner"],
    ["masterless", "Maisonnée sans patron", "resolve", "streetwise", "Trouver un allié qui ne réclame pas d’exclusivité", "Maintenir la maisonnée jusqu’à l’arrivée d’un nouvel appui.", "fighter"],
    ["half-secret", "Famille tenue à l’écart", "manipulation", "empathy", "Donner une raison crédible à une longue absence", "Préserver le lien avec les siens hors du domaine.", "veil"]
  ],
  vampire: [
    ["old-lease", "Ventrue du bail centenaire", "intelligence", "politics", "Retrouver le détenteur légal d’un refuge", "Conserver le pouvoir sur un bien revendiqué.", ["ventrue-rule", "ventrue-hold"]],
    ["court-oath", "Ventrue du serment de cour", "presence", "persuasion", "Faire réitérer une promesse devant un témoin", "Maintenir un réseau d’obligations loyales.", ["ventrue-rule", "ventrue-hold"]],
    ["bloodline-farm", "Ventrue du domaine rural", "manipulation", "animalKen", "Calmer les bêtes à la limite du domaine", "Préserver un domaine qui nourrit plusieurs générations.", ["ventrue-beast", "ventrue-hold"]],
    ["harbor-vassals", "Ventrue des vassaux du port", "manipulation", "streetwise", "Reconstituer le trajet d’une dette entre deux quais", "Faire tenir la chaîne de services qui contrôle les quais.", ["ventrue-hold", "ventrue-rule"]],
    ["closed-archive", "Mekhet des dossiers clos", "intelligence", "academics", "Trouver le dossier dont un nom a disparu", "Déterminer pourquoi un autre Damné efface son passage.", ["mekhet-eye", "mekhet-veil"]],
    ["silent-gallery", "Mekhet des galeries silencieuses", "dexterity", "stealth", "Suivre un changement de ronde dans une galerie", "Observer un lieu de réunion avant qu’il change de propriétaire.", ["mekhet-veil", "mekhet-eye"]],
    ["blood-echo", "Mekhet des souvenirs de sang", "wits", "empathy", "Distinguer l’émotion actuelle d’une trace ancienne", "Découvrir ce qui trouble le souvenir d’un témoin.", ["mekhet-eye", "mekhet-veil"]],
    ["midnight-press", "Mekhet de la presse nocturne", "intelligence", "investigation", "Relier une rumeur à une source oubliée", "Empêcher une indiscrétion de devenir un scandale.", ["mekhet-veil", "mekhet-eye"]],
    ["salon-opening", "Daeva des salons privés", "presence", "socialize", "Attirer un invité qui ne fréquente pas la cour", "Préparer une rencontre dont on parlera après son départ.", ["daeva-court", "daeva-duel"]],
    ["red-floor", "Daeva des duels de salon", "dexterity", "weaponry", "Garder son équilibre au premier échange", "Faire reconnaître le résultat d’un duel sans prolonger l’affront.", ["daeva-duel", "daeva-court"]],
    ["patron-night", "Daeva du mécénat nocturne", "manipulation", "expression", "Convaincre un artiste d’accepter une invitation", "Conserver la confiance d’un protégé convoité.", ["daeva-court", "daeva-duel"]],
    ["late-dance", "Daeva des dernières danses", "dexterity", "athletics", "Traverser une foule dense sans perdre le rythme", "Retrouver une relation qui s’éloigne de la scène nocturne.", ["daeva-duel", "daeva-court"]],
    ["rail-hunt", "Gangrel des voies de triage", "wits", "survival", "Reprendre une piste entre des voies désertes", "Préserver les passages utiles à sa chasse.", ["gangrel-body", "gangrel-beast"]],
    ["wild-kennels", "Gangrel des chiens errants", "manipulation", "animalKen", "Lire l’agitation d’une bande de chiens", "Garder l’alerte sur les limites d’un terrain de chasse.", ["gangrel-beast", "gangrel-body"]],
    ["river-haven", "Gangrel des berges", "stamina", "survival", "Endurer le froid dans un refuge inondé", "Faire la preuve qu’un abri oublié reste à lui.", ["gangrel-body", "gangrel-beast"]],
    ["dead-orchard", "Gangrel du verger abandonné", "resolve", "animalKen", "Repérer les déplacements des bêtes sous les arbres", "Conserver un endroit où sa Bête peut se calmer.", ["gangrel-beast", "gangrel-body"]],
    ["closed-tunnels", "Nosferatu des tunnels condamnés", "wits", "larceny", "Repérer un scellement déplacé en silence", "Défendre les passages que sa lignée connaît.", ["nosferatu-veil", "nosferatu-terror"]],
    ["night-dread", "Nosferatu des peurs racontées", "presence", "intimidation", "Tirer parti d’une peur installée dans le quartier", "Faire respecter un interdit que plus personne n’ose vérifier.", ["nosferatu-terror", "nosferatu-veil"]],
    ["under-court", "Nosferatu des audiences souterraines", "manipulation", "persuasion", "Faire parler un visiteur qui demande l’anonymat", "Maintenir une audience accessible sans exposer ses invités.", ["nosferatu-veil", "nosferatu-terror"]],
    ["public-shame", "Nosferatu des humiliations publiques", "presence", "expression", "Reconnaître le mot qui fait taire un cercle", "Empêcher la cour d’effacer une ancienne offense.", ["nosferatu-terror", "nosferatu-veil"]]
  ],
  werewolf: [
    ["first-aid-howl", "Hurlement de rassemblement", "presence", "expression", "Rallier les membres séparés par un obstacle", "Ramener la meute ensemble avant la fin de la Chasse.", "Cahalith"],
    ["pack-history", "Récit d’une meute disparue", "intelligence", "academics", "Reconstituer une Chasse à partir de versions divergentes", "Rappeler ce que la meute doit aux absents.", "Cahalith"],
    ["dream-tracks", "Visions avant la Chasse", "resolve", "occult", "Isoler le détail récurrent d’un rêve de meute", "Comprendre un avertissement avant de partir.", "Cahalith"],
    ["glory-den", "Haut fait revendiqué", "manipulation", "expression", "Restituer le nom oublié d’un participant", "Faire reconnaître une action sans rouvrir une querelle.", "Cahalith"],
    ["debt-boundary", "Serment de frontière", "presence", "persuasion", "Faire sceller les limites d’un territoire partagé", "Éviter que deux meutes se disputent la même piste.", "Elodoth"],
    ["balance-victim", "Témoin entre deux mondes", "wits", "empathy", "Reconnaître quel interlocuteur déforme l’accord", "Obtenir des engagements que les deux parties comprennent.", "Elodoth"],
    ["guest-right", "Droit de passage", "manipulation", "politics", "Trouver le garant d’un passage contesté", "Empêcher une contestation de déclencher une Chasse.", "Elodoth"],
    ["broken-oath", "Rupture d’un pacte", "wits", "investigation", "Vérifier qui a rompu l’accord en premier", "Faire réparer le tort avant que la meute riposte.", "Elodoth"],
    ["flesh-watch", "Veille d’un lieu contaminé", "wits", "occult", "Distinguer un changement de résonance d’une intrusion", "Protéger le locus contre une influence qui s’étend.", "Ithaeur"],
    ["rite-patient", "Purification du repaire", "intelligence", "crafts", "Assembler les supports requis près du locus", "Rendre de nouveau utilisable un repaire compromis.", "Ithaeur"],
    ["spirit-envoys", "Conseil des esprits mineurs", "manipulation", "empathy", "Comprendre ce qu’un esprit refuse de dire directement", "Établir quel esprit peut répondre pour son groupe.", "Ithaeur"],
    ["spirit-illness", "Hantise mêlée à l’Ombre", "intelligence", "occult", "Identifier l’entité qui entretient la résonance", "Délier l’emprise sans abandonner les habitants.", "Ithaeur"],
    ["blind-approach", "Chemin de la Lune cachée", "dexterity", "stealth", "Traverser un passage éclairé à contretemps", "Trouver une approche avant que la proie ne soit avertie.", "Irraka"],
    ["city-quarry", "Piste au milieu des foules", "wits", "streetwise", "Reconnaître le signe d’une proie sortie du flux", "Empêcher une cible de se fondre dans le quartier.", "Irraka"],
    ["brush-trap", "Détour par les friches", "wits", "survival", "Trouver un passage que la proie juge impraticable", "Rejoindre la meute avant que la piste ne refroidisse.", "Irraka"],
    ["hidden-trail", "Piste de traverse", "composure", "investigation", "Déceler une empreinte posée pour détourner la piste", "Faire revenir les autres sur le trajet véritable.", "Irraka"],
    ["first-charge", "Premier choc de la Chasse", "strength", "brawl", "Rompre le premier barrage de la cible", "Laisser à la meute assez de temps pour franchir le passage.", "Rahu"],
    ["duel-ground", "Duel de territoire", "dexterity", "brawl", "Tenir sa distance avant le premier coup de griffes", "Canaliser une dispute de territoire dans un affrontement convenu.", "Rahu"],
    ["last-retreat", "Arrière-garde sous la pleine lune", "stamina", "athletics", "Garder son appui pendant un repli", "Faire sortir les autres avant de décrocher.", "Rahu"],
    ["blood-rage", "Frénésie imminente", "composure", "intimidation", "Faire reculer une menace avant de perdre sa retenue", "Mettre les alliés hors de danger quand la colère monte.", "Rahu"]
  ],
  mage: [
    ["drowned", "Moros des noyés", "wits", "occult", "Faire émerger le récit d’un mort dont le corps manque", "Retrouver celui dont la disparition reste sans témoin.", ["dead-medium", "dead-forensic"]],
    ["death-register", "Moros des morts sans nom", "intelligence", "medicine", "Comparer la blessure d’un corps avec sa trace funéraire", "Identifier un mort qu’on a tenté d’effacer.", ["dead-forensic", "dead-medium"]],
    ["restless-shades", "Moros des ombres récalcitrantes", "resolve", "occult", "Distinguer ce qui maintient une présence en colère", "Faire sortir les vivants d’une hantise qui se resserre.", ["dead-exorcist", "dead-shadow"]],
    ["material-relics", "Moros des matières anciennes", "intelligence", "crafts", "Identifier la matière ajoutée lors d’une restauration", "Rétablir l’origine d’une relique altérée.", ["matter", "dead-forensic"]],
    ["lost-hour", "Acanthus de l’heure perdue", "intelligence", "investigation", "Comparer des traces qui ne peuvent dater du même moment", "Rendre son heure manquante à une victime.", ["past", "timing"]],
    ["moment-of-truth", "Acanthus des instants décisifs", "composure", "empathy", "Reconnaître quand une hésitation devient un choix", "Faire intervenir la cabale au seul moment utile.", ["timing", "luck"]],
    ["dangerous-bet", "Acanthus des paris impossibles", "manipulation", "subterfuge", "Laisser entendre qu’un pari a déjà trouvé preneur", "Comprendre quel événement fait basculer une chaîne de chances.", ["luck", "timing"]],
    ["doomed-oath", "Acanthus des sorts d’infortune", "resolve", "occult", "Distinguer une menace diffuse d’un signe de malédiction", "Préserver quelqu’un que le hasard frappe trop régulièrement.", ["fate-ward", "past"]],
    ["stolen-memory", "Mastigos des souvenirs volés", "wits", "empathy", "Détecter le changement d’une réaction à un souvenir", "Rendre son histoire à une personne qui ne la reconnaît plus.", ["memory", "influence"]],
    ["borrowed-desire", "Mastigos des désirs imposés", "manipulation", "empathy", "Reconnaître la demande qui ne vient pas de son auteur", "Permettre à une personne de prendre sa propre décision.", ["influence", "memory"]],
    ["sealed-links", "Mastigos des liens scellés", "intelligence", "occult", "Délimiter les objets qui maintiennent un lien actif", "Mettre un refuge à l’abri d’une intrusion sympathique.", ["space-ward", "space-track"]],
    ["missing-connections", "Mastigos des liens introuvables", "wits", "investigation", "Relier un objet abandonné à une adresse inattendue", "Remonter une piste qui ignore les distances ordinaires.", ["space-track", "space-ward"]],
    ["moving-impact", "Obrimos des impacts suspendus", "dexterity", "athletics", "Lire la trajectoire d’un objet accéléré", "Comprendre comment un choc a changé le cours d’un événement.", ["kinetic", "prime-ward"]],
    ["stray-current", "Obrimos des courants parasites", "intelligence", "science", "Trouver l’élément perturbé dans un réseau actif", "Interrompre une panne qui se propage à des lieux sensibles.", ["electrical", "kinetic"]],
    ["supernal-residue", "Obrimos des résidus supernels", "wits", "occult", "Reconnaître une présence magique dans un lieu calme", "Découvrir quelle pratique a laissé une trace persistante.", ["prime-ward", "electrical"]],
    ["dissonant-ward", "Obrimos des protections dissonantes", "resolve", "occult", "Trouver la partie exposée d’une protection magique", "Rendre une enceinte sûre pour ceux qui y retournent.", ["prime-ward", "kinetic"]],
    ["spirit-bargain", "Thyrsus des accords d’Essence", "manipulation", "persuasion", "Trouver l’offrande qu’un esprit peut réellement accepter", "Faire cohabiter un esprit et les habitants d’un lieu.", ["spirit-envoy", "spirit-walk"]],
    ["lost-in-shadow", "Thyrsus des pistes dans l’Ombre", "wits", "survival", "Reconnaître le reflet d’un itinéraire familier", "Ramener un voyageur qui a perdu son point de retour.", ["spirit-walk", "spirit-envoy"]],
    ["unhealed", "Thyrsus des plaies inexpliquées", "intelligence", "medicine", "Repérer ce qui empêche une plaie de se stabiliser", "Rendre un blessé à sa cabale avant que la situation empire.", ["healing", "plague"]],
    ["strange-remission", "Thyrsus des maladies atypiques", "intelligence", "science", "Distinguer une rémission réelle d’une pause temporaire", "Suivre une maladie qui change avec le lieu de ses victimes.", ["plague", "healing"]]
  ],
  demon: [
    ["unclaimed-contract", "Pactes sans réclamant", "manipulation", "persuasion", "Faire reconnaître le titulaire d’un pacte ancien", "Récupérer une dette dont plusieurs Déchus réclament le bénéfice.", ["pact", "interrogate"]],
    ["lost-cover", "Couverture disparue du registre", "wits", "investigation", "Trouver la dernière preuve qu’une identité a existé", "Préserver un allié en ramenant son identité à la surface.", ["cover", "decoy"]],
    ["watcher-address", "Adresse sous écoute", "wits", "computer", "Reconnaître une trace qui ne correspond à aucun visiteur", "Déterminer pourquoi sa Couverture attire l’attention.", ["signals", "cover"]],
    ["false-invitation", "Invitation à un faux rendez-vous", "manipulation", "subterfuge", "Faire jouer le rôle voulu à un rendez-vous de diversion", "Offrir une sortie sûre à un allié dont la Couverture s’effondre.", ["decoy", "signals"]],
    ["god-machine-part", "Pièce de rechange de la Machine", "intelligence", "crafts", "Déterminer à quelle tâche sert une pièce sans équivalent", "Garder la pièce hors de portée d’un ancien maître.", ["machine", "infrastructure"]],
    ["broken-relay", "Relais en fin de cycle", "intelligence", "science", "Identifier la panne qui n’arrête qu’un seul segment", "Modifier le destin d’une Infrastructure avant son redémarrage.", ["infrastructure", "machine"]],
    ["compromised-haven", "Asile après compromission", "composure", "empathy", "Trouver ce qui rassure un Déchu sans lui faire révéler son nom", "Mettre à l’abri un rescapé sans attirer ses poursuivants.", ["repair", "cover"]],
    ["borrowed-biography", "Biographie en prêt", "intelligence", "academics", "Repérer les trous dans une suite de documents cohérents", "Faire tenir une Couverture qui appartient à quelqu’un d’autre.", ["cover", "pact"]],
    ["one-message", "Message à usage unique", "presence", "expression", "Insérer une information dans une conversation anodine", "Remettre une consigne avant que le canal devienne dangereux.", ["signals", "decoy"]],
    ["trail-of-agendas", "Trace d’Agendas croisés", "manipulation", "politics", "Déterminer quel Agenda profite du silence de deux réseaux", "Empêcher qu’un troisième camp profite d’un malentendu.", ["interrogate", "pact"]],
    ["false-angel", "Émissaire à mission empruntée", "composure", "subterfuge", "Réciter un ordre que le destinataire croit officiel", "Comprendre quelle mission a été détournée.", ["decoy", "interrogate"]],
    ["wake-up-case", "Dossier d’une Chute imminente", "wits", "empathy", "Déceler l’hésitation qui précède un refus d’obéir", "Préparer un refuge pour l’ange qui pourrait devenir Déchu.", ["repair", "interrogate"]],
    ["emergency-exit", "Sortie préparée avant l’alerte", "dexterity", "drive", "Rejoindre une issue quand le point de rendez-vous tombe", "Mettre son réseau à l’abri d’une fermeture soudaine.", ["ambush", "decoy"]],
    ["blackout-zone", "Périmètre hors tension", "intelligence", "crafts", "Reconnaître un dispositif encore actif pendant une coupure", "Découvrir ce que la Machine protège pendant l’arrêt.", ["machine", "signals"]],
    ["borrowed-favor", "Faveur d’un mortel oublié", "presence", "persuasion", "Faire réapparaître un témoin sans menacer sa vie ordinaire", "Rendre la part due à quelqu’un qu’un pacte a lésé.", ["pact", "repair"]],
    ["angel-arrival", "Interception à la descente d’un ange", "wits", "survival", "Trouver une voie autour d’un point d’arrivée prévisible", "Donner à la cellule le temps de quitter le terrain.", ["ambush", "infrastructure"]],
    ["discarded-identity", "Identité destinée au rebut", "manipulation", "streetwise", "Retrouver la personne qui peut attester une ancienne habitude", "Sauver une Couverture avec laquelle quelqu’un mène encore une vie.", ["cover", "repair"]],
    ["ledger-exchange", "Registre d’échanges secrets", "intelligence", "investigation", "Lire les dettes qui se cachent derrière des noms différents", "Comprendre qui a couvert la disparition d’un intermédiaire.", ["interrogate", "signals"]],
    ["jammed-mechanism", "Protocole matériel en défaut", "dexterity", "crafts", "Reconstituer l’ordre normal d’un mécanisme qui se bloque", "Choisir quelle erreur laisser subsister dans l’Infrastructure.", ["machine", "repair"]],
    ["countermeasure", "Contre-mesure de la Chute", "resolve", "intimidation", "Faire hésiter un agent avant le premier mouvement", "Retarder assez une intervention pour sauver un proche.", ["ambush", "machine"]]
  ],
  ghost: [
    ["ferry", "Défunt du dernier ferry", "wits", "survival", "Montrer le chemin du dernier embarquement", "Faire retrouver ce qui est tombé juste avant le départ.", ["apparition", "memory"], "Un billet de traversée mouillé"],
    ["unopened-door", "Défunt coincé derrière une porte", "strength", "crafts", "Faire vibrer la poignée qu’il n’a pas pu ouvrir", "Faire retrouver la personne qui gardait la clé.", ["poltergeist", "guardian"], "La poignée d’une porte condamnée"],
    ["broken-letter", "Défunt d’une correspondance rompue", "presence", "expression", "Faire reconnaître les mots qu’il n’a jamais pu livrer", "Remettre un dernier message à son destinataire.", ["apparition", "memory"], "Une enveloppe jamais ouverte"],
    ["racing-crash", "Défunt d’un ancien circuit", "dexterity", "drive", "Refaire un virage en évitant la trace du choc", "Montrer où quelqu’un a modifié la piste.", ["memory", "poltergeist"], "Un casque rayé pour le dernier tour"],
    ["inheritance", "Défunt écarté de sa succession", "manipulation", "persuasion", "Faire prononcer le nom absent d’un testament", "Faire reconnaître une volonté qu’on lui attribue à tort.", ["possession", "memory"], "Une copie annotée du testament"],
    ["companion", "Défunt qui veille sur un animal", "composure", "animalKen", "Faire reconnaître un bruit qui rassurait l’animal", "S’assurer que son dernier compagnon ne reste pas seul.", ["guardian", "apparition"], "Le collier de son animal"],
    ["closed-stage", "Défunt du rideau baissé", "presence", "expression", "Rejouer les premières répliques d’une représentation", "Faire entendre une dernière réplique au bon public.", ["apparition", "poltergeist"], "Un accessoire de scène mis de côté"],
    ["burned-home", "Défunt d’un foyer détruit", "resolve", "survival", "Tenir près d’un repère que l’incendie a effacé", "Faire reconnaître l’endroit où sa famille se retrouvait.", ["guardian", "memory"], "Une tuile noircie du toit"],
    ["silent-childhood", "Défunt qui rejoue une enfance", "wits", "empathy", "Reconnaître une comptine dans ce que disent les vivants", "Retrouver quelqu’un qui se souvient du jeu.", ["memory", "apparition"], "Une boîte à musique arrêtée"],
    ["late-call", "Défunt de l’appel jamais rendu", "wits", "computer", "Faire apparaître un numéro manquant dans un historique", "Savoir pourquoi son dernier appel est resté sans réponse.", ["poltergeist", "memory"], "Le téléphone à l’écran fêlé"],
    ["snow-trace", "Défunt d’une trace dans la neige", "wits", "survival", "Refaire un passage qui s’efface derrière lui", "Conduire quelqu’un à l’abri qu’il cherchait.", ["apparition", "memory"], "Un gant retrouvé près de l’abri"],
    ["never-off-duty", "Défunt resté de permanence", "resolve", "medicine", "Rejouer une veille auprès d’un blessé", "Faire relever la dernière personne de son service.", ["guardian", "apparition"], "Un badge jamais rendu"],
    ["stolen-craft", "Défunt de l’œuvre volée", "dexterity", "crafts", "Désigner une pièce qu’un autre revendique", "Faire attribuer son œuvre à la bonne personne.", ["poltergeist", "possession"], "L’outil qui porte sa signature"],
    ["dam-watch", "Défunt du barrage de garde", "wits", "science", "Attirer l’attention sur une variation du niveau", "Éviter que quelqu’un répète son dernier accident.", ["guardian", "poltergeist"], "Une graduation arrachée au barrage"],
    ["unfinished-dance", "Défunt de la danse interrompue", "dexterity", "expression", "Refaire le pas où la musique s’est tue", "Achever la danse avec quelqu’un qui connaît le mouvement.", ["apparition", "possession"], "Un disque fendu au dernier refrain"],
    ["trial-clerk", "Défunt d’un procès sans issue", "intelligence", "academics", "Montrer l’ordre dans lequel des pièces ont disparu", "Faire entendre un témoignage qu’on a retiré du dossier.", ["memory", "possession"], "Un feuillet omis du procès-verbal"],
    ["ruined-garden", "Défunt du jardin enseveli", "intelligence", "survival", "Désigner les limites d’une ancienne parcelle", "Préserver la plante qui rappelle son foyer.", ["guardian", "apparition"], "Un pot ébréché couvert de terre"],
    ["clockwork-keeper", "Défunt de l’horloge publique", "dexterity", "crafts", "Bloquer l’aiguille à l’instant où tout a changé", "Faire reconnaître l’heure vraie d’un événement.", ["poltergeist", "memory"], "Un ressort de l’horloge démontée"],
    ["overheard-confession", "Défunt d’une confession entendue", "wits", "empathy", "Reconnaître la voix de la personne qui connaît son secret", "Empêcher qu’un innocent porte une faute à sa place.", ["possession", "apparition"], "Un trousseau déposé pendant la confession"],
    ["night-school", "Défunt du cours du soir", "presence", "expression", "Faire revenir une phrase écrite sur un tableau effacé", "Transmettre la dernière chose qu’il voulait enseigner.", ["apparition", "guardian"], "Un cahier resté ouvert sur une table"]
  ],
  angel: [
    ["lost-carrier", "Ange du signal introuvable", "intelligence", "science", "Reconnaître la signature d’un signal devenu muet", "Ramener un message dans la chaîne sans avertir son destinataire.", ["seek", "guide"], "Repérage de signaux"],
    ["quiet-messenger", "Ange de la parole retenue", "presence", "expression", "Repérer le seul témoin auquel livrer la consigne", "Transmettre un ordre qui doit passer pour une coïncidence.", ["omen", "visions"], "Transmission indirecte"],
    ["relay-host", "Ange des présences de remplacement", "manipulation", "subterfuge", "Prendre le rôle d’un intermédiaire qui ne répond plus", "Assurer la continuité d’une chaîne de transmission rompue.", ["visions", "seek"], "Remplacement d’intermédiaires"],
    ["excused-failure", "Ange des anomalies tolérées", "intelligence", "politics", "Classer une déviation qui doit rester sans suite", "Protéger l’écart qu’une procédure plus longue exige.", ["omen", "ward"], "Dérogations"],
    ["service-shift", "Ange de la relève", "composure", "socialize", "Coordonner le moment où deux équipes se croisent", "Garder une mission entière malgré le retrait d’un agent.", ["care", "guide"], "Relève des équipes"],
    ["stalled-door", "Ange des portes qui refusent", "strength", "athletics", "Maintenir une issue en position malgré son mécanisme", "Bloquer l’accès avant que le protocole soit prêt.", ["ward", "machine"], "Verrouillage des issues"],
    ["emergency-reserve", "Ange des réserves de secours", "resolve", "crafts", "Protéger une réserve destinée à la dernière étape", "Empêcher une utilisation prématurée du stock.", ["ward", "care"], "Réserves d’urgence"],
    ["schedule-correction", "Ange de l’horaire corrigé", "intelligence", "investigation", "Repérer l’événement qui fausse une séquence", "Amener une cible au rendez-vous prévu malgré un retard.", ["guide", "omen"], "Correction des horaires"],
    ["stair-observer", "Ange du comptage des passages", "wits", "investigation", "Distinguer un aller-retour d’une suite de passages uniques", "Retrouver la personne absente du relevé.", ["seek", "visions"], "Comptage des passages"],
    ["clean-room", "Ange de la salle stérile", "intelligence", "medicine", "Repérer la contamination qui menace une opération", "Maintenir en état une salle dont le protocole dépend.", ["care", "ward"], "Conservation stérile"],
    ["spare-component", "Ange des composants en sommeil", "intelligence", "crafts", "Identifier une pièce qui attend son jour de fonctionnement", "Attendre que la pièce reçoive le bon ordre.", ["machine", "seek"], "Composants de réserve"],
    ["heat-load", "Ange du seuil de chaleur", "intelligence", "science", "Déterminer quel circuit atteint le premier son seuil", "Réorienter un dispositif sans laisser la surchauffe l’arrêter.", ["fire", "machine"], "Régulation thermique"],
    ["assigned-name", "Ange des noms attribués", "manipulation", "persuasion", "Rétablir le lien entre un identifiant et sa cible", "Faire suivre une instruction à la personne prévue.", ["visions", "seek"], "Adressage des cibles"],
    ["failed-cleanup", "Ange du retrait des vestiges", "dexterity", "stealth", "Repérer l’objet resté hors du circuit d’enlèvement", "Empêcher qu’un vestige d’Infrastructure livre sa fonction.", ["visions", "machine"], "Effacement de vestiges"],
    ["witness-health", "Ange du maintien des témoins", "wits", "medicine", "Reconnaître un témoin trop affaibli pour remplir sa fonction", "Maintenir un témoin disponible jusqu’à la fin du cycle.", ["care", "ward"], "Maintien des témoins"],
    ["shutdown-stage", "Ange de la mise à l’arrêt", "resolve", "intimidation", "Faire reculer les occupants avant le dernier ordre", "Mettre hors service ce qui doit disparaître à la fin de la mission.", ["force", "machine"], "Fermeture de sites"],
    ["false-alarm", "Ange des alertes qui se ressemblent", "wits", "empathy", "Reconnaître la réaction que le protocole voulait obtenir", "Faire ignorer une alerte destinée à couvrir une autre opération.", ["visions", "omen"], "Tri des alertes"],
    ["conveyor-route", "Ange des flux matériels", "strength", "crafts", "Rendre sa trajectoire à une charge déviée", "Envoyer une pièce irremplaçable jusqu’au prochain relais.", ["guide", "machine"], "Acheminement de matériaux"],
    ["ritual-tolerance", "Ange des conditions auxiliaires", "intelligence", "occult", "Repérer la seule condition qui empêche un protocole de démarrer", "Maintenir les autres paramètres malgré une interférence.", ["ward", "omen"], "Conformité d’un protocole"],
    ["remote-witness", "Ange du témoin à distance", "presence", "persuasion", "Amener un témoin à rester à l’endroit prévu", "Obtenir une présence suffisante sans livrer la finalité du dispositif.", ["guide", "care"], "Positionnement de témoins"]
  ],
  nightmare: [
    ["empty-station", "Dernier wagon vide", "wits", "survival", "Répéter le même quai après chaque sortie", "Maintenir une victime dans un trajet où personne ne vient.", ["house", "mist"]],
    ["mirror-house", "Galerie des visages familiers", "manipulation", "subterfuge", "Prendre l’apparence que la victime espère revoir", "Obtenir qu’elle laisse entrer un visage emprunté.", ["mimic", "hypnotist"]],
    ["voices-under-floor", "Voix sous le plancher", "presence", "expression", "Appeler depuis la pièce que la victime vient de quitter", "Éloigner une victime des personnes qui peuvent lui répondre.", ["stalker", "surprise"]],
    ["window-smoke", "Fenêtre derrière la fumée", "dexterity", "stealth", "Se cacher à la limite où la visibilité cède", "Épuiser quelqu’un qui cherche une ouverture impossible.", ["mist", "flame"]],
    ["gnawing-stairs", "Marches qui mordent", "strength", "brawl", "Immobiliser un imprudent à la première marche", "Ramener des visiteurs vers le lieu qu’ils voulaient fuir.", ["crawler", "house"]],
    ["dark-lake", "Chose qui remonte du lac", "wits", "survival", "Localiser les remous d’une personne qui cherche la rive", "Empêcher la dernière lumière de guider la sortie.", ["beast", "mist"]],
    ["hushed-door", "Porte qui interdit de parler", "resolve", "occult", "Maintenir l’absence de sons au moment de tirer la poignée", "Faire revenir un visiteur qui a gardé le silence trop longtemps.", ["house", "stalker"]],
    ["night-market", "Marché des souhaits perdus", "manipulation", "persuasion", "Proposer un échange que la victime regrettera après la vente", "Obtenir un souvenir en paiement d’un soulagement.", ["miracle", "hypnotist"]],
    ["false-medicine", "Remède au goût impossible", "intelligence", "medicine", "Prétendre reconnaître un symptôme qui n’existait pas", "Amener une victime à dépendre de ce qui l’effraie.", ["toxic", "miracle"]],
    ["footsteps-roof", "Pas au-dessus du plafond", "dexterity", "athletics", "Se déplacer hors de portée des regards levés", "Maintenir une proie sous un chemin qu’elle ne peut voir.", ["crawler", "stalker"]],
    ["stairs-eyes", "Visages dans une cage d’escalier", "wits", "empathy", "Reconnaître quel visage fait changer une victime de direction", "La ramener vers un proche qui n’est plus lui-même.", ["mimic", "house"]],
    ["broken-doorbell", "Sonnette au milieu de la nuit", "presence", "intimidation", "Surgir avant que la personne n’ouvre la porte", "Obtenir le réflexe d’ouvrir malgré la peur.", ["surprise", "immortal"]],
    ["cinder-child", "Enfant des cendres", "presence", "expression", "Attirer un adulte par un appel à travers une fumée épaisse", "Faire revenir quelqu’un sur une scène qu’il n’a jamais quittée.", ["flame", "surprise"]],
    ["gnats", "Nuée qui remplit les pièces", "stamina", "athletics", "Refermer les passages qu’un groupe ouvre en se dispersant", "Empêcher l’isolement d’une victime de se terminer.", ["swarm", "toxic"]],
    ["borrowed-parent", "Parent qui ne se souvient de rien", "wits", "empathy", "Reconnaître la question qui trahira un faux proche", "Devenir la seule personne à laquelle une victime fait confiance.", ["mimic", "hypnotist"]],
    ["street-dog-master", "Rassemblement des chiens sans maître", "manipulation", "animalKen", "Rallier les bêtes à une piste qui s’interrompt souvent", "Prendre à une proie les voies où elle se croyait à l’abri.", ["beast", "swarm"]],
    ["nameless-call", "Appel par un nom oublié", "manipulation", "expression", "Prononcer un détail que la victime n’a partagé avec personne", "Faire répondre une personne à une voix qu’elle craint.", ["hypnotist", "stalker"]],
    ["same-fight", "Adversaire du combat répété", "stamina", "athletics", "Se relever à l’endroit où la victime croyait l’avoir arrêté", "Épuiser une proie qui répète toujours la même riposte.", ["immortal", "beast"]],
    ["sealed-parking", "Parking qui avale les phares", "wits", "investigation", "Repérer la dernière source de lumière avant la sortie", "Réduire le monde de la proie à quelques bandes de lumière.", ["house", "stalker"]],
    ["borrowed-will", "Idole qui offre une autre vie", "manipulation", "persuasion", "Proposer un avenir dont la victime oublie le prix", "Faire répéter un choix jusqu’à ce qu’elle pense l’avoir inventé.", ["miracle", "mimic"]]
  ]
};

const disciplinePreferences = {
  observe: ["mekhet-eye"],
  negotiate: ["ventrue-rule", "daeva-court"],
  defend: ["ventrue-hold", "daeva-duel", "gangrel-body", "nosferatu-terror"],
  infiltrate: ["mekhet-veil", "nosferatu-veil", "gangrel-beast"]
};

function profileTitle(nature, id, context, role, index) {
  const signature = SIGNATURE_TITLES[id]?.split("|")[index];
  if (signature) return signature;
  if (nature === "mage") return `${role} ${context.replace(/^\S+ /u, "")}`;
  if (nature === "ghost") return `${role} ${context.replace(/^Défunt /u, "")}`;
  if (nature === "angel") return `${role} ${context.replace(/^Ange /u, "")}`;
  const topic = { mortal: "au poste", hunter: "sur l’affaire", wolfblooded: "auprès du foyer", ghoul: "au service", demon: "sur l’opération", nightmare: "du cauchemar" }[nature];
  return `${role} ${topic} « ${context} »`;
}

export function expandedArchetypesFor(nature) {
  return backgrounds[nature].flatMap(([id, title, attribute, skill, action, motive, kits, theme]) =>
    Object.keys(PROFILE_GROUPS).map((group, index) => {
      const [role, base, firstAttribute, firstSkill, firstAction] = roles[nature][index];
      const preferred = nature === "vampire" && Array.isArray(kits)
        ? disciplinePreferences[group]?.find(kit => kits.includes(kit)) : undefined;
      const useAlternative = group === "defend" || group === "infiltrate";
      const variant = Array.isArray(kits) ? preferred ?? kits[Number(useAlternative)] : kits;
      return {
        group, motive, background: id,
        row: [`${nature}-${id}-${group}`, profileTitle(nature, id, title, role, index), base,
          [firstAttribute, firstSkill, firstAction], [attribute, skill, action], variant, theme]
      };
    }));
}

export const EXPANDED_NATURES = Object.keys(backgrounds);
import { SIGNATURE_TITLES } from "./archetype-titles.mjs";

