import { GroceryProduct } from "../types/grocery";

interface Props {
  items: GroceryProduct[];
  addItem: (item: GroceryProduct) => void;
}

export default function GroceryList({ items, addItem }: Props) {
  return (
    <div>
      {items.length === 0 && (
        <p className="text-gray-400 text-sm text-center py-6">
          No items found.
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl p-5 bg-white border shadow-sm"
          >
            <div className="flex justify-between mb-3">
              <h3 className="font-semibold text-gray-900">{item.name}</h3>
              <span className="text-green-700 font-semibold">
                ₹{item.price}
              </span>
            </div>

            <p className="text-xs text-gray-500 mb-4">
              {item.category}
            </p>

            <button
              onClick={() => addItem(item)}
              className="w-full py-2 rounded-xl bg-green-600 text-white"
            >
              Add
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
