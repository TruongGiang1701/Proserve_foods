export type FormulationItem = {
  id: string;
  trackId: (typeof formulationTracks)[number]["id"];
  title: string;
  summary: string;
  applications: string[];
  specs: {
    format: string;
    storage: string;
    leadTime: string;
    moq: string;
  };
  imageHint: string;
};

export const formulationsHeading = {
  title: "Formulations",
  subtitle:
    "Pre-developed and custom formulation support for consistent quality, cost control, and scale.",
};

export const formulationTracks = [
  { id: "ready-to-use", label: "Ready-to-use Bases" },
  { id: "custom", label: "Custom Development" },
  { id: "clean-label", label: "Clean-label" },
  { id: "cost-optimized", label: "Cost Optimized" },
] as const;

export const formulations: FormulationItem[] = [
  {
    id: "soups-sauces-base",
    trackId: "ready-to-use",
    title: "Soups & Sauces Base",
    summary:
      "A stable base designed for fast kitchen execution and consistent taste across batches.",
    applications: ["Hotpot", "Ramen", "Ready-meal", "QSR"],
    specs: {
      format: "Concentrate / Paste",
      storage: "Ambient or chilled (project dependent)",
      leadTime: "10–14 days",
      moq: "Trial: 50 kg",
    },
    imageHint: "Add image: sauce base / chef prep (landscape 1200x800).",
  },
  {
    id: "bakery-improver",
    trackId: "cost-optimized",
    title: "Bakery Improver Blend",
    summary:
      "Improver blend that enhances volume, softness, and shelf-life without changing workflow.",
    applications: ["Bread", "Bun", "Pastry", "Frozen dough"],
    specs: {
      format: "Powder blend",
      storage: "Ambient (dry)",
      leadTime: "7–12 days",
      moq: "Trial: 25 kg",
    },
    imageHint: "Add image: flour + bakery line (landscape 1200x800).",
  },
  {
    id: "beverage-syrup",
    trackId: "custom",
    title: "Beverage Syrup Program",
    summary:
      "Flavor-forward syrup program for cafés and HoReCa with scalable variants and labeling.",
    applications: ["Café", "Milk tea", "Mocktail", "RTD"],
    specs: {
      format: "Syrup / Liquid",
      storage: "Ambient",
      leadTime: "10–16 days",
      moq: "Trial: 100 bottles",
    },
    imageHint: "Add image: beverage syrups lineup (landscape 1200x800).",
  },
  {
    id: "clean-label-seasoning",
    trackId: "clean-label",
    title: "Clean-label Seasoning",
    summary:
      "Clean-label seasoning approach focusing on ingredient transparency and export readiness.",
    applications: ["Meat", "Seafood", "Plant-based", "Snacks"],
    specs: {
      format: "Powder / Granule",
      storage: "Ambient (dry)",
      leadTime: "12–18 days",
      moq: "Trial: 30 kg",
    },
    imageHint: "Add image: spices + packaging (landscape 1200x800).",
  },
  {
    id: "cost-optimized-marinade",
    trackId: "cost-optimized",
    title: "Cost-optimized Marinade",
    summary:
      "Marinade system tuned for yield and taste consistency while keeping ingredient cost stable.",
    applications: ["Poultry", "BBQ", "Ready-cook", "Retail packs"],
    specs: {
      format: "Liquid / Paste",
      storage: "Chilled recommended",
      leadTime: "10–14 days",
      moq: "Trial: 50 kg",
    },
    imageHint: "Add image: marinated poultry / grill (landscape 1200x800).",
  },
  {
    id: "dairy-dessert-mix",
    trackId: "ready-to-use",
    title: "Dairy Dessert Mix",
    summary:
      "Dessert mix engineered for texture stability and repeatable serving experience.",
    applications: ["Gelato", "Pudding", "Yogurt", "Bakery filling"],
    specs: {
      format: "Powder mix",
      storage: "Ambient (dry)",
      leadTime: "7–12 days",
      moq: "Trial: 25 kg",
    },
    imageHint: "Add image: dairy dessert bowl (landscape 1200x800).",
  },
];

