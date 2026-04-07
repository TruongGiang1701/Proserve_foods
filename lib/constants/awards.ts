export type AwardItem = {
  id: string;
  imageSrc: string;
  alt: string;
  title: string;
  subtitle: string;
};

export const awardsHeading = {
  title: "Rewards and Recognition",
};

export const awardsItems: AwardItem[] = [
  {
    id: "reward-1",
    imageSrc: "/images/awards/reward_1_v1.png",
    alt: "Reward 1",
    title: "Best eCommerce",
    subtitle: "Solution 2023",
  },
  {
    id: "reward-2",
    imageSrc: "/images/awards/reward_2.jpg",
    alt: "Reward 2",
    title: "Best eCommerce Brand",
    subtitle: "B2B 2020",
  },
  {
    id: "reward-3",
    imageSrc: "/images/awards/reward_3.jpg",
    alt: "Reward 3",
    title: "Best eCommerce Brand",
    subtitle: "B2B 2025",
  },
  {
    id: "reward-4",
    imageSrc: "/images/awards/reward_4.jpg",
    alt: "Reward 4",
    title: "Best eCommerce",
    subtitle: "Campaign B2B 2023",
  },
];
