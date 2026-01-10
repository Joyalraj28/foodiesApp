// Base food item shown in the app
export type FoodItem = {
  image:string,        // image url
  id: string;        // unique id for list rendering & cart logic
  name: string;      // display name
  price: number;    // single item price
};

// Cart item extends FoodItem by adding quantity
export type CartItem = FoodItem & {
  qty: number;       // how many items user selected
};

// Category shown on Home screen
export type Category = {
  id: string;
  name: string;      // used as key to fetch food list
  image: string;    // category image URL
};
