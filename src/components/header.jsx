import React from "react";
import { Menu, Search, ShoppingBag } from "lucide-react";

import Winter from "../img/winter.jpg";
import Bestsellers from "../img/bestseller.webp";
import NewImg from "../img/new.jpg";
import Bottom from "../img/bottom.webp";
import Kurta from "../img/kurta.webp";
import Tops from "../img/tops.webp";
import Shirt from "../img/shirts.jpg";
import Men from "../img/men'.webp";
import ByColor from "../img/by colours.jpg";

const categories = [
  { name: "Winter Wear", img: Winter },
  { name: "Buy 3 Get 1", img: "https://dummyimage.com/120x120/e5e7eb/111827&text=3+1" },
  { name: "Bestsellers", img: Bestsellers },
  { name: "New", img: NewImg },
  { name: "Bottoms", img: Bottom },
  { name: "Kurta", img: Kurta },
  { name: "Tops", img: Tops },
  { name: "Shirts", img: Shirt },
  { name: "Men", img: Men },
  { name: "By Color", img: ByColor },
];

export default function Header({ cartCount = 0, onCartClick, onCategoryClick }) {
  return (
    <>
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
        <div className="mx-auto w-full max-w-[1600px] px-3 sm:px-4 py-3 flex items-center justify-between">
          {/* Left */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button className="h-10 w-10 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center">
              <Menu size={20} className="text-gray-900" />
            </button>

            <button className="h-10 w-10 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center">
              <Search size={20} className="text-gray-900" />
            </button>
          </div>

          {/* Center */}
          <div className="text-sm sm:text-lg font-bold tracking-widest text-gray-900 text-center">
            SOCIALLY APPROVED
          </div>

          {/* Right */}
          <div className="relative">
            <button
              onClick={onCartClick}
              className="h-10 w-10 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center"
            >
              <ShoppingBag size={20} className="text-gray-900" />
            </button>

            <span className="absolute -top-2 -right-2 h-6 min-w-[24px] px-1 rounded-full bg-yellow-400 text-black text-xs font-bold flex items-center justify-center">
              {cartCount}
            </span>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="mx-auto w-full max-w-[1600px] px-3 sm:px-4 pb-3">
        <div className="flex justify-center">
          <div className="flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar py-2 px-1 scroll-smooth snap-x snap-mandatory">
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={onCategoryClick}
                className="flex flex-col items-center shrink-0 snap-start"
              >
                <div className="h-14 w-14 sm:h-16 sm:w-16 md:h-[72px] md:w-[72px] rounded-full overflow-hidden border border-gray-200 bg-gray-100 shadow-sm hover:shadow-md hover:scale-105 transition">
                  <img
                    src={cat.img}
                    alt={cat.name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>

                <p className="mt-2 text-[11px] sm:text-xs text-gray-700 whitespace-nowrap">
                  {cat.name}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
