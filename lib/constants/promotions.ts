export type PromotionItem = {
  id: string;
  badge: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
};

export const promotionsHeading = {
  title: "Promotions",
  subtitle: "Seasonal deals and bundled offers for B2B buyers.",
};

export const promotionsItems: PromotionItem[] = [
  {
    id: "fresh-produce-spotlight",
    badge: "Limited Time",
    title: "Fresh Produce Spotlight",
    description:
      "Preferential pricing for high-turnover fruits and vegetables in weekly volume orders.",
    imageSrc: "/images/promotions/pro_1.jpg",
    imageAlt: "Fresh produce promotion banner",
    ctaLabel: "Request Deal",
    ctaHref: "#",
  },
  {
    id: "seafood-coldchain-pack",
    badge: "Bundle",
    title: "Seafood Cold-chain Pack",
    description:
      "Bundle offer for frozen seafood lines with stable cold-chain delivery slots.",
    imageSrc: "/images/promotions/pro_2.jpg",
    imageAlt: "Seafood cold-chain promotion banner",
    ctaLabel: "View Bundle",
    ctaHref: "#",
  },
  {
    id: "bakery-kitchen-essentials",
    badge: "Top Pick",
    title: "Bakery Kitchen Essentials",
    description:
      "Consolidated SKUs for bakery and kitchen operations at optimized tier pricing.",
    imageSrc: "/images/promotions/pro_3.jpg",
    imageAlt: "Bakery essentials promotion banner",
    ctaLabel: "Get Quote",
    ctaHref: "#",
  },
  {
    id: "dairy-egg-volume-deal",
    badge: "Volume Deal",
    title: "Dairy & Egg Volume Deal",
    description:
      "Monthly contract support for dairy and egg categories with volume incentives.",
    imageSrc: "/images/promotions/pro_4.jpg",
    imageAlt: "Dairy and egg promotion banner",
    ctaLabel: "Check Pricing",
    ctaHref: "#",
  },
  {
    id: "imported-snacks-combo",
    badge: "New Arrival",
    title: "Imported Snacks Combo",
    description:
      "Promotional combo for retail-ready snack products to improve shelf rotation.",
    imageSrc: "/images/promotions/pro_5.jpg",
    imageAlt: "Imported snacks promotion banner",
    ctaLabel: "See Combo",
    ctaHref: "#",
  },
  {
    id: "beverage-horeca-focus",
    badge: "HoReCa Focus",
    title: "Beverage Program",
    description:
      "Targeted promotion for cafes and restaurants with mix-and-match beverage SKUs.",
    imageSrc: "/images/promotions/pro_6.jpg",
    imageAlt: "Beverage program promotion banner",
    ctaLabel: "Contact Sales",
    ctaHref: "#",
  },
];
