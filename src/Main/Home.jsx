import React, { useEffect, useMemo, useState } from "react";
import Header from "../components/header";
import HeroBanners from "../components/banner";
import VideoCarousel from "../components/videoCarousel";
import CategoryTabs from "../components/categoryTabs";
import ProductCard from "../components/productCard";
import ProductModal from "../components/productModal";
import CartDrawer from "../components/cartDrawer";

import { products as productData } from "../Assets/product";
import { fetchVideos } from "../api";

export default function Home({ cart, setCart, onNavigateToPayment }) {
    const [isCartOpen, setIsCartOpen] = useState(false);

    // videos from backend
    const [videos, setVideos] = useState([]);
    const [videoLoading, setVideoLoading] = useState(true);

    // products
    const [activeTab, setActiveTab] = useState("Best Sellers");
    const [selectedProduct, setSelectedProduct] = useState(null);

    const cartCount = useMemo(() => {
        return cart.reduce((sum, item) => sum + item.quantity, 0);
    }, [cart]);

    const filteredProducts = useMemo(() => {
        return productData.filter((p) => p.category === activeTab);
    }, [activeTab]);

    // fetch videos from backend
    useEffect(() => {
        async function loadVideos() {
            try {
                setVideoLoading(true);
                const res = await fetchVideos();
                setVideos(res?.data || []);
            } catch (error) {
                console.log("Video API Error:", error);
            } finally {
                setVideoLoading(false);
            }
        }

        loadVideos();
    }, []);

    function handleAddToCart(product) {
        setCart((prevCart) => {
            const existing = prevCart.find((item) => item.id === product.id);
            if (existing) {
                return prevCart.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevCart, { ...product, quantity: 1 }];
        });
    }

    function handleHeaderCategoryClick() {
        const tabs = ["Best Sellers", "Bottom Wear", "New Arrival", "Top Wear"];
        const randomIndex = Math.floor(Math.random() * tabs.length);
        const randomTab = tabs[randomIndex];
        setActiveTab(randomTab);

        // Smooth scroll to the products grid
        setTimeout(() => {
            const productGridElement = document.getElementById("product-tabs-section");
            if (productGridElement) {
                productGridElement.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        }, 50);
    }

    return (
        <>
            <Header
                cartCount={cartCount}
                onCartClick={() => setIsCartOpen(true)}
                onCategoryClick={handleHeaderCategoryClick}
            />


            <div className="mx-auto w-full max-w-[1600px] px-4">

                <HeroBanners onShopNowClick={(product) => {
                    handleAddToCart(product);
                    onNavigateToPayment();
                }} />


                <div className="mt-8">
                    <div className="mb-5 flex items-end justify-between">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-500">
                                Trending
                            </p>
                            <h2 className="text-2xl font-bold text-gray-900 mt-1">
                                Socially Approved
                            </h2>
                            <p className="text-sm text-gray-600 mt-1">
                                Real people. Real styles. Watch & shop instantly.
                            </p>
                        </div>

                        <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition">
                            View All →
                        </button>
                    </div>

                    {videoLoading ? (
                        <div className="border border-gray-200 bg-gray-50 p-8 shadow-sm">
                            <p className="text-gray-700 font-medium">Loading videos...</p>
                        </div>
                    ) : (
                        <VideoCarousel videos={videos} setVideos={setVideos} />
                    )}
                </div>


                <div id="product-tabs-section" className="mt-8 bg-[#f7f4ef] p-6">
                    <CategoryTabs activeTab={activeTab} setActiveTab={setActiveTab} />

                    <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-10">
                        {filteredProducts.map((p) => (
                            <ProductCard key={p.id} product={p} onOpen={setSelectedProduct} />
                        ))}
                    </div>
                </div>


            </div>


            {selectedProduct && (
                <ProductModal
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                    onAddToCart={() => handleAddToCart(selectedProduct)}
                    onBuyNow={() => {
                        handleAddToCart(selectedProduct);
                        setSelectedProduct(null);
                        onNavigateToPayment();
                    }}
                />
            )}

            <CartDrawer
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                cart={cart}
                setCart={setCart}
            />
        </>
    );
}
