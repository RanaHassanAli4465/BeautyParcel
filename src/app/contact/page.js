"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from '../Home.module.css';

function ContactClient() {
    const [title, setTitle] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch('https://beauty-parcel-backend.vercel.app/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ title, message })
            });

            const data = await res.json();

            if (res.status === 401) {
                alert("Please login to send a message");
                router.push('/login');
            } else if (data.success) {
                alert("Message sent! ✅");
                setTitle('');
                setMessage('');
            } else {
                alert("❌ Something went wrong!");
            }
        } catch (err) {
            console.error(err);
            alert("Connection error!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles['product-main']}>
            <div className={styles['product-inner']} style={{ flexDirection: 'column', alignItems: 'center' }}>
                <h1 className={styles['pc-desc']} style={{ fontSize: '35px', marginBottom: '20px' }}>Contact Us</h1>
                
                <form className={styles['product--main-card']} 
                      onSubmit={handleSubmit} 
                      style={{ width: '100%', maxWidth: '500px', display: 'flex', flexDirection: 'column', gap: '15px', padding: '30px' }}>
                    
                    <label>Title</label>
                    <input 
                        type="text" 
                        placeholder="Message title" 
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required 
                        disabled={loading}
                        style={{ padding: '12px', borderRadius: '5px', border: '1px solid #ddd' }}
                    />

                    <label>Message</label>
                    <textarea 
                        placeholder="Your message" 
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                        disabled={loading}
                        style={{ padding: '12px', borderRadius: '5px', border: '1px solid #ddd', minHeight: '150px' }}
                    />
                    
                    <button 
                        type="submit" 
                        className={styles['pc-buy-btn']}
                        disabled={loading} 
                        style={{ opacity: loading ? 0.6 : 1, width: '100%' }}
                    >
                        {loading ? "Sending..." : "Send Message"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default ContactClient;