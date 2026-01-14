import { GroceryItem } from "../types/grocery";
import { useState, useMemo, useEffect } from "react";
import { coupons } from "../utils/coupons";


interface CartProps {
  cart: GroceryItem[];
  removeItem: (index: number) => void;
  coupon: string;
  setCoupon: (code: string) => void;
  undo: () => void;
}

export default function Cart({
  cart,
  removeItem,
  coupon,
  setCoupon,
  undo,
}: CartProps) {
  const [couponInput, setCouponInput] = useState("");
  const [checkedItems, setCheckedItems] = useState<number[]>([]);
  const [showCoupons, setShowCoupons] = useState(false);
  const [couponMessage, setCouponMessage] = useState("");

 
  const toggleItem = (index: number) => {
    setCheckedItems((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

  const subtotal = useMemo(() => {
    return checkedItems.reduce((sum, index) => {
      const item = cart[index];
      if (!item) return sum;
      return sum + item.price * item.quantity;
    }, 0);
  }, [checkedItems, cart]);


  const couponDiscount =
    subtotal >= 100 && coupon && coupons[coupon]
      ? (subtotal * coupons[coupon]) / 100
      : 0;

  const total = subtotal > 0 ? subtotal - couponDiscount : 0;

  useEffect(() => {
    if (subtotal < 100) {
      setCoupon("");
      setCouponMessage("");
    }
  }, [subtotal, setCoupon]);

  return (
    <div className="space-y-6">
      
      <div className="bg-white rounded-xl shadow border border-gray-300 p-4">
        <div className="space-y-2">
          {cart.map((item, i) => (
            <div
              key={item.id}
              className="flex items-center justify-between border border-gray-300 rounded-lg px-3 py-2"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={checkedItems.includes(i)}
                  onChange={() => toggleItem(i)}
                  className="w-4 h-4"
                />

                <div className="flex flex-col">
                  <span className="font-semibold text-gray-900">
                    {item.name}
                  </span>

                  <span className="text-sm text-gray-600">
                    ₹{item.price}
                    {item.quantity > 1 && (
                      <span className="ml-2 px-2 py-0.5 rounded-full bg-gray-100 text-xs">
                        Qty {item.quantity}
                      </span>
                    )}
                  </span>

                  <span className="text-sm font-semibold text-green-700">
                    Total: ₹{item.price * item.quantity}
                  </span>
                </div>
              </div>

              <button
                onClick={() => removeItem(i)}
                className="p-2 rounded-md bg-gray-100 hover:bg-red-100 text-gray-600 hover:text-red-600"
              >
                🗑️
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={undo}
          className="mt-4 w-full py-2.5 rounded-xl border border-gray-300 bg-gradient-to-r from-gray-50 to-gray-100 text-gray-700 font-semibold flex items-center justify-center gap-2 transition-all hover:from-red-50 hover:to-red-100 hover:text-red-600"
        >
          ↩️ Undo Last Action
        </button>
      </div>

      {/*AVAILABLE COUPONS */}
      {checkedItems.length > 0 && (
        <div className="bg-white rounded-xl shadow border border-gray-300 p-4">
          <button
            onClick={() => setShowCoupons((prev) => !prev)}
            className="text-blue-600 text-sm font-medium mb-3 hover:underline"
          >
            {showCoupons ? "Hide Available Coupons" : "Show Available Coupons"}
          </button>

          {showCoupons && (
            <>
              <h3 className="font-semibold text-gray-900 mb-3">
                Available Coupons
              </h3>

              <ul className="space-y-2">
                {Object.entries(coupons).map(([code, discount]) => (
                  <li
                    key={code}
                    className="flex justify-between items-center px-3 py-2 rounded-lg border text-sm bg-gray-50"
                  >
                    <span className="font-medium text-gray-600">{code}</span>
                    <span className="text-green-600">{discount}% OFF</span>
                  </li>
                ))}
              </ul>

              <p className="text-xs text-gray-500 mt-3">
                * Coupons applicable on minimum order ₹100
              </p>
            </>
          )}
        </div>
      )}

      {/*COUPON*/}
      {checkedItems.length > 0 && (
        <div className="bg-white rounded-xl shadow border border-gray-300 p-4">
          <h3 className="font-semibold text-gray-900 mb-2">Coupon Code</h3>

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Enter coupon code"
              value={couponInput}
              onChange={(e) => {
                const value = e.target.value.toUpperCase();
                setCouponInput(value);

                if (value.trim() === "") {
                  setCoupon("");
                  setCouponMessage("");
                }
              }}
              className="flex-1 px-3 py-2 text-gray-800 rounded-lg border text-sm"
            />

            <button
              disabled={subtotal < 100}
              onClick={() => {
                const code = couponInput.trim();

                if (!coupons[code]) {
                  setCoupon("");
                  setCouponMessage("❌ Invalid coupon code");
                  return;
                }

                setCoupon(code);
                setCouponMessage("✅ Coupon applied successfully!");
              }}
              className={`px-4 py-2 rounded-lg text-white ${
                subtotal < 100
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              Apply
            </button>
          </div>

          {subtotal < 100 && (
            <p className="text-sm text-red-600 mt-2">
              ⚠️ Minimum order value ₹100
            </p>
          )}

          {couponMessage && (
            <p
              className={`text-sm mt-2 ${
                couponMessage.includes("Invalid")
                  ? "text-red-600"
                  : "text-green-600"
              }`}
            >
              {couponMessage}
            </p>
          )}
        </div>
      )}

      {/*SUMMARY*/}
      {checkedItems.length > 0 && (
        <div className="bg-white rounded-xl shadow border border-gray-300 p-4">
          <h3 className="font-semibold text-gray-900 mb-3">Price Summary</h3>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-gray-800">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div className="flex justify-between text-green-700">
              <span>Coupon Discount</span>
              <span>- ₹{couponDiscount}</span>
            </div>

            <div className="border-t pt-2 text-gray-800 flex justify-between font-bold">
              <span>Total</span>
              <span>₹{total}</span>
            </div>

            <button className="w-full mt-3 px-6 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold hover:scale-[1.02] transition">
              🛒 Go to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
