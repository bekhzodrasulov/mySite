import React, { useState, useEffect, useCallback } from "react";
import { Toaster, toast } from "react-hot-toast";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Work from "./components/Work";
import Menu from "./components/Menu";
import IntroSection from "./components/Introsection";
import CallStore from "./components/CallStore";
import Support from "./components/Support";
import Footer from "./components/Footer";
import CartButton from "./components/Buttoncart";

const App = () => {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem("cartItems");
    return saved ? JSON.parse(saved) : [];
  });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
    const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    document.title = totalCount > 0 ? `(${totalCount}) Food Delivery` : "Food Delivery";
  }, [cartItems]);

  const addToCart = useCallback((product, qty = 1) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [...prevItems, { ...product, quantity: qty }];
    });

    toast.success(`${product.name} добавлен!`, {
      icon: '🍔',
      style: { 
        borderRadius: '16px',
        background: '#333',
        color: '#fff',
      },
    });
  }, []);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const sectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <motion.div
        className="fixed-top shadow-sm"
        style={{ scaleX, height: "5px", background: "#4db6ac", transformOrigin: "0%", zIndex: 9999 }}
      />

      <Toaster position="bottom-right" reverseOrder={false} />

      <Header cartCount={totalItems} />

      <main>
        <Hero />
        
        {[IntroSection, Work, Menu, CallStore, Support].map((Component, index) => (
          <motion.section
            key={index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={sectionVariants}
          >
            {Component === Menu ? <Component onAdd={addToCart} /> : <Component />}
          </motion.section>
        ))}
      </main>

      <Footer />

      <AnimatePresence>
        {totalItems > 0 && (
          <motion.div
            initial={{ scale: 0, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0, y: 50 }}
            className="position-fixed bottom-0 end-0 m-4"
            style={{ zIndex: 1050 }}
          >
            <CartButton count={totalItems} total={totalPrice} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
