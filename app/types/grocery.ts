export interface GroceryItem {
  id: number;
  name: string;
  price: number;
  category: string;
  quantity: number;
}

export type GroceryProduct = Omit<GroceryItem, "quantity">;
