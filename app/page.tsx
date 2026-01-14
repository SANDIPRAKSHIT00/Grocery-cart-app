"use client";

import { useEffect, useState } from "react";
import { groceries } from "./data/groceries";
import { GroceryItem } from "./types/grocery";
import GroceryList from "./components/GroceryList";
import Cart from "./components/Cart";
import SearchSortFilter from "./components/SearchSortFilter";

export default function Home() {
  const [cart, setCart] = useState<GroceryItem[]>([]);
  const [history, setHistory] = useState<GroceryItem[][]>([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [category, setCategory] = useState("");
  const [coupon, setCoupon] = useState(""); // ✅ MUST

  /* Load cart */
  useEffect(() => {
    const stored = localStorage.getItem("cart");
    if (stored) setCart(JSON.parse(stored));
  }, []);

  /* Save cart */
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  /* ADD ITEM (quantity logic fixed) */
  const addItem = (item: Omit<GroceryItem, "quantity">) => {
    setCart((prev) => {
      const found = prev.find((p) => p.id === item.id);
      if (found) {
        return prev.map((p) =>
          p.id === item.id
            ? { ...p, quantity: p.quantity + 1 }
            : p
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  /* REMOVE ITEM */
  const removeItem = (index: number) => {
    setHistory((prev) => [...prev, cart]);
    setCart(cart.filter((_, i) => i !== index));
  };

  /* UNDO */
  const undo = () => {
    if (!history.length) return;
    setCart(history[history.length - 1]);
    setHistory((prev) => prev.slice(0, -1));
  };

  /* FILTER / SORT */
  const filtered = groceries
    .filter((i) =>
      i.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((i) => (category ? i.category === category : true))
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      return 0;
    });

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl text-gray-600 font-bold mb-6 text-center">
          🛒 Grocery Cart App
        </h1>

        {/* Search + Filter */}
        <div className="bg-white rounded-xl shadow p-4 mb-6">
          <SearchSortFilter
            setSearch={setSearch}
            setSort={setSort}
            setCategory={setCategory}
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Grocery List */}
          <div className="md:col-span-2 bg-white rounded-xl shadow p-4">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              🥦 Available Grocery Items
            </h2>
            <GroceryList items={filtered} addItem={addItem} />
          </div>

          {/* Cart */}
          <div className="bg-white rounded-xl shadow p-4">
            <h2 className="text-xl text-gray-900 font-semibold mb-4">
              🛍️ Your Cart
            </h2>

            {/* 🔥 IMPORTANT: coupon prop pass */}
            <Cart
              cart={cart}
              removeItem={removeItem}
              coupon={coupon}
              setCoupon={setCoupon}
              undo={undo}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
