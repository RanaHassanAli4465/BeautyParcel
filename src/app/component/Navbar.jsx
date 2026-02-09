"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Navbar.module.css";

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const dropdownRef = useRef(null);
    const baseURL = "https://beauty-parcel-backend.vercel.app/";

    const toggleDropdown = (e) => {
        e.stopPropagation();
        setIsOpen(!isOpen);
    };

    useEffect(() => {
        fetch(`${baseURL}/api/check-auth`, { credentials: 'include' })
            .then(res => res.json())
            .then(data => setIsLoggedIn(data.loggedIn))
            .catch(() => setIsLoggedIn(false));

        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        /* Maine yahan styles['header-main'] apply kar di hai */
        <header className={styles['header-main']}>
            <div className={styles['nav-container']}>
                <div className={styles['uppermain']}>
                    <div className={styles['nav-upper']}>
                        <div className={styles['nav-search']}>
                            <form>
                                <input type="search" className={styles['srch']} placeholder="Search..." required readOnly />
                                <button type="submit" disabled><i className="fa-solid fa-magnifying-glass"></i></button>
                            </form>
                        </div>
                        <div className={styles['nav-acc']}>
                            {!isLoggedIn ? (
                                <div><a href={`https://beauty-parcel-backend.vercel.app/login`}>Login</a></div>
                            ) : (
                                <div style={{color: 'green', fontWeight: 'bold'}}>Online</div>
                            )}
                            
                            <div><Link href="/cart">Cart&nbsp;<i className="fa-solid fa-cart-arrow-down"></i></Link></div>
                            
                            <div className={styles['account-dropdown']} ref={dropdownRef}>
                                <div className={styles['account-trigger']} onClick={toggleDropdown}>
                                    Account <i className={`fa-solid fa-chevron-down ${isOpen ? styles['rotate'] : ''}`}></i>
                                </div>
                                {isOpen && (
                                    <div className={styles['dropdown-content']}>
                                        <Link href="/orders" onClick={() => setIsOpen(false)}>Previous Purchase</Link>
                                        {isLoggedIn && (
                                            <a href={`${baseURL}/logout`}>Signout</a>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                
                <div className={styles['nav-lower']}>
                    <div className={styles['logo-container']}>
                       <div className={styles['logo-inner']}>
                            <Link href="/">
                                <div className={styles['logo']}>
                                    {/* Next.js Image component needs width/height */}
                                    <Image 
                                        className={styles['img']}
                                        src="/Logo.png" 
                                        alt="Beauty Parcel Logo" 
                                        width={300} 
                                        height={300} 
                                        priority 
                                    />
                                </div>
                            </Link>
                            <div className={styles['social-tags']}>
                                <div><a href="https://facebook.com" target="_blank" rel="noreferrer"><i className="fa-brands fa-facebook-f"></i></a></div>
                                <div><a href="https://instagram.com" target="_blank" rel="noreferrer"><i className="fa-brands fa-instagram"></i></a></div>
                                <div><a href="mailto:contact@beautyparcel.com" target="_blank" rel="noreferrer"><i className="fa-solid fa-envelope"></i></a></div>
                            </div>
                        </div>
                    </div>
                    {/* Maine yahan class change ki hai 'menu-container-nav' */}
                    <nav className={styles['menu-container-nav']}>
                        <div><Link href="/">Home</Link></div>
                        <div><Link href="/products">Products</Link></div>
                        <div><Link href="/about">About Us</Link></div>
                        <div className={styles['no-border']}><Link href="/contact">Contact</Link></div>
                    </nav>
                </div>
            </div>
        </header>
    );
}

export default Navbar;