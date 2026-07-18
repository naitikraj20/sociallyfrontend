import React, { useState } from "react";
import { ArrowLeft, CreditCard, ShieldCheck, CheckCircle2, Loader2, Landmark, QrCode, Plus, Minus, Trash2 } from "lucide-react";

export default function PaymentPage({ cart, setCart, onBack }) {
  const [activeMethod, setActiveMethod] = useState("card"); // "card", "upi", "netbanking"
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
    upiId: "",
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setIsProcessing(true);
    // Simulate payment gateway delay
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      setCart([]); // Clear cart on success
    }, 2500);
  };

  const updateQuantity = (productId, delta) => {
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
  };

  const removeItem = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-xl text-center flex flex-col items-center">
          <div className="relative mb-6">
            <div className="absolute inset-0 bg-green-100 rounded-full scale-150 animate-ping opacity-25" />
            <CheckCircle2 size={72} className="text-green-500 relative z-10 animate-bounce" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Payment Successful!</h2>
          <p className="text-sm text-gray-500 mt-2">
            Thank you for your order. We have sent a confirmation email with details to{" "}
            <span className="font-semibold text-gray-700">{formData.email || "your email"}</span>.
          </p>
          <button
            onClick={onBack}
            className="w-full mt-8 rounded-2xl bg-black py-4 font-semibold text-white hover:bg-gray-800 transition"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/50 p-4 sm:p-6 md:p-10">
      <div className="mx-auto max-w-6xl">
        {/* Back navigation */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-gray-900 mb-8 transition group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition" />
          Back to Store
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Checkout Forms (Left) */}
          <div className="lg:col-span-7 space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Shipping Address Card */}
              <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xs">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Shipping Details</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Jane Doe"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="jane@example.com"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                      Delivery Address
                    </label>
                    <input
                      required
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="123 Main St, Apartment 4B"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                        City
                      </label>
                      <input
                        required
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        placeholder="Mumbai"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                        Postal Code
                      </label>
                      <input
                        required
                        type="text"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleInputChange}
                        placeholder="400001"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Methods Card */}
              <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xs">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Payment Method</h3>
                
                {/* Method Selector Tabs */}
                <div className="grid grid-cols-3 gap-2 p-1 bg-gray-50 rounded-2xl mb-6">
                  <button
                    type="button"
                    onClick={() => setActiveMethod("card")}
                    className={`flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-xs transition ${
                      activeMethod === "card"
                        ? "bg-white text-black shadow-xs border border-gray-100"
                        : "text-gray-500 hover:text-gray-900"
                    }`}
                  >
                    <CreditCard size={16} />
                    Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveMethod("upi")}
                    className={`flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-xs transition ${
                      activeMethod === "upi"
                        ? "bg-white text-black shadow-xs border border-gray-100"
                        : "text-gray-500 hover:text-gray-900"
                    }`}
                  >
                    <QrCode size={16} />
                    UPI
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveMethod("netbanking")}
                    className={`flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-xs transition ${
                      activeMethod === "netbanking"
                        ? "bg-white text-black shadow-xs border border-gray-100"
                        : "text-gray-500 hover:text-gray-900"
                    }`}
                  >
                    <Landmark size={16} />
                    Netbanking
                  </button>
                </div>

                {/* Tab Contents */}
                {activeMethod === "card" && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                        Card Number
                      </label>
                      <input
                        required={activeMethod === "card"}
                        type="text"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        placeholder="4111 2222 3333 4444"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                        Cardholder Name
                      </label>
                      <input
                        required={activeMethod === "card"}
                        type="text"
                        name="cardName"
                        value={formData.cardName}
                        onChange={handleInputChange}
                        placeholder="Jane Doe"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                          Expiration Date
                        </label>
                        <input
                          required={activeMethod === "card"}
                          type="text"
                          name="expiry"
                          value={formData.expiry}
                          onChange={handleInputChange}
                          placeholder="MM/YY"
                          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                          CVV
                        </label>
                        <input
                          required={activeMethod === "card"}
                          type="text"
                          name="cvv"
                          value={formData.cvv}
                          onChange={handleInputChange}
                          placeholder="123"
                          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {activeMethod === "upi" && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                        UPI ID / VPA
                      </label>
                      <input
                        required={activeMethod === "upi"}
                        type="text"
                        name="upiId"
                        value={formData.upiId}
                        onChange={handleInputChange}
                        placeholder="janedoe@okaxis"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
                      />
                    </div>
                    <p className="text-xs text-gray-400">
                      We will send a payment request to your UPI app. Please open it to complete the payment.
                    </p>
                  </div>
                )}

                {activeMethod === "netbanking" && (
                  <div className="space-y-4">
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                      Select Your Bank
                    </label>
                    <select
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 bg-white focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
                    >
                      <option>SBI (State Bank of India)</option>
                      <option>HDFC Bank</option>
                      <option>ICICI Bank</option>
                      <option>Axis Bank</option>
                      <option>Kotak Mahindra Bank</option>
                    </select>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isProcessing || cart.length === 0}
                className="w-full flex items-center justify-center gap-2 rounded-2xl bg-black py-4 font-semibold text-white hover:bg-gray-800 transition disabled:bg-gray-400 cursor-pointer"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="animate-spin" size={18} />
                    Processing Payment...
                  </>
                ) : (
                  <>
                    <ShieldCheck size={18} />
                    Pay ₹{subtotal} Securely
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Order Summary (Right) */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xs sticky top-24 space-y-6">
              <h3 className="text-lg font-bold text-gray-900">Order Summary</h3>

              {/* Items List */}
              <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1 no-scrollbar">
                {cart.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-sm text-gray-500">Your cart is empty.</p>
                    <button
                      type="button"
                      onClick={onBack}
                      className="mt-2 text-xs font-semibold text-indigo-600 hover:text-indigo-800 underline"
                    >
                      Go back to select items
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="flex gap-4 items-center border border-gray-100 p-3 rounded-2xl hover:shadow-xs transition">
                      <div className="h-16 w-12 rounded-xl overflow-hidden bg-gray-50 border border-gray-100 shrink-0">
                        <img src={item.images?.[0]} alt={item.title} className="h-full w-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-gray-900 truncate">{item.title}</h4>
                        <p className="text-xs text-gray-500">{item.category}</p>
                        
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-gray-50 p-0.5 w-max mt-2">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, -1)}
                            className="rounded-md p-0.5 text-gray-600 hover:bg-white transition"
                          >
                            <Minus size={10} />
                          </button>
                          <span className="w-4 text-center text-[10px] font-semibold text-gray-800">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, 1)}
                            className="rounded-md p-0.5 text-gray-600 hover:bg-white transition"
                          >
                            <Plus size={10} />
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="text-gray-400 hover:text-red-500 p-1 rounded-lg hover:bg-red-50 transition"
                        >
                          <Trash2 size={14} />
                        </button>
                        <span className="text-sm font-bold text-gray-900">₹{item.price * item.quantity}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Calculations */}
              <div className="border-t border-gray-100 pt-4 space-y-2">
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Shipping</span>
                  <span className="text-green-600 font-medium">FREE</span>
                </div>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Tax (GST)</span>
                  <span>₹0</span>
                </div>
                <div className="border-t border-gray-200/60 pt-4 flex justify-between text-base font-bold text-gray-900">
                  <span>Grand Total</span>
                  <span>₹{subtotal}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
