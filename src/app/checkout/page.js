"use client";

import React, { useState, useEffect } from 'react';
import { useCart } from '../component/CartContext';
import { useRouter } from 'next/navigation';
import styles from '../Home.module.css';

function Checkout() {
    const { cartItems, clearCart } = useCart();
    const router = useRouter();
    const [userData, setUserData] = useState({ name: '', address: '', phone: '' });
    const [isLoaded, setIsLoaded] = useState(false);
    
    const baseURL = "https://beauty-parcel-backend.vercel.app/";

    // Hydration fix
    useEffect(() => {
        setIsLoaded(true);
    }, []);

    const totalBill = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);

    const handleOrder = async (e) => {
        e.preventDefault();
        
        const orderDetails = { ...userData, items: cartItems, totalBill };

        try {
            const res = await fetch(`${baseURL}/api/place-order`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify(orderDetails)
            });

            if (res.ok) {
                // WhatsApp Link Logic
                const itemsText = cartItems.map(i => `${i.name} (x${i.qty})`).join('%0A');
                const whatsappNumber = "+923197274980"; 
                const waMsg = `*New Order*%0A*Name:* ${userData.name}%0A*Address:* ${userData.address}%0A*Items:*%0A${itemsText}%0A*Total:* Rs. ${totalBill}`;
                
                window.open(`https://wa.me/${whatsappNumber}?text=${waMsg}`, '_blank');
                
                alert("Order Placed Successfully!");
                clearCart();
                router.push("/orders"); // Next.js navigation
            } else {
                alert("Failed to place order. Please make sure you are logged in.");
            }
        } catch (err) {
            console.error(err);
            alert("Connection Error!");
        }
    };

    if (!isLoaded) return <div className={styles.loadingText}>Loading...</div>;

    return (
        <div className={styles['product-main']}>
            <div className={styles['product-inner']} style={{ flexDirection: 'column' }}>
                <h1 className={styles['pc-desc']} style={{ fontSize: '35px' }}>Checkout Details</h1>
                
                <div style={{ display: 'flex', gap: '30px', width: '100%', marginTop: '20px' }}>
                    <form onSubmit={handleOrder} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <input 
                            type="text" 
                            placeholder="Full Name" 
                            required 
                            onChange={(e) => setUserData({...userData, name: e.target.value})} 
                            style={{ padding: '15px', borderRadius: '8px', border: '1px solid #ddd' }} 
                        />
                        <input 
                            type="text" 
                            placeholder="Shipping Address" 
                            required 
                            onChange={(e) => setUserData({...userData, address: e.target.value})} 
                            style={{ padding: '15px', borderRadius: '8px', border: '1px solid #ddd' }} 
                        />
                        <input 
                            type="number" 
                            placeholder="WhatsApp Phone Number" 
                            required 
                            onChange={(e) => setUserData({...userData, phone: e.target.value})} 
                            style={{ padding: '15px', borderRadius: '8px', border: '1px solid #ddd' }} 
                        />
                        
                        <button type="submit" className={styles['pc-buy-btn']} style={{ width: '100%', marginTop: '10px' }}>
                            Complete Checkout
                        </button>
                    </form>

                    <div className={styles['product--main-card']} style={{ flex: 0.8, padding: '20px' }}>
                        <h3 className={styles['pc-desc']} style={{fontSize: '20px'}}>Order Summary</h3>
                        {cartItems.map(item => (
                            <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', padding: '10px 0' }}>
                                <span>{item.name} (x{item.qty})</span>
                                <b>Rs. {item.price * item.qty}</b>
                            </div>
                        ))}
                        <h2 style={{ textAlign: 'right', marginTop: '20px' }}>Total: Rs. {totalBill}</h2>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Checkout;