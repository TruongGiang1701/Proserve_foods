export const topBarContent = {
  brandName: "ProServe Foods",
  heroImagePath: "/images/hero/logo.jpg",
  logoAlt: "ProServe Foods logo",
};

//Quốc gia
export type NationRegion = {
  id: string;
  label: string;
  //Hiển thị khi chưa có ảnh
  flagEmoji: string;
  flagSrc?: string;
  fruitNote: string;
};

export const nationRegions: NationRegion[] = [
  {
    id: "us",
    label: "United States",
    flagEmoji: "🇺🇸",
    flagSrc: "/images/Nation/nation_1_v2.jpg",
    fruitNote: "Berries, apples, citrus",
  },
  {
    id: "vn",
    label: "Vietnam",
    flagEmoji: "🇻🇳",
    flagSrc: "/images/Nation/nation_2.jpg",
    fruitNote: "Dragon fruit, mango, durian",
  },
  {
    id: "th",
    label: "Thailand",
    flagEmoji: "🇹🇭",
    flagSrc: "/images/Nation/nation_3.jpg",
    fruitNote: "Durian, mangosteen, coconut",
  },
  {
    id: "cl",
    label: "Chile",
    flagEmoji: "🇨🇱",
    flagSrc: "/images/Nation/nation_4.jpg",
    fruitNote: "Grapes, cherries, blueberries",
  },
  {
    id: "nz",
    label: "New Zealand",
    flagEmoji: "🇳🇿",
    flagSrc: "/images/Nation/nation_5.jpg",
    fruitNote: "Kiwifruit, apples",
  },
  {
    id: "es",
    label: "Spain",
    flagEmoji: "🇪🇸",
    flagSrc: "/images/Nation/nation_6.jpg",
    fruitNote: "Citrus, stone fruit",
  },
];

export const defaultNationId = "us";

export const primaryNavItems = [
  { label: "Products Category", href: "/promotions" },
  { label: "Suppliers", href: "/suppliers" },
  { label: "Formulations", href: "/formulations" },
  { label: "Innovation Centers", href: "#" },
  { label: "Articles", href: "#" },
  { label: "About Us", href: "#" },
  { label: "Contact Us", href: "#" },
];
