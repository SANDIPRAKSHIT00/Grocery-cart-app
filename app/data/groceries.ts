import { GroceryItem } from "../types/grocery";

export const groceries: Omit<GroceryItem, "quantity">[] = [
  { id: 1, name: "Rice", price: 50, category: "Grain" },
  { id: 2, name: "Milk", price: 30, category: "Dairy" },
  { id: 3, name: "Apple", price: 20, category: "Fruit" },
  { id: 4, name: "Bread", price: 25, category: "Grain" },
  { id: 5, name: "Cheese", price: 80, category: "Dairy" },
  { id: 6, name: "Banana", price: 15, category: "Fruit" },
  { id: 7, name: "Yogurt", price: 40, category: "Dairy" },
  { id: 8, name: "Chicken", price: 150, category: "Meat" },
  { id: 9, name: "Carrot", price: 10, category: "Vegetable" },
  { id: 10, name: "Lettuce", price: 20, category: "Vegetable" },
  { id: 11, name: "Potato", price: 18, category: "Vegetable" },
{ id: 12, name: "Onion", price: 22, category: "Vegetable" },
{ id: 13, name: "Tomato", price: 16, category: "Vegetable" },
{ id: 14, name: "Eggs", price: 60, category: "Dairy" },
{ id: 15, name: "Butter", price: 90, category: "Dairy" },
{ id: 16, name: "Orange", price: 25, category: "Fruit" },
{ id: 17, name: "Mango", price: 50, category: "Fruit" },
{ id: 18, name: "Fish", price: 180, category: "Meat" },
{ id: 19, name: "Sugar", price: 45, category: "Grain" },
{ id: 20, name: "Salt", price: 12, category: "Grain" },

 
];
