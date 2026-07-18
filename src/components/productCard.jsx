import React from "react";

export default function ProductCard({ product, onOpen }) {
  return (
    <button
      onClick={() => onOpen(product)}
      className="group text-left w-full"
    >

      <div className="relative w-full overflow-hidden bg-[#f7f5f2]">
      
        <span className="absolute top-3 right-3 h-2.5 w-2.5 bg-red-500 z-10" />

        {/* Image */}
        <img
          src={product.images?.[0]}
          alt={product.title}
          className="w-full aspect-[3/4] object-cover transition duration-300 ease-out group-hover:scale-[1.04]"
          loading="lazy"
        />
      </div>

      {/* Title */}
      <p className="mt-3 text-sm font-medium text-gray-900 line-clamp-2">
        {product.title}
      </p>
    </button>
  );
}
