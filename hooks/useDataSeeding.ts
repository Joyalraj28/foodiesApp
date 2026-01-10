import { db } from "@/config/firebase.config";
import { doc, setDoc } from "firebase/firestore";

export const useDataSeeding = () => {
  const seedFromJSON = async () => {
    try {
      // Import JSON files
      const categoriesData = require("../data/categories.json");
      const foodsData = require("../data/foods.json");

      // 1. Upload Categories
      for (const category of categoriesData) {
        // Use category name as ID for easier lookup
        await setDoc(doc(db, "categories", category.name), category);
      }

      // 2. Upload Foods
      for (const food of foodsData) {
        // Use food ID as doc ID
        await setDoc(doc(db, "foods", food.id), food);
      }

      return {
        success: true,
        message: `Imported ${categoriesData.length} categories and ${foodsData.length} foods`,
      };
    } catch (error: any) {
      console.error("useDataSeeding.seedFromJSON error:", error);
      return { success: false, error: error.message };
    }
  };

  return {
    seedFromJSON,
  };
};
