"use client";

import React, { useEffect, useState } from 'react';
import { useCart } from '../component/CartContext'; 
import Link from 'next/link';
import Image from 'next/image';
import styles from '../Home.module.css'; 

function Cart() {
    const { cartItems, removeFromCart } = useCart();
    const [isLoaded, setIsLoaded] = useState(false);
    const baseURL = "https://beauty-parcel-backend.vercel.app/";

    useEffect(() => {
        setIsLoaded(true);
    }, []);

    const totalBill = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);

    if (!isLoaded) return <div className={styles.loadingText}>Loading Cart...</div>;

    return (
        <div className={styles['product-main']}>
            <div className={styles['product-inner']} style={{ flexDirection: 'column' }}>
                <h1 className={styles['pc-desc']} style={{ fontSize: '40px', marginBottom: '30px', textAlign: 'center' }}>
                    Your Shopping Cart
                </h1>

                {cartItems.length === 0 ? (
                    <div className={styles['product--main-card']} style={{ width: '100%', padding: '50px' }}>
                        <div className={styles['pc-desc']} style={{ textAlign: 'center' }}>
                            <span>No Items in Cart!</span>
                        </div>
                        <Link href="/products" className={styles.shopLink}>
                            Go Shopping
                        </Link>
                    </div>
                ) : (
                    <div className={styles['card-container']} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {cartItems.map((item) => (
                            <div key={item._id} className={styles['product--main-card']} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                    <div className={styles['pc-img']} style={{ width: '100px', height: '100px', margin: '0', position: 'relative' }}>
                                        {/* Next.js Optimized Image */}
                                        <Image 
                                            src="/img3.png" 
                                            alt={item.name} 
                                            fill
                                            sizes="100px"
                                            style={{ objectFit: 'contain' }}
                                            unoptimized={true}
                                        />
                                    </div>
                                    <div>
                                        <div className={styles['pc-desc']} style={{ fontSize: '20px' }}>
                                            {item.name} <b style={{ color: 'red' }}>(x{item.qty})</b>
                                        </div>
                                        <div className={styles['pc-price']} style={{ border: 'none', padding: '0' }}>
                                            Rs. {item.price * item.qty}
                                        </div>
                                    </div>
                                </div>
                                <button
                                    className={styles['pc-buy-btn']}
                                    style={{ width: '120px', backgroundColor: 'transparent', color: 'red', border: '1px solid red' }}
                                    onClick={() => removeFromCart(item._id)}
                                >
                                    Remove
                                </button>
                            </div>
                        ))}

                        {/* Order Summary */}
                        <div className={styles['product--main-card']} style={{ width: '100%', marginTop: '20px', textAlign: 'right', padding: '30px' }}>
                            <div className={styles['pc-desc']} style={{ fontSize: '30px' }}>
                                Total Bill: Rs. {totalBill}
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
                                <Link href="/checkout" className={styles['pc-buy-btn']} style={{ width: '300px', textAlign: 'center', textDecoration: 'none', lineHeight: '1.5' }}>
                                    Confirm Order
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Cart;