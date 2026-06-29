import jollof from "@/assets/jollof rice.jpg";
import friedRice from "@/assets/fried rice.jpg";
import whiteRice from "@/assets/r&s.jpg";
import plantain from "@/assets/plantain.jpg";
import puffpuff from "@/assets/food-puffpuff.jpg";
import meatpie from "@/assets/meat pie.jpg";
import beef from "@/assets/beef stew.jpg";
import mackerel from "@/assets/makerel.jpg";
import pepperChicken from "@/assets/chicken.jpg";
import pepperTurkey from "@/assets/turkey.jpg";
import coke from "@/assets/coke2.jpeg";
import fanta from "@/assets/fanta2.jpg";
import water from "@/assets/water.jpg";
import malt from "@/assets/malta guiness.jpg";
import supermalt from "@/assets/supermalt.jpg";

export const FOOD_IMAGE: Record<string, string> = {
  "Jollof Rice": jollof,
  "Fried Rice": friedRice,
  "White Rice & Stew": whiteRice,
  "Plantain (4)": plantain,
  "Puff Puff (4)": puffpuff,
  "Meat Pie": meatpie,
  "Beef": beef,
  "Mackerel": mackerel,
  "Pepper Chicken": pepperChicken,
  "Pepper Turkey": pepperTurkey,
  "Nigerian Coke": coke,
  "Nigerian Fanta": fanta,
  "Water": water,
  "Malta Guinness": malt,
  "Supermalt": supermalt,
};

export function imageFor(name: string, fallback?: string | null): string {
  return FOOD_IMAGE[name] ?? fallback ?? jollof;
}

export const CATEGORY_ORDER = ["Rice", "Appetisers", "Drinks"] as const;
export type Category = (typeof CATEGORY_ORDER)[number] | string;

export interface Food {
  id: string;
  name: string;
  description: string | null;
  price: number;
  category: string;
  image_url: string | null;
  is_available: boolean;
  sort_order: number;
}

export function formatGBP(amount: number) {
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(amount);
}
