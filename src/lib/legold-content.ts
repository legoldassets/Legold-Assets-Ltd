export type Estate = {
  name: string;
  location: string;
  image: "land" | "homes";
  prices: {
    plotSize: string;
    preLaunch: number;
    regular: number;
  }[];
};

export const estates: Estate[] = [
  {
    name: "Iguvobiobo Estate",
    location: "Along Benin–Auchi Road",
    image: "land",
    prices: [
      { plotSize: "50 × 100 ft", preLaunch: 825000, regular: 1200000 },
      { plotSize: "100 × 100 ft", preLaunch: 1650000, regular: 2000000 },
    ],
  },
  {
    name: "Iguehana Estate",
    location: "Along Benin–Agbor Road",
    image: "homes",
    prices: [
      { plotSize: "50 × 100 ft", preLaunch: 550000, regular: 800000 },
      { plotSize: "100 × 100 ft", preLaunch: 1000000, regular: 1500000 },
    ],
  },
  {
    name: "Amieghonmwan Estate",
    location: "Upper Siloko",
    image: "land",
    prices: [
      { plotSize: "50 × 100 ft", preLaunch: 650000, regular: 750000 },
      { plotSize: "100 × 100 ft", preLaunch: 1250000, regular: 1500000 },
    ],
  },
];

export const investmentPackages = [
  {
    name: "Standard",
    roi: "30%–90%",
    duration: "1–3 years",
    payout: "ROI distributed monthly throughout the investment period.",
  },
  {
    name: "Premium",
    roi: "35%–120%",
    duration: "1–3 years",
    payout: "ROI paid at the end of the investment period.",
  },
] as const;

export const contactDetails = {
  phone: "Phone number to be provided",
  email: "Email address to be provided",
  address: "Office address to be provided",
  instagram: "Instagram handle to be provided",
  facebook: "Facebook page to be provided",
  linkedin: "LinkedIn page to be provided",
} as const;

export function formatNaira(amount: number) {
  return `₦${amount.toLocaleString("en-NG")}`;
}

export function whatsappLink(message: string) {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}