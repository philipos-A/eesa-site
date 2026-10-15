// Ethiopian (Ge'ez) calendar conversion through Julian Day Numbers.
// 12 months of 30 days plus Pagume (5 days, 6 in a leap year). Year one = 8 CE (Amete Mihret epoch).

const EPOCH = 1724221;

export const months = [
  { am: "መስከረም", en: "Meskerem" },
  { am: "ጥቅምት", en: "Tikimt" },
  { am: "ኅዳር", en: "Hidar" },
  { am: "ታኅሣሥ", en: "Tahsas" },
  { am: "ጥር", en: "Tir" },
  { am: "የካቲት", en: "Yekatit" },
  { am: "መጋቢት", en: "Megabit" },
  { am: "ሚያዝያ", en: "Miyazya" },
  { am: "ግንቦት", en: "Ginbot" },
  { am: "ሰኔ", en: "Sene" },
  { am: "ሐምሌ", en: "Hamle" },
  { am: "ነሐሴ", en: "Nehase" },
  { am: "ጳጉሜ", en: "Pagume" },
];

export type EthDate = { year: number; month: number; day: number };

const jdnFromGregorian = (date: Date) => {
  const a = Math.floor((14 - (date.getMonth() + 1)) / 12);
  const y = date.getFullYear() + 4800 - a;
  const m = date.getMonth() + 1 + 12 * a - 3;

  return date.getDate() + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
};

const jdnFromEthiopian = (e: EthDate) => EPOCH + 365 * (e.year - 1) + Math.floor(e.year / 4) + 30 * (e.month - 1) + e.day - 1;

const gregorianFromJdn = (jdn: number) => {
  const a = jdn + 32044;
  const b = Math.floor((4 * a + 3) / 146097);
  const c = a - Math.floor((146097 * b) / 4);
  const d = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor((1461 * d) / 4);
  const m = Math.floor((5 * e + 2) / 153);

  return new Date(100 * b + d - 4800 + Math.floor(m / 10), m + 3 - 12 * Math.floor(m / 10) - 1, e - Math.floor((153 * m + 2) / 5) + 1);
};

export function toEthiopian(date: Date): EthDate {
  const jdn = jdnFromGregorian(date);
  const year = Math.floor((4 * (jdn - EPOCH) + 1463) / 1461);
  const n = jdn - jdnFromEthiopian({ year, month: 1, day: 1 });

  return { year, month: Math.floor(n / 30) + 1, day: (n % 30) + 1 };
}

export const toGregorian = (e: EthDate) => gregorianFromJdn(jdnFromEthiopian(e));

const ones = ["", "፩", "፪", "፫", "፬", "፭", "፮", "፯", "፰", "፱"];
const tens = ["", "፲", "፳", "፴", "፵", "፶", "፷", "፸", "፹", "፺"];

const below100 = (n: number) => tens[Math.floor(n / 10)] + ones[n % 10];

// Ge'ez numerals for 1-9999, e.g. 2019 -> ፳፻፲፱.
export function geezNumeral(n: number) {
  if (n < 100) return below100(n);
  const hundreds = Math.floor(n / 100);

  return (hundreds === 1 ? "" : below100(hundreds)) + "፻" + below100(n % 100);
}

type Holiday = {
  name: string;
  local: string;
  about: string;
  image: string;
  // Either a fixed Ethiopian date or a fixed Gregorian month/day.
  eth?: { month: number; day: number };
  greg?: { month: number; day: number };
};

export const holidays: Holiday[] = [
  { name: "Enkutatash", image: "/img/buna.jpg", local: "እንቁጣጣሽ", about: "Ethiopian New Year, as the rains end and yellow meskel daisies bloom.", eth: { month: 1, day: 1 } },
  { name: "Meskel", image: "/img/meskel.jpg", local: "መስቀል", about: "Finding of the True Cross, celebrated around the demera bonfire.", eth: { month: 1, day: 17 } },
  { name: "Genna", image: "/img/lalibela.jpg", local: "ገና", about: "Orthodox Christmas, after a 43-day fast.", eth: { month: 4, day: 29 } },
  { name: "Timket", image: "/img/lalibela.jpg", local: "ጥምቀት", about: "Epiphany, with processions carrying the tabots to water.", eth: { month: 5, day: 11 } },
  { name: "Adwa Victory Day", image: "/img/lalibela.jpg", local: "የዓድዋ ድል", about: "Commemorates the 1896 victory at Adwa.", greg: { month: 3, day: 2 } },
  { name: "Eritrean Independence Day", image: "/img/asmara.jpg", local: "መዓልቲ ናጽነት", about: "Marks the liberation of Asmara on May 24, 1991.", greg: { month: 5, day: 24 } },
];

// The next date each holiday falls on, from `from` onward, soonest first.
export function upcoming(from: Date) {
  const today = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const eth = toEthiopian(today);

  return holidays
    .map((h) => {
      let next: Date;

      if (h.eth) {
        next = toGregorian({ year: eth.year, ...h.eth });

        if (next < today) next = toGregorian({ year: eth.year + 1, ...h.eth });
      } else {
        const g = h.greg ?? { month: 1, day: 1 };
        next = new Date(today.getFullYear(), g.month - 1, g.day);

        if (next < today) next = new Date(today.getFullYear() + 1, g.month - 1, g.day);
      }

      return { ...h, next, days: Math.round((next.getTime() - today.getTime()) / 86400000) };
    })
    .sort((a, b) => a.days - b.days);
}
