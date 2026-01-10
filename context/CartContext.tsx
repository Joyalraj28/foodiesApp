import { CartItem, FoodItem } from "@/constants";
import { createContext, ReactNode, useState } from "react";

/**
 * Shape of data & functions exposed by CartContext
 * This is what all screens can access
 */

type CartContextType = {
  cart: CartItem[]; // Array for stroe the cartitems
  addToCart: (item: FoodItem) => void; // Add food item to cart
  updateQty: (id: string, qty: number) => void; //Update qty of spacfiy food item
  removeItem: (id: string) => void; // Remove item from cart
  clearCart: () => void; // Clear all items from cart
};

// Create context with forced type (safe because we control provider)
export const CartContext = createContext<CartContextType>(
  {} as CartContextType
);

/**
 * CartProvider wraps the entire app
 * So cart state is available everywhere
 */
export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  /**
   * Add item to cart
   * If item already exists → increase qty
   * Else → add new item with qty = 1
   */

  const addToCart = (item: FoodItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);

      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, qty: i.qty + 1 } : i
        );
      }

      return [...prev, { ...item, qty: 1 }];
    });
  };

  /**
   * Update quantity of item
   * qty is clamped to minimum of 1
   */
  const updateQty = (id: string, qty: number) => {
    setCart((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i))
    );
  };

  // Remove item
  // Remove item by productId
  const removeItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  /**
   * Clear all items from cart
   */
  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQty,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
