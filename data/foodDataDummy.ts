import { Category, FoodItem } from "@/constants";

/**
 * Categories displayed on Home screen
 */
export const categories = [
  {
    id: "1",
    name: "Fruits",
    image:
      "https://images.unsplash.com/photo-1574226516831-e1dff420e12c",
  },
  {
    id: "2",
    name: "Vegetables",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e",
  },
  {
    id: "3",
    name: "Beverages",
    image:
      "https://images.unsplash.com/photo-1510627498534-cf7e9002facc",
  },
];

/**
 * Foods grouped by category name
 * Key must match Category.name
 */
export const foods: Record<string, any[]> = {
  Fruits: [
    {
      id: "f1",
      name: "Red Apple",
      price: 4,
      image:
        "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce",
    },
    {
      id: "f2",
      name: "Banana",
      price: 3,
      image:
        "https://images.unsplash.com/photo-1574226516831-e1dff420e12c",
    },
  ],
  Vegetables: [
    {
      id: "v1",
      name: "Carrot",
      price: 5,
      image:
        "https://images.unsplash.com/photo-1582515073490-dc0c8d3f4fda",
    },
  ],
  Beverages: [
    {
      id: "b1",
      name: "Orange Juice",
      price: 6,
      image:
        "https://images.unsplash.com/photo-1571079932330-02a74f6d4f1c",
    },
  ],
};