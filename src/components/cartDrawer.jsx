import React, { useEffect } from "react";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";

export default function CartDrawer({ isOpen, onClose, cart, setCart }) {
  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function updateQuantity(productId, delta) {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  }

  function removeItem(productId) {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  }

  return (
    <div className="fixed inset-0 z-[9999] flex justify-end">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ease-out transform translate-x-0">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 p-5">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-gray-900" />
            <h2 className="text-lg font-bold text-gray-900">Your Cart</h2>
            <span className="rounded-full bg-yellow-400 px-2 py-0.5 text-xs font-bold text-black">
              {cart.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 no-scrollbar">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="rounded-full bg-gray-50 p-6 text-gray-400 mb-4">
                <ShoppingBag size={48} strokeWidth={1.5} />
              </div>
              <h3 className="text-md font-semibold text-gray-900">Your cart is empty</h3>
              <p className="mt-1 text-sm text-gray-500 max-w-[240px]">
                Add products from the Best Sellers, Bottom Wear, or other sections to get started.
              </p>
              <button
                onClick={onClose}
                className="mt-6 rounded-2xl bg-black px-6 py-3 text-sm font-semibold text-white hover:bg-gray-800 transition"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 rounded-2xl border border-gray-100 p-3 hover:shadow-sm transition"
              >
                {/* Product Thumbnail */}
                <div className="h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-gray-50 border border-gray-100">
                  <img
                    src={item.images?.[0]}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Product Details */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-gray-900 truncate">
                    {item.title}
                  </h4>
                  <p className="text-xs text-gray-500 mt-0.5">{item.category}</p>
                  <p className="text-sm font-bold text-gray-900 mt-2">
                    ₹{item.price}{" "}
                    {item.mrp && (
                      <span className="text-xs font-normal text-gray-400 line-through ml-1.5">
                        ₹{item.mrp}
                      </span>
                    )}
                  </p>
                </div>

                {/* Actions (Qty + Remove) */}
                <div className="flex flex-col items-end justify-between gap-3">
                  <button
                    onClick={() => removeItem(item.id)}
                    className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500 transition"
                  >
                    <Trash2 size={16} />
                  </button>

                  <div className="flex items-center gap-1.5 rounded-xl border border-gray-200 bg-gray-50 p-1">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="rounded-lg p-1 text-gray-600 hover:bg-white transition"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="w-5 text-center text-xs font-semibold text-gray-800">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="rounded-lg p-1 text-gray-600 hover:bg-white transition"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary (Sticky at bottom) */}
        {cart.length > 0 && (
          <div className="border-t border-gray-100 bg-gray-50/80 backdrop-blur-md p-5 space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-sm text-gray-500">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">FREE</span>
              </div>
              <div className="border-t border-gray-200/60 my-2 pt-2 flex justify-between text-base font-bold text-gray-900">
                <span>Total Amount</span>
                <span>₹{subtotal}</span>
              </div>
            </div>

            <button
              onClick={() => alert("Checkout flow is not implemented in this demo.")}
              className="w-full rounded-2xl bg-black py-4 font-semibold text-white hover:bg-gray-800 transition shadow-lg shadow-black/10"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
