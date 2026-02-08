"use client"; // Next.js mein Context hamesha Client Component hota hai

import React, { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    // 1. Initial State: Next.js SSR error se bachne ke liye khali array rakhein
    const [cartItems, setCartItems] = useState([]);
    const [isLoaded, setIsLoaded] = useState(false); // Ye check karne ke liye ke data load ho gaya

    // 2. Client-side par localStorage se data load karein
    useEffect(() => {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            try {
                setCartItems(JSON.parse(savedCart));
            } catch (error) {
                console.error("Cart loading error:", error);
            }
        }
        setIsLoaded(true); // Data load ho gaya
    }, []);

    // 3. Jab bhi cartItems change hon, unhe localStorage mein save karo (Sirf client side par)
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem('cart', JSON.stringify(cartItems));
        }
    }, [cartItems, isLoaded]);

    const addToCart = (product) => {
        if (!product || !product._id) {
            console.error("Product data incomplete hai!");
            return;
        }

        setCartItems((prevItems) => {
            const exists = prevItems.find((x) => x._id === product._id);
            if (exists) {
                return prevItems.map((x) =>
                    x._id === product._id ? { ...exists, qty: exists.qty + 1 } : x
                );
            }
            return [...prevItems, { ...product, qty: 1 }];
        });
    };

    const removeFromCart = (id) => {
        setCartItems((prevItems) => prevItems.filter((x) => x._id !== id));
    };

    const clearCart = () => {
        setCartItems([]);
    };

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);