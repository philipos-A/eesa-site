// Everything the site says lives here so the board can update it without touching layout code.
// Sources: Harvard SOCO page (soco.college.harvard.edu/257616) and The Harvard Crimson, Nov 18 2025.

export const org = {
  name: "Eritrean and Ethiopian Students Association",
  short: "EESA",
  instagram: "https://www.instagram.com/harvard_eesa/",
  soco: "https://soco.college.harvard.edu/257616/",
  join: "https://soco.college.harvard.edu/257616/club_signup",
  contact: "https://soco.college.harvard.edu/257616/contact-us/",
  mission:
    "We share Eritrean and Ethiopian culture with Harvard and the Boston area, and build a community for Eritrean and Ethiopian students on campus through social, educational, and service events.",
};

export const sections = [
  { id: "about", label: "About" },
  { id: "events", label: "Events" },
  { id: "buna", label: "Culture" },
  { id: "calendar", label: "Calendar" },
  { id: "board", label: "Board" },
];

// Shown on the SOCO page.
export const stats = [
  { value: 76, label: "members" },
  { value: 7, label: "officers" },
  { value: 2, label: "countries, one table" },
];

export const soiree = {
  title: "Ethio-Jazz Soirée",
  source: "https://www.thecrimson.com/article/2025/11/18/ethio-jazz-soiree-2025-feature/",
  scenes: [
    {
      kicker: "Nov 9, 2025 at the Signet Society",
      title: "Our second annual soirée",
      body: "About 200 guests, black tie, and members of the wider Boston community in the room.",
      image: "/img/coffee-beans.jpg",
    },
    {
      kicker: "The music",
      title: "Krar, masinko, and Ethio-jazz",
      body: "Alto saxophone, traditional Eritrean and Ethiopian instruments, and Ethio-jazz on piano.",
      image: "/img/krar.jpg",
    },
    {
      kicker: "The table",
      title: "Injera and tej",
      body: "Eritrean and Ethiopian food, from injera dishes to tej (honey wine), plus alcohol-free drinks.",
      image: "/img/injera.jpg",
    },
  ],
};

// The three rounds of the coffee ceremony, with Amharic and Tigrinya names.
export const rounds = [
  {
    am: "Abol",
    ti: "Awel",
    geez: "አቦል",
    strength: 1,
    body: "Green beans are roasted over coals and the smoke is carried around the room. The first pour from the jebena is the strongest.",
    image: "/img/buna.jpg",
  },
  {
    am: "Tona",
    ti: "Kale'ay",
    geez: "ቶና",
    strength: 0.62,
    body: "Water is added to the same grounds for a second, gentler round. Conversation is the point.",
    image: "/img/jebena.jpg",
  },
  {
    am: "Bereka",
    ti: "Bereka",
    geez: "በረካ",
    strength: 0.34,
    body: "The third cup is the blessing. Staying for it is a sign of respect for your host.",
    image: "/img/coffee-ceremony.jpg",
  },
];

// 2025-26 officers named in The Crimson. Add the rest of the board and photos here.
export const board = [
  { name: "Selam Anwar", year: "'27", role: "President" },
  { name: "Feker A. Chane", year: "'27", role: "Vice President" },
  { name: "Sarah Y. Berhan", year: "'28", role: "Special Events Chair" },
];

export const credits = [
  { file: "coffee-ceremony.jpg, coffee-beans.jpg", by: "ProtoplasmaKid", license: "CC BY-SA 4.0" },
  { file: "buna.jpg", by: "Betselot Yergalem", license: "CC BY-SA 4.0" },
  { file: "jebena.jpg", by: "Miraethiopia", license: "CC BY-SA 4.0" },
  { file: "injera.jpg", by: "Artem.G", license: "CC BY-SA 4.0" },
  { file: "krar.jpg", by: "Emma dusepo", license: "CC0" },
  { file: "lalibela.jpg", by: "Bernard Gagnon", license: "CC BY-SA 3.0" },
  { file: "asmara.jpg", by: "Awet Amine", license: "CC0" },
  { file: "meskel.jpg", by: "Brendan Vaughn", license: "CC BY-SA 3.0" },
];

// The base row of the fidel (the first order of each consonant) and its Unicode block start.
export const fidel = [
  { base: 0x1200, sound: "h" },
  { base: 0x1208, sound: "l" },
  { base: 0x1210, sound: "ḥ" },
  { base: 0x1218, sound: "m" },
  { base: 0x1228, sound: "r" },
  { base: 0x1230, sound: "s" },
  { base: 0x1238, sound: "sh" },
  { base: 0x1240, sound: "q" },
  { base: 0x1260, sound: "b" },
  { base: 0x1270, sound: "t" },
  { base: 0x1278, sound: "ch" },
  { base: 0x1290, sound: "n" },
  { base: 0x1298, sound: "ny" },
  { base: 0x12a0, sound: "ʾ" },
  { base: 0x12a8, sound: "k" },
  { base: 0x12c8, sound: "w" },
  { base: 0x12d8, sound: "z" },
  { base: 0x12e8, sound: "y" },
  { base: 0x12f0, sound: "d" },
  { base: 0x1300, sound: "j" },
  { base: 0x1308, sound: "g" },
  { base: 0x1320, sound: "ṭ" },
  { base: 0x1328, sound: "ch'" },
  { base: 0x1338, sound: "ṣ" },
  { base: 0x1348, sound: "f" },
  { base: 0x1350, sound: "p" },
];

// The seven vowel orders, in transliteration.
export const vowels = ["ä", "u", "i", "a", "e", "ə", "o"];
