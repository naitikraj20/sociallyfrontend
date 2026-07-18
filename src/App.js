import React, { useState } from "react";
import Home from "./Main/Home";
import PaymentPage from "./components/paymentPage";

export default function App() {
  const [view, setView] = useState("home"); // "home" or "payment"
  const [cart, setCart] = useState([]);

  return (
    <div className="min-h-screen bg-white">
      {view === "home" ? (
        <Home
          cart={cart}
          setCart={setCart}
          onNavigateToPayment={() => setView("payment")}
        />
      ) : (
        <PaymentPage
          cart={cart}
          setCart={setCart}
          onBack={() => setView("home")}
        />
      )}
    </div>
  );
}
