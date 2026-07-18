import React, { useState } from "react";

export default function ProductModal({ product, onClose, onAddToCart, onBuyNow }) {
  const [activeImage, setActiveImage] = useState(product.images?.[0]);

  return (
    <div
      className="fixed inset-0 z-[9999] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <p className="font-bold text-gray-900">Product Details</p>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-black text-white font-semibold hover:bg-gray-800"
          >
            ✖ Close
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-5">
          <div className="flex gap-4">
            <div className="flex flex-col gap-3">
              {product.images?.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(img)}
                  className={`h-20 w-16 rounded-xl overflow-hidden border ${
                    activeImage === img ? "border-black" : "border-gray-200"
                  }`}
                >
                  <img
                    src={img}
                    alt="thumb"
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>

            <div className="flex-1 rounded-2xl bg-gray-100 overflow-hidden">
              <img
                src={activeImage}
                alt={product.title}
                className="h-[420px] w-full object-cover"
              />
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {product.title}
            </h2>

            <div className="mt-3 flex items-center gap-2">
              <p className="text-2xl font-bold text-gray-900">
                ₹{product.price}
              </p>
              <p className="text-gray-500 line-through">₹{product.mrp}</p>
              <span className="bg-yellow-200 text-black text-xs font-bold px-2 py-1 rounded-full">
                {product.discount}
              </span>
            </div>

            <p className="text-sm text-gray-600 mt-3">{product.description}</p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={onAddToCart}
                className="flex-1 rounded-2xl bg-black text-white py-3 font-semibold hover:bg-gray-800 transition"
              >
                Add to Cart
              </button>

              <button
                onClick={onBuyNow}
                className="flex-1 rounded-2xl border border-gray-300 py-3 font-semibold hover:bg-gray-50 transition"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
