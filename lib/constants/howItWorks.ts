export type HowItWorksItem = {
  id: string;
  title: string;
  description: string;
  iconClass: string;
};

export const howItWorksHeading = {
  title: "How Do We Works",
};

export const howItWorksItems: HowItWorksItem[] = [
  {
    id: "source-select",
    title: "Source & Select",
    description:
      "Browse, compare and shortlist current inventory to build a reliable supply plan.",
    iconClass: "lni lni-search-1",
  },
  {
    id: "request-quote",
    title: "Request Quote",
    description:
      "Submit your RFQ. Our account managers return optional pricing in 24h.",
    iconClass: "lni lni-clipboard",
  },
  {
    id: "delivery",
    title: "Scheduled Delivery",
    description:
      "Receive goods via our cold-chain network, real-time tracking included.",
    iconClass: "lni lni-truck-delivery-1",
  },
];

