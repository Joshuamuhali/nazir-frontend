import hairOilImg from "@/assets/hair-oil.jpg";
import hairBoosterImg from "@/assets/hair-booster.jpg";
import powderChebeImg from "@/assets/powder-chebe.jpg";
import chiaSeedsImg from "@/assets/chia-seeds.jpg";
import soursopImg from "@/assets/soursop.jpg";

export interface Product {
  id: number;
  name: string;
  price: number;
  size: string;
  weight: number; // in grams
  image: string;
  description: string;
  benefits: string[];
}

export const products: Product[] = [
  {
    id: 1,
    name: "Nazir Hair Growth Oil",
    price: 16,
    size: "100ml",
    weight: 100,
    image: hairOilImg,
    description: "A potent blend of herbs including ashwagandha, fennel, and fenugreek for thicker, stronger hair.",
    benefits: ["Promotes hair growth", "Strengthens roots", "100% natural ingredients"]
  },
  {
    id: 2,
    name: "Nazir Hair Booster with Batana",
    price: 22,
    size: "100ml",
    weight: 100,
    image: hairBoosterImg,
    description: "Infused with pumpkin seed oil, rosemary, and batana to rejuvenate and strengthen hair.",
    benefits: ["Intensive nourishment", "Repairs damaged hair", "Adds shine and volume"]
  },
  {
    id: 3,
    name: "Hair Growth Powder with Chebe",
    price: 20,
    size: "200g",
    weight: 200,
    image: powderChebeImg,
    description: "Contains powerful herbs like fenugreek, cinnamon, Chebe, and ashwagandha to promote fast, healthy hair growth.",
    benefits: ["Accelerates growth", "Reduces breakage", "Traditional African blend"]
  },
  {
    id: 4,
    name: "Chia Seeds",
    price: 12,
    size: "200g",
    weight: 200,
    image: chiaSeedsImg,
    description: "Supports weight management, heart health, blood pressure, and skin wellness.",
    benefits: ["Rich in omega-3", "Supports digestion", "Natural energy boost"]
  },
  {
    id: 5,
    name: "Soursop Powder Leaves",
    price: 15,
    size: "200g",
    weight: 200,
    image: soursopImg,
    description: "Traditionally used for cancer relief, fibrosis, high blood pressure, arthritis, and general wellness.",
    benefits: ["Natural wellness", "Immune support", "100% organic"]
  }
];
