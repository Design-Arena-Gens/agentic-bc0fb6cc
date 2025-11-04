export type Plant = {
  id: string;
  name: string;
  category: "Tropical" | "Succulent" | "Air Purifying" | "Flowering";
  description: string;
  price: string;
  light: "Low" | "Medium" | "Bright";
  water: "Weekly" | "Biweekly" | "Monthly";
  image: string;
  bestSeller?: boolean;
};

export const plants: Plant[] = [
  {
    id: "monstera-deliciosa",
    name: "Monstera Deliciosa",
    category: "Tropical",
    description:
      "Large split leaves that thrive in bright, indirect light and add drama to any room.",
    price: "$68",
    light: "Bright",
    water: "Weekly",
    image: "/images/monstera.svg",
    bestSeller: true,
  },
  {
    id: "zz-plant",
    name: "ZZ Plant",
    category: "Air Purifying",
    description:
      "Nearly indestructible with glossy leaves. Perfect for low-light apartments and offices.",
    price: "$42",
    light: "Low",
    water: "Monthly",
    image: "/images/zz-plant.svg",
    bestSeller: true,
  },
  {
    id: "snake-plant",
    name: "Snake Plant",
    category: "Air Purifying",
    description:
      "Architectural statement piece that filters toxins and tolerates neglect with ease.",
    price: "$38",
    light: "Medium",
    water: "Monthly",
    image: "/images/snake-plant.svg",
    bestSeller: true,
  },
  {
    id: "pothos",
    name: "Golden Pothos",
    category: "Tropical",
    description:
      "Trailing vines that cascade from shelves and are forgiving with inconsistent care.",
    price: "$26",
    light: "Medium",
    water: "Biweekly",
    image: "/images/pothos.svg",
  },
  {
    id: "string-of-pearls",
    name: "String of Pearls",
    category: "Succulent",
    description:
      "Delicate strands of bead-like foliage that love bright light and minimal watering.",
    price: "$34",
    light: "Bright",
    water: "Monthly",
    image: "/images/string-of-pearls.svg",
  },
  {
    id: "orchid",
    name: "Phalaenopsis Orchid",
    category: "Flowering",
    description:
      "Elegant long-lasting blooms that bring vibrant color and a touch of luxury.",
    price: "$54",
    light: "Medium",
    water: "Weekly",
    image: "/images/orchid.svg",
  },
];

export const services = [
  {
    title: "Green Styling",
    description:
      "Collaborate with our designers to transform your space with curated plant collections.",
    icon: "palette",
  },
  {
    title: "Plant Doctor",
    description:
      "Bring photos or plants for complimentary diagnostics and personalized care plans.",
    icon: "stethoscope",
  },
  {
    title: "Workshops",
    description:
      "Hands-on classes every weekend covering repotting, propagation, and terrarium design.",
    icon: "sprout",
  },
];

export const testimonials = [
  {
    name: "Imani Carter",
    role: "Interior Stylist",
    quote:
      "Fern & Frond completely transformed my studio with lush, living accents. The care guides make upkeep effortless.",
  },
  {
    name: "Noah Ramirez",
    role: "Boutique Owner",
    quote:
      "Their styling service nailed the vibe I wanted: calm, fresh, and welcoming. Customers always ask about the plants.",
  },
  {
    name: "Priya Singh",
    role: "First-Time Plant Parent",
    quote:
      "I walked in intimidated but left with confidence. The team matched me with plants that genuinely fit my routine.",
  },
];

export const tips = [
  {
    title: "Match light levels to plant needs",
    description:
      "Observe how natural light shifts throughout the day and place plants accordingly. Rotate them every few weeks to encourage even growth.",
  },
  {
    title: "Water with intention",
    description:
      "Use room-temperature water and test soil moisture before watering. Most tropical plants prefer their top inch of soil to dry out first.",
  },
  {
    title: "Feed during active seasons",
    description:
      "A gentle organic fertilizer every four weeks in spring and summer keeps foliage lush and resilient.",
  },
  {
    title: "Repot when roots circle",
    description:
      "Upgrade to a pot one to two inches wider with fresh soil when roots tightly ring the base or emerge from drainage holes.",
  },
];
