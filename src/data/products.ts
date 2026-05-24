import chips from "@/assets/product-chips.jpg";
import popcorn from "@/assets/product-popcorn.jpg";
import protein from "@/assets/product-protein.jpg";
import namkeen from "@/assets/product-namkeen.jpg";
import chocolate from "@/assets/product-chocolate.jpg";
import drink from "@/assets/product-drink.jpg";
import combo from "@/assets/product-combo.jpg";

export type Category = "Chips" | "Popcorn" | "Protein" | "Namkeen" | "Chocolates" | "Drinks" | "Combos";

export const categories: Category[] = ["Chips", "Popcorn", "Protein", "Namkeen", "Chocolates", "Drinks", "Combos"];

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  oldPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  tagline: string;
  bestSeller?: boolean;
  badge?: string;
}

export const products: Product[] = [
  { id: "p1", name: "Inferno Spicy Chips", category: "Chips", price: 4.99, oldPrice: 6.49, image: chips, rating: 4.9, reviews: 1280, tagline: "Crunch that bites back.", bestSeller: true, badge: "Hot 🔥" },
  { id: "p2", name: "Caramel Cloud Popcorn", category: "Popcorn", price: 5.49, image: popcorn, rating: 4.8, reviews: 942, tagline: "Sweet, buttery, addictive.", bestSeller: true },
  { id: "p3", name: "Iron Crunch Protein Bar", category: "Protein", price: 3.49, image: protein, rating: 4.7, reviews: 612, tagline: "20g protein. Zero excuses.", badge: "New" },
  { id: "p4", name: "Royal Masala Namkeen", category: "Namkeen", price: 3.99, image: namkeen, rating: 4.6, reviews: 488, tagline: "Heritage spice, modern crunch.", bestSeller: true },
  { id: "p5", name: "Midnight 70% Chocolate", category: "Chocolates", price: 6.99, image: chocolate, rating: 4.9, reviews: 1024, tagline: "Dark. Smooth. Devious." },
  { id: "p6", name: "Sunburst Fizz Soda", category: "Drinks", price: 2.99, image: drink, rating: 4.5, reviews: 356, tagline: "Citrus. Sparkle. Repeat." },
  { id: "p7", name: "The Whole Squad Combo", category: "Combos", price: 24.99, oldPrice: 34.00, image: combo, rating: 5.0, reviews: 2103, tagline: "7 snacks. One epic box.", bestSeller: true, badge: "Save 27%" },
  { id: "p8", name: "BBQ Crunch Chips", category: "Chips", price: 4.49, image: chips, rating: 4.7, reviews: 720, tagline: "Smoky. Sweet. Savage." },
];
