import { ADDITIONAL_GIVEN_NAMES } from "./given-names.mjs";

const banks = {
  fr: {
    label: "Française",
    given: ["Camille", "Sacha", "Noa", "Morgan", "Lou", "Alex", "Charlie", "Mika", "Louise", "Hugo", "Alma", "Nils",
      "Adèle", "Yasmine", "Élise", "Manon", "Inès", "Anaïs", "Bastien", "Mathis", "Jules", "Émile", "Rémi", "Gabriel"],
    family: ["Rivet", "Marceau", "Vidal", "Delaunay", "Roussel", "Guérin", "Faure", "Solal", "Vasseur", "Dumas",
      "Caron", "Garnier", "Bernard", "Lefèvre", "Moreau", "Perrin", "Marchand", "Arnaud", "Renault", "Le Goff"]
  },
  en: {
    label: "Anglaise",
    given: ["Alice", "Florence", "Eleanor", "Matilda", "Beatrice", "Amelia", "Harriet", "Lucy", "Bethany", "Poppy", "Rosie", "Phoebe",
      "Oliver", "Arthur", "Harry", "George", "Edward", "Freddie", "Alfie", "Thomas", "Henry", "Toby", "Hugo", "Alastair"],
    family: ["Bennett", "Clarke", "Fletcher", "Brooks", "Green", "Hughes", "Wright", "Ashford", "Atkinson", "Barker",
      "Chapman", "Dawson", "Foster", "Harrison", "Hawkins", "Holt", "Parker", "Reed", "Sutton", "Webb"]
  },
  es: {
    label: "Espagnole",
    given: ["Lucía", "Carmen", "Marina", "Inés", "Alba", "Clara", "Marta", "Elena", "Rocío", "Aitana", "Nuria", "Isabel",
      "Hugo", "Javier", "Diego", "Pablo", "Alejandro", "Álvaro", "Iván", "Sergio", "Marcos", "Mateo", "Iker", "Adrián"],
    family: ["García", "López", "Ruiz", "Navarro", "Romero", "Ortega", "Serrano", "Molina", "Vega", "Ramos",
      "Iglesias", "Marín", "Cortés", "Reyes", "León", "Varela", "Pascual", "Calvo", "Del Río", "Castillo"]
  },
  de: {
    label: "Allemande",
    given: ["Anna", "Emilia", "Lena", "Clara", "Greta", "Ida", "Marlene", "Luisa", "Hannah", "Frieda", "Klara", "Theresa",
      "Felix", "Leon", "Johann", "Jonas", "Anton", "Paul", "Emil", "Oskar", "Lukas", "Benedikt", "Matthias", "Niklas"],
    family: ["Müller", "Schmidt", "Schneider", "Weber", "Meyer", "Wagner", "Fischer", "Becker", "Hoffmann", "Klein",
      "Schulz", "Krüger", "Vogel", "Krause", "Richter", "Wolf", "Schwarz", "Bauer", "König", "Winter"]
  },
  it: {
    label: "Italienne",
    given: ["Giulia", "Sofia", "Francesca", "Chiara", "Elisa", "Bianca", "Alessia", "Ginevra", "Valentina", "Irene", "Lucia", "Vittoria",
      "Luca", "Marco", "Matteo", "Lorenzo", "Leonardo", "Enzo", "Gabriele", "Paolo", "Dario", "Andrea", "Pietro", "Nicolò"],
    family: ["Rossi", "Ferrari", "Russo", "Moretti", "Ricci", "Marino", "Greco", "Costa", "Lombardi", "Romano",
      "De Luca", "Bianchi", "Gallo", "Fontana", "Rinaldi", "Ferraro", "Sanna", "Caruso", "Giordano", "Vitale"]
  },
  pl: {
    label: "Polonaise",
    given: ["Zofia", "Alicja", "Katarzyna", "Ewa", "Maja", "Hanna", "Magdalena", "Łucja", "Agnieszka", "Iga", "Natalia", "Jagoda",
      "Jan", "Michał", "Wojciech", "Tomasz", "Piotr", "Jakub", "Marcin", "Szymon", "Łukasz", "Adam", "Kacper", "Paweł"],
    family: ["Nowak", "Mazur", "Wójcik", "Krawczyk", "Król", "Kaczmarek", "Zając", "Wieczorek", "Pawlak", "Michalak",
      "Dudek", "Lis", "Maj", "Wróbel", "Bąk", "Kubiak", "Orzeł", "Sikora", "Urban", "Sowa"]
  },
  sl: {
    label: "Slave",
    given: ["Mila", "Nadia", "Vera", "Irina", "Milena", "Lada", "Oksana", "Sofiya", "Zora", "Olga", "Marina", "Anastasia",
      "Milan", "Viktor", "Andrei", "Pavel", "Boris", "Ivan", "Nikolai", "Bogdan", "Maksim", "Dmitri", "Roman", "Vladimir"],
    family: ["Shevchenko", "Kovalenko", "Melnyk", "Petrenko", "Koval", "Marchenko", "Tkachenko", "Moroz", "Kravets", "Klymenko",
      "Kovač", "Novak", "Kovačević", "Jovanović", "Ilić", "Horvat", "Kralj", "Radić", "Pavlović", "Nikolić"]
  },
  nordic: {
    label: "Nordique",
    given: ["Astrid", "Ingrid", "Freja", "Saga", "Signe", "Liv", "Agnes", "Tove", "Siri", "Alva", "Karin", "Maja",
      "Erik", "Oskar", "Viggo", "Nils", "Magnus", "Johan", "Søren", "Anders", "Axel", "Henrik", "Ivar", "Elias"],
    family: ["Lindberg", "Hansen", "Dahl", "Lindström", "Berg", "Lund", "Holm", "Nyström", "Mikkelsen", "Nielsen",
      "Aasen", "Haugen", "Rasmussen", "Ekström", "Blom", "Moen", "Bergström", "Jensen", "Kjær", "Solberg"]
  },
  ar: {
    label: "Arabe",
    given: ["Leïla", "Nour", "Amal", "Yasmine", "Salma", "Rania", "Mariam", "Dalia", "Samira", "Hala", "Amina", "Nawal",
      "Omar", "Youssef", "Karim", "Sami", "Nabil", "Amine", "Tarek", "Khaled", "Malik", "Adel", "Ziad", "Ilyas"],
    family: ["Haddad", "Mansour", "Saïd", "Kader", "Nasser", "Saleh", "Amari", "Diab", "Habib", "Khalil",
      "Alami", "Zahra", "Abboud", "Khoury", "Azzam", "Awad", "Nasri", "Badr", "Salem", "Najjar"]
  },
  zh: {
    label: "Chinoise",
    familyFirst: true,
    given: ["Mei", "Liang", "Yue", "Jing", "Lan", "Zihan", "Xinyi", "Yating", "Jiayi", "Lihua", "Xiaoyu", "Xiaomei",
      "Wei", "Jun", "Ming", "Hao", "Jian", "Lei", "Peng", "Zhihao", "Haoran", "Zhenyu", "Wenhao", "Yuchen"],
    family: ["Li", "Wang", "Zhang", "Chen", "Liu", "Yang", "Huang", "Zhao", "Wu", "Zhou",
      "Xu", "Sun", "Ma", "Hu", "Guo", "Lin", "He", "Gao", "Luo", "Zheng"]
  },
  ja: {
    label: "Japonaise",
    familyFirst: true,
    given: ["Aiko", "Aya", "Hina", "Yui", "Sakura", "Mio", "Akari", "Haruka", "Rin", "Natsuki", "Emi", "Riko",
      "Ren", "Haruto", "Yūto", "Sōta", "Kaito", "Daiki", "Takumi", "Hikaru", "Ryō", "Minato", "Shun", "Yamato"],
    family: ["Satō", "Suzuki", "Takahashi", "Tanaka", "Watanabe", "Itō", "Yamamoto", "Nakamura", "Kobayashi", "Katō",
      "Yoshida", "Yamada", "Sasaki", "Yamaguchi", "Matsumoto", "Inoue", "Kimura", "Hayashi", "Shimizu", "Mori"]
  },
  us: {
    label: "Américaine (États-Unis)",
    given: ["Avery", "Jordan", "Taylor", "Riley", "Madison", "Brooklyn", "Harper", "Savannah", "Hailey", "Brianna", "Olivia", "Addison",
      "Carter", "Logan", "Ethan", "Mason", "Wyatt", "Jackson", "Connor", "Declan", "Chase", "Blake", "Parker", "Miles"],
    family: ["Johnson", "Williams", "Brown", "Miller", "Davis", "Wilson", "Anderson", "Thomas", "Taylor", "Moore",
      "Jackson", "White", "Harris", "Clark", "Lewis", "Walker", "Hall", "Allen", "Rivera", "Cooper"]
  }
};

export const NAME_ORIGINS = Object.freeze({
  auto: "Par défaut",
  ...Object.fromEntries(Object.entries(banks).map(([id, bank]) => [id, bank.label]))
});

const givenNames = Object.fromEntries(Object.entries(banks).map(([id, { given }]) =>
  [id, given.concat(ADDITIONAL_GIVEN_NAMES[id].trim().split(/\s+/u))]));

export function personName(origin, random) {
  const id = origin === "auto" ? "fr" : origin;
  const { family, familyFirst } = banks[id];
  const given = givenNames[id];
  const first = given[Math.floor(random() * given.length)];
  const last = family[Math.floor(random() * family.length)];
  return familyFirst ? `${last} ${first}` : `${first} ${last}`;
}
