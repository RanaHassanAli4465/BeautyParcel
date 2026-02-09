"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { useCart } from "./component/CartContext"; // Path check karlein apne project ke mutabiq
import styles from "./Home.module.css";

export default function Home() {
    const { addToCart } = useCart();

    // 1. URL Alert Logic
    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('alreadyLoggedIn') === 'true') {
            alert("Already Logged In! Please Signout to Login Again.");
            // Next.js mein URL clean up
            window.history.replaceState({}, document.title, window.location.pathname);
        }
    }, []);

    // 2. Add to Cart Logic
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

    return (
        <>
            {/* Section 1 */}
            <div className={styles['product-main']}>
                <div className={styles['product-inner']}>
                    <div className={`${styles['product-data']} ${styles['left']}`}>
                        <div className={styles['product-card']}>
                            <div className={styles['product--main-card']}>
                                <div className={styles['pc-img']}>
                                    <Image src="/img3.png" alt="Product" width={250} height={250} />
                                </div>
                                <div className={styles['pc-data']}>
                                    <div className={styles['pc-desc']}>
                                        <span>{productData.name}</span>
                                    </div>
                                    <div className={styles['pc-price']}>Rs. {productData.price}.00</div>
                                    <button 
                                        className={styles['pc-buy-btn']} 
                                        onClick={() => handleAddToCart(productData)}
                                    >
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={`${styles['product-img']} ${styles['right']}`}>
                        <Image src="/img1.png" alt="Banner 1" width={600} height={400} className={styles.right} />
                    </div>
                </div>
            </div>

            {/* Section 2 */}
            <div className={styles['product-main']}>
                <div className={styles['product-inner']}>
                    <div className={`${styles['product-img']} ${styles['left']}`}>
                        <Image src="/img2.png" alt="Banner 2" width={600} height={400} className={styles.left} />
                    </div>
                    <div className={`${styles['product-data']} ${styles['right']}`}>
                        <div className={styles['product-card']}>
                            <div className={styles['product--main-card']}>
                                <div className={styles['pc-img']}>
                                    <Image src="/img3.png" alt="Product" width={250} height={250} />
                                </div>
                                <div className={styles['pc-data']}>
                                    <div className={styles['pc-desc']}>
                                        <span>{productData.name}</span>
                                    </div>
                                    <div className={styles['pc-price']}>Rs. {productData.price}.00</div>
                                    <button 
                                        className={styles['pc-buy-btn']} 
                                        onClick={() => handleAddToCart(productData)}
                                    >
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}