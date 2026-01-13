import { db } from "@/config/firebase.config";
import { addDoc, collection, getDocs, query, where } from "firebase/firestore";

/**
 * Custom hook for Order Management.
 * Handles creating new orders and retrieving order history from Firestore.
 *
 * @returns {Object} Order management methods.
 */
export const useOrderHook = () => {
  /**
   * Places a new order in Firestore.
   * Adds a timestamp and initial status 'placed'.
   *
   * @param {any} orderData - The order details (items, total, address, etc.).
   * @returns {Promise<{success: boolean, id?: string, error?: string}>} Result with new Order ID.
   */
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

  /**
   * Fetches all orders for a specific user.
   * Orders are sorted client-side by date (newest first) to avoid complex Firestore index requirements during development.
   *
   * @param {string} userId - The unique ID of the user.
   * @returns {Promise<{success: boolean, data?: any[], error?: string}>} List of orders.
   */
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
