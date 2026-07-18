import React from "react";
import image from "../img/banner1.png";
import image1 from "../img/banner4.png";

export default function HeroBanners({ onShopNowClick }) {
  return (
    <div className="mt-4 w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* Banner 1 */}
        <div className="relative overflow-hidden bg-[#E9E1D4] h-[400px] w-full p-6 flex items-center gap-5">
          <div className="h-[270px] w-[350px]  shadow-sm overflow-hidden flex-shrink-0">
            <img src={image} alt="Banner 1" className="h-full w-full object-cover" />
          </div>

          <div className="flex-1">
            <p className="text-sm font-semibold text-gray-700">New Color Drop!</p>
            <h2 className="text-3xl font-bold text-gray-900 mt-2">Keeping it light</h2>
            <p className="text-sm text-gray-700 mt-2">
              Airy Linen Kurtas, now in Lemon Yellow
            </p>
            <button
              onClick={() => onShopNowClick && onShopNowClick({
                id: "26",
                category: "New Arrival",
                title: "Women Black Airy ",
                price: 999,
                mrp: 1998,
                discount: "50% OFF",
                reviews: 396,
                images: [
                  "https://quaclo.in/cdn/shop/files/QUA-WOMEN-BLACK-PASTEL-SHIRT3.jpg?v=1773913033&width=1200"
                ],
                colors: ["#111827", "#D1D5DB", "#A16207", "#DC2626"],
                description: "Premium airy linen wide leg pant. Perfect for daily wear."
              })}
              className="mt-4 bg-black text-white px-5 py-3 rounded-2xl font-semibold hover:bg-gray-800 transition cursor-pointer"
            >
              SHOP NOW →
            </button>
          </div>
        </div>

        {/* Banner 2 */}
        <div className="relative overflow-hidden bg-[#EDEDED] h-[400px] w-full p-6 flex items-center gap-5">
          <div className="h-[270px] w-[400px] shadow-sm overflow-hidden flex-shrink-0">
            <img src={image1} alt="Banner 2" className="h-full w-full object-cover" />
          </div>

          <div className="flex-1">
            <p className="text-3xl font-bold text-gray-900">
              Everyday <span className="text-gray-600">Cotton Pants</span>
            </p>

            <div className="mt-3 flex items-end gap-2">
              <p className="text-3xl font-bold text-gray-900">₹799</p>
              <p className="text-lg text-gray-500 line-through">₹1,599</p>
            </div>

            <button
              onClick={() => onShopNowClick && onShopNowClick({
                id: "11",
                category: "Bottom Wear",
                title: "Women White Cotton Pant",
                price: 799,
                mrp: 1599,
                discount: "50% OFF",
                reviews: 220,
                images: [
                  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6wR90zFE3i3-Vw0y4cQhWE62V4trdbwjE28UZWo8Srw&s=10"
                ],
                colors: ["#ffffff", "#e5e7eb", "#0ea5e9"],
                description: "Soft cotton pant with breathable premium fabric."
              })}
              className="mt-4 bg-black text-white px-5 py-3 rounded-2xl font-semibold hover:bg-gray-800 transition cursor-pointer"
            >
              SHOP NOW →
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
