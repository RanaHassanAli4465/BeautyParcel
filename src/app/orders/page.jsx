"use client";

import React, { useEffect, useState } from 'react';
import styles from '../Home.module.css'; // Path check karlein

function Orders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isLoaded, setIsLoaded] = useState(false); // Hydration fix
    const baseURL = "https://beauty-parcel-backend.vercel.app/";

    useEffect(() => {
        setIsLoaded(true);
        fetch(`${baseURL}/api/my-orders`, { credentials: 'include' })
            .then(res => res.json())
            .then(data => {
                // Check agar data array hai (backend safety)
                setOrders(Array.isArray(data) ? data : []);
                setLoading(false);
            })
            .catch(err => {
                console.error("Fetch error:", err);
                setLoading(false);
            });
    }, []);

    // Hydration mismatch se bachne ke liye
    if (!isLoaded) return null;

    if (loading) {
        return (
            <div className={styles['pc-desc']} style={{ textAlign: 'center', marginTop: '100px' }}>
                Loading your history...
            </div>
        );
    }

    return (
        <div className={styles['product-main']}>
            <div className={styles['product-inner']} style={{ flexDirection: 'column', alignItems: 'center' }}>
                <h1 className={styles['pc-desc']} style={{ fontSize: '35px', marginBottom: '30px' }}>
                    Order History
                </h1>
                
                {orders.length === 0 ? (
                    <div className={styles['product--main-card']} style={{ padding: '40px', textAlign: 'center' }}>
                        <p>You haven't ordered anything yet!</p>
                    </div>
                ) : (
                    <div style={{ width: '90%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {orders.map(order => (
                            <div key={order._id} className={styles['product--main-card']} style={{ width: '100%', padding: '20px', display: 'block' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
                                    <span>
                                        <b>Order ID:</b> {order._id.slice(-6).toUpperCase()}
                                    </span>
                                    <span>
                                        <b>Date:</b> {new Date(order.date).toLocaleDateString()}
                                    </span>
                                </div>

                                <div style={{ marginTop: '15px' }}>
                                    {order.items && order.items.map((item, idx) => (
                                        <p key={idx} style={{ margin: '5px 0' }}>
                                            {item.name} <b style={{ color: 'red' }}>(x{item.qty})</b>
                                        </p>
                                    ))}
                                </div>

                                <div className={styles['pc-price']} style={{ marginTop: '15px', textAlign: 'right', fontSize: '20px', border: 'none', padding: 0 }}>
                                    Total: Rs. {order.totalBill}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Orders;