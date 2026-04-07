export type StatItem = {
  id: string;
  label: string;
  value: string;
  iconClass?: string;
  imageSrc?: string;
  imageAlt?: string;
  detailTitle: string;
  detailBody: string;
  detailBullets: string[];
};

export const statsContent = {
  title: "ProServe Food International",
  subtitle: "The leading food importer and distributor in Vietnam.",
};

export const statsItems: StatItem[] = [
  {
    id: "clients",
    label: "Clients",
    value: "500+",
    imageSrc: "/images/logos/logo_2.jpg",
    imageAlt: "Clients network",
    detailTitle: "Trusted by B2B buyers across Vietnam",
    detailBody:
      "We support procurement teams in retail and hospitality with stable supply, clear documentation, and responsive account management.",
    detailBullets: [
      "Restaurant & HoReCa accounts with recurring orders",
      "Retail-ready SKUs and consistent packaging specs",
      "Dedicated support for RFQ and delivery scheduling",
    ],
  },
  {
    id: "on-time",
    label: "On-time",
    value: "98%",
    iconClass: "lni lni-stopwatch",
    detailTitle: "98% on-time delivery performance",
    detailBody:
      "Our cold-chain planning and slot-based dispatch keep deliveries predictable even during peak demand windows.",
    detailBullets: [
      "Route planning aligned with customer receiving hours",
      "Cold-chain handling for temperature-sensitive products",
      "Proactive ETA updates when schedules change",
    ],
  },
  {
    id: "skus",
    label: "SKUs",
    value: "2,000+",
    iconClass: "lni lni-box-closed",
    detailTitle: "2,000+ active SKUs for bulk sourcing",
    detailBody:
      "A broad catalog across categories helps consolidate suppliers and reduce procurement friction for B2B operations.",
    detailBullets: [
      "Fresh, frozen, chilled, and ambient options",
      "Multiple origins and pack sizes per category",
      "Clear MOQ and lead-time guidance for planning",
    ],
  },
  {
    id: "nps",
    label: "NPS",
    value: "60+",
    iconClass: "lni lni-thumbs-up-3",
    detailTitle: "NPS 60+ from long-term partners",
    detailBody:
      "Customer satisfaction is driven by reliability, consistent quality, and fast resolution on order changes or issues.",
    detailBullets: [
      "Quality checks and traceability documentation",
      "Responsive support from quoting to delivery",
      "Continuous improvement based on feedback loops",
    ],
  },
];
