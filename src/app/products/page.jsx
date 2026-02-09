"use client";

import React, { useState, useEffect } from "react";
import { useCart } from "../component/CartContext";
import styles from "./products.module.css";

function Products() {
    const [product, setProduct] = useState(null);
    const [btnText, setBtnText] = useState("Add to Cart");
    const { addToCart } = useCart();
    const baseURL = "https://beauty-parcel-backend.vercel.app/";

    useEffect(() => {
        fetch(`${baseURL}/api/product/default`)
            .then(res => res.json())
            .then(data => {
                if (data && data.product) setProduct(data.product);
            })
            .catch(err => console.error("Fetch error:", err));
    }, []);
    const handleAddToCart = async (product) => {
        try {
            const response = await fetch('https://beauty-parcel-backend.vercel.app/api/check-auth', {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include' 
            });

            const data = await response.json();

            if (data.loggedIn) {
                addToCart(product);
                alert("Added to cart! 🛒");
            } else {
                alert("Please login first to shop! 😊");
                window.location.href = "https://beauty-parcel-backend.vercel.app/login";
            }
        } catch (error) {
            console.error("Auth error:", error);
            alert("Connection error! Please check if backend is running.");
        }
    };

    const productData = {
        _id: "apple-hair-color-101", 
        name: "Apple Hair Color Ammonia Free Natural Black 1000ml",
        price: 3000,
        image: "/img3.png" // Public folder path
    };
    if (!product) return <div className={styles.loading}>Loading...</div>;

    return (
        <div className={styles['product-page-container']}>
            <div className={styles['product-card-wrapper']}>
                <div className={styles['product--main-card']}>
                    
                    {/* 1. Floating Product Image */}
                    <div className={styles['pc-img']}>
                        <img 
                            src="/img3.png"
                            alt={product.name} 
                        />
                    </div>

                    {/* 2. Text Content */}
                    <div className={styles['pc-data']}>
                        <h1 className={styles['pc-desc']}>
                            {product.name}
                        </h1>
                        
                        <div className={styles['pc-price-line']}></div>
                        
                        <div className={styles['pc-price']}>
                            RS. {product.price}.00
                        </div>
                        
                        {/* 3. Add to Cart Button */}
                        <button 
                            className={styles['pc-buy-btn']} 
                            onClick={() => handleAddToCart(productData)}
                        >
                            {btnText}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Products;