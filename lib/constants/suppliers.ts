export type SupplierItem = {
  id: string;
  name: string;
  country: string;
  categories: string[];
  highlights: string[];
  moq: string;
  leadTime: string;
  imageSrc?: string;
  imageAlt?: string;
  imageHint: string;
};

export const suppliersHeading = {
  title: "Suppliers",
  subtitle:
    "Verified partners across regions — built for stable B2B supply planning.",
};

export const supplierFilters = {
  categories: [
    "Fresh Produce",
    "Meat & Poultry",
    "Seafood",
    "Dairy & Egg",
    "Snacks",
    "Beverages",
  ],
  regions: ["Americas", "Europe", "Asia-Pacific"],
};

export const suppliers: SupplierItem[] = [
  {
    id: "green-valley-farms",
    name: "Green Valley Farms",
    country: "United States",
    categories: ["Fresh Produce"],
    highlights: ["GAP certified", "Weekly harvest windows", "Cold-chain ready"],
    moq: "1 pallet",
    leadTime: "7–10 days",
    imageSrc: "/images/suppliers/Green%20Valley%20Farms.jpg",
    imageAlt: "Green Valley Farms supplier image",
    imageHint: "Add supplier logo/banner (square 512x512 or 800x800).",
  },
  {
    id: "pacific-catch-co",
    name: "Pacific Catch Co.",
    country: "Chile",
    categories: ["Seafood"],
    highlights: ["IQF lines", "Traceability docs", "Stable freezing capacity"],
    moq: "500 kg",
    leadTime: "10–14 days",
    imageSrc: "/images/suppliers/Pacific%20Catch%20Co..jpg",
    imageAlt: "Pacific Catch Co. supplier image",
    imageHint: "Add supplier logo/banner (square 512x512 or 800x800).",
  },
  {
    id: "nordic-dairy-group",
    name: "Nordic Dairy Group",
    country: "New Zealand",
    categories: ["Dairy & Egg"],
    highlights: ["Consistent fat specs", "Batch QC reports", "Retail-ready packs"],
    moq: "1 container",
    leadTime: "14–21 days",
    imageSrc: "/images/suppliers/Nordic%20Dairy%20Group.png",
    imageAlt: "Nordic Dairy Group supplier image",
    imageHint: "Add supplier logo/banner (square 512x512 or 800x800).",
  },
  {
    id: "asia-meat-provisions",
    name: "Asia Meat Provisions",
    country: "Thailand",
    categories: ["Meat & Poultry"],
    highlights: ["Halal options", "Cut-to-spec", "Export documentation support"],
    moq: "1 pallet",
    leadTime: "7–12 days",
    imageSrc: "/images/suppliers/Asia%20Meat%20Provisions.jpg",
    imageAlt: "Asia Meat Provisions supplier image",
    imageHint: "Add supplier logo/banner (square 512x512 or 800x800).",
  },
  {
    id: "iberia-snack-house",
    name: "Iberia Snack House",
    country: "Spain",
    categories: ["Snacks"],
    highlights: ["Private label", "Shelf-ready cases", "Multi-SKU combos"],
    moq: "300 cartons",
    leadTime: "10–16 days",
    imageSrc: "/images/suppliers/Iberia%20Snack%20House.jpg",
    imageAlt: "Iberia Snack House supplier image",
    imageHint: "Add supplier logo/banner (square 512x512 or 800x800).",
  },
  {
    id: "viet-beverage-hub",
    name: "Viet Beverage Hub",
    country: "Vietnam",
    categories: ["Beverages"],
    highlights: ["HoReCa pricing", "Mix & match", "Fast replenishment"],
    moq: "100 cases",
    leadTime: "3–5 days",
    imageSrc: "/images/suppliers/Viet%20Beverage%20Hub.jpg",
    imageAlt: "Viet Beverage Hub supplier image",
    imageHint: "Add supplier logo/banner (square 512x512 or 800x800).",
  },
];

