# CofD 2e — PNJ Express

Module pour **Foundry VTT 13 et 14** et **Chronicles of Darkness 2e** (`mta` 0.18.0–0.19.3). **Les Compendiums CofD FR (`cofd-wtf-fr-compendia`) sont nécessaires.** PNJ Express et le Générateur de personnage CofD restent deux modules distincts. Le module Combat est facultatif.

## Installation (Foundry VTT)

Dans Foundry VTT, allez dans **Modules complémentaires → Installer un module**, puis collez cette URL de manifest :

```
https://github.com/SlymZCore/cofd-npc-express/releases/latest/download/module.json
```

## Utilisation

Activez **CofD 2e — PNJ Express** et **CofD / Werewolf / Vampire / Mage / Demon — Compendiums FR**. La synchronisation du compendium au chargement du monde rend ses entrées disponibles à la génération. Si Foundry était déjà lancé pendant la mise à jour des fichiers, redémarrez son serveur.

Dans **Acteurs**, cliquez sur **PNJ Express**, puis choisissez la **Nature**, la **Puissance** et l’**Archétype**, dans cet ordre. La liste des archétypes s’adapte à la nature. L’aperçu affiche les trois actions clés, la réserve d’attaque, la Santé, la Volonté, la réserve surnaturelle et les objets prévus. **Autre variante** relance le nom automatique, la répartition des points secondaires et la sélection d’Atouts et de pouvoirs parmi les choix compatibles. **Créer** ouvre la fiche exacte de l’aperçu.

Les variantes suivent les priorités de l’archétype, son budget de points, ses prérequis et ses pouvoirs imposés. Elles modulent les Attributs et Compétences secondaires et privilégient les Atouts et pouvoirs qui correspondent à ses actions. Pour les Uratha, le tirage concerne les Facettes éligibles de l’Ombre et du Loup. Le Don lunaire dépend toujours de l’auspice et du Renom. Une graine reproduit la même variante dans cette version du générateur.

Les profils Uratha privilégient la **Bagarre** et les armes naturelles de leur forme. **Assaut implacable** fait partie des options pour les profils offensifs dont les traits satisfont déjà les prérequis. Les autres profils peuvent recevoir des Atouts d’équipe, de défense, de lutte ou de métamorphose, selon leur rôle et les traits disponibles. Le générateur retient au plus un style de Bagarre parmi ses options automatiques.

**Origine du nom** donne accès à douze banques de 168 à 252 prénoms et 20 noms de famille chacune. Le choix sert à générer le nom affiché et la Couverture d’un Déchu. Le mode **Par défaut** emploie la banque française pour les personnages et un surnom pour les entités éphémères et les Cauchemars brefs. Les banques chinoise et japonaise placent le nom de famille en premier. Un nom saisi manuellement a la priorité.

Le menu affiche les **archétypes de la nature** puis les **13 archétypes communs**, accessibles à tous. Chaque nature propose **120 archétypes spécialisés**, et les esprits en proposent **164**. Chaque profil porte un intitulé unique. Le filtre suit la nature, par exemple **Clan** pour les vampires, **Auspice** pour les Uratha, **Voie** pour les mages et **Incarnation** pour les Déchus. Ainsi, **Rempart des métairies** se trouve sous **Ventrue**. Les identifiants utilisés dans les macros restent valides.

Les vampires, Uratha, mages et Déchus ont **huit paliers**, avec respectivement une Puissance du sang, un Instinct primal, une Gnose et un Primum de **1, 2, 3, 4, 5, 6, 7 ou 8**. Le menu nomme les paliers selon la nature. Par exemple, les vampires vont du Nouveau-né à l’Ancien millénaire, en passant par les Ancillae. Ces appellations aident à choisir un profil sans fixer l’âge du PNJ.

Les humains sont classés par **Milieu**, les chasseurs par **Dossier de la Veille**, les Sang-de-Loup par **Signe** et les goules par **Service**. Les profils spécialisés de ces quatre natures portent notamment des titres tels que **Projectionniste de dépannage**, **Pisteur des apparitions répétées**, **Confident de la Première Mue** ou **Gardien du sang de réserve**.

Les autres natures utilisent leurs six paliers habituels, avec un palier propre aux esprits de rang 0. Les intitulés humains sont Figurant, Novice, Confirmé, Vétéran, Ancien et Légende. À puissance égale, un nécromancien médium Moros et un exorciste Moros ont des actions, des compétences et des sorts différents.

Les esprits disposent aussi de **Muthra · Rang 0**, une fiche narrative à zéro en Attributs, avec 5 points d’Essence, sans Influence, Numina ni attaque. Elle dispose d’une case de Corpus pour la représenter dans Foundry. Viennent ensuite les Hursih et Hursah (Hursihim), les Ensih et Ensah (Ensihim), puis les Dihir (Dihim). Le tableau des rangs figure dans *Werewolf: The Forsaken* 2e, p. 183. Chaque archétype d’esprit actif possède un Interdit et un Fléau accordés à sa nature ; ils figurent dans l’aperçu, sur la fiche et dans les notes du MJ.

Les figurants humains utilisent les fiches courtes et les objets de réserve de dés de `mta`. Les autres humains, chasseurs, goules, Sang-de-Loup, Uratha, vampires, mages et Déchus reçoivent une fiche de personnage. Le Sang-de-Loup utilise une fiche mortelle avec son Signe. Les fantômes, esprits et anges utilisent une fiche d’entité éphémère. Le Cauchemar bref dispose des profils Séide, Horde et Terreur solitaire.

La fiche stocke un résumé MJ dans ses notes. Les réserves de l’aperçu représentent les valeurs de base. La Défense adverse, les blessures, les spécialités, les circonstances et les pouvoirs activés peuvent changer le jet. Les tokens sont non liés par défaut afin de permettre plusieurs exemplaires d’un même PNJ.

Les Atouts, pouvoirs et équipements existants sont copiés depuis les compendiums du monde par identifiant stable. Leurs descriptions, effets et jets sont conservés avec le lien vers la source. PNJ Express personnalise notamment la valeur des Atouts, les Praxes et les chargeurs. Les réserves nommées, Couvertures et outils dédiés sont créés pour le PNJ. Une entrée manquante interrompt la génération avant la création de la fiche.

## Règles utilisées

- Les cibles de réserves et budgets d’Attributs, Compétences et Atouts sont des **repères maison pour PNJ**. Le module privilégie les actions de l’archétype, puis ses moyens surnaturels et les compétences secondaires de son milieu.
- Sur les fiches complètes, le budget de compétences est entièrement réparti. Environ 55 % des points vont dans la catégorie de la première action signature, avec un arrondi au point qui garde la part entre 50 et 60 %. L’aperçu indique le résultat. Les fiches courtes emploient leurs réserves directes.
- Chez les Uratha, le Renom d’auspice débloque les Facettes lunaires dans l’ordre. Le profil de départ reçoit deux Dons de l’Ombre d’affinité avec une Facette chacun, et soit une Facette de Loup, soit le deuxième niveau du Don lunaire. Le module vérifie le Renom associé à chaque Facette de l’Ombre ou de Loup et ajoute le rite de Chasse sacrée. Les profils expérimentés représentent des acquisitions effectuées avant la scène.
- Les Atouts du compendium sélectionnés automatiquement sont associés aux actions de l’archétype et soumis aux prérequis que la fiche permet de vérifier. Les conditions narratives, les leurs et celles des pouvoirs, restent à appliquer dans la chronique.
- Les Praxes suivent la Gnose et les sorts les Arcanes. Les Déchus possèdent une forme complète et un Encodage favorisé par leur incarnation. Les profils de Cauchemar bref Séide, Horde et Terreur solitaire disposent respectivement de trois, cinq et sept pouvoirs de terreur.
- Les figurants humains ont une Taille de 5 et une Vigueur de 1, ou de 2 pour les archétypes de combat. Cela donne respectivement 6 et 7 cases de Santé sur les nouvelles fiches courtes.
- Les Atouts du catalogue ont des prérequis codés. Le choix du clan, de l’auspice, de la Voie ou de l’incarnation détermine les pouvoirs disponibles. Le module vérifie notamment les niveaux de Discipline, les Arcanes, le Renom lunaire, la présence des Encodages d’appui des Exploits et la capacité de dépense d’Éther.
- Les rangs d’entité vont de 1 à 5 pour les profils actifs. Pour les personnages dont le trait surnaturel va de 1 à 8, les paliers supérieurs augmentent les budgets et les réserves, avec les plafonds de ressources du système `mta`. Les disciplines et les dons de la Lune du catalogue vont jusqu’au cinquième point lorsque la progression du profil le permet.
- Les fiches du compendium contiennent les descriptions complètes. L’encart **Jet, coût et bonus** présente la réserve ou ses conditions. Le propriétaire d’une fiche peut débiter un coût fixe depuis l’objet. Les facteurs de sort et la dépense de Mana restent dans le lanceur natif de `mta`.

Repères : *Chronicles of Darkness*, p. 119–125 et 143–144 ; *Hurt Locker*, p. 29–31 ; *Werewolf: The Forsaken* 2e, p. 93 et 114–121 ; *Vampire : le Requiem* 2e VF, chap. 3 ; *Mage: The Awakening* 2e, chap. 3 et 4 ; *Demon : la Damnation* VF, chap. 2 et 3.

## Macros

```js
const api = game.modules.get("cofd-npc-express").api;
const archetypes = api.archetypesFor("demon");        // Identifiants et profils du menu.
const powers = api.powerOptionsFor("demon");          // Identifiants et intitulés des paliers.
const options = { nature: "demon", tier: "legend", archetype: "pact-broker", nameOrigin: "it", seed: 42 };
const { actor, summary } = api.generateNPC(options); // Aperçu seul.
const document = await api.createNPC(options);        // Création réservée au MJ.
```

Pour les quatre natures à huit paliers, les identifiants dans l’ordre sont `extra`, `novice`, `trained`, `veteran`, `elder`, `master`, `exalted` et `legend`.
