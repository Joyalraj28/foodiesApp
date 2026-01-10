import { db } from "@/config/firebase.config";
import { addDoc, collection, getDocs, query, where } from "firebase/firestore";

export const useOrderHook = () => {
  const placeOrder = async (orderData: any) => {
    try {
      // Create new document in "orders" collection with auto-generated ID
      const docRef = await addDoc(collection(db, "orders"), {
        ...orderData,
        createdAt: new Date(),
        status: "placed",
      });
      return { success: true, id: docRef.id };
    } catch (error: any) {
      console.error("useOrderHook.placeOrder error:", error);
      return { success: false, error: error.message };
    }
  };

  const getUserOrders = async (userId: string) => {
    try {
      const q = query(collection(db, "orders"), where("userId", "==", userId));
      // Sort by createdAt desc in JS because Firestore requires index for complex queries
      const querySnapshot = await getDocs(q);
      const orders = querySnapshot.docs
        .map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
        // @ts-ignore - Handle date sorting safely
        .sort((a, b) => b.createdAt.seconds - a.createdAt.seconds);

      return { success: true, data: orders };
    } catch (error: any) {
      console.error("useOrderHook.getUserOrders error:", error);
      return { success: false, error: error.message };
    }
  };

  return {
    placeOrder,
    getUserOrders,
  };
};
