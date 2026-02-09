"use client";

import React from 'react';
import Link from 'next/link';
import styles from './Footer.module.css'; // Path sahi kar lena

function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles['inner-container']}>
                    
                    {/* 1. Information Links */}
                    <div className={styles['footer-info']}>
                        <h3>Information</h3>
                        <ul>
                            <li><Link href="/privacy-policy">Privacy Policy</Link></li>
                            <li><Link href="/refund-policy">Returns & Refund Policy</Link></li>
                            <li><Link href="/about">About us</Link></li>
                            <li><Link href="/contact">Contact us</Link></li>
                            <li><Link href="/terms">Terms of Service</Link></li>
                        </ul>
                    </div>

                    {/* 2. Newsletter & Socials */}
                    <div className={styles['footer-gmail']}>
                        <div>
                            <h3 className={styles.heading}>First to Know</h3>
                        </div>
                        <div className={styles.para}>
                            <p>Sign up to get the latest on Sale, Discounts and more.</p>
                        </div>
                        <div className={styles['email-address']}>
                            <div className={styles['input-site']}>
                                <input type="email" placeholder="Email-address" />
                                <Link href="https://beauty-parcel-backend.vercel.app/signup">
                                    <button type="button">Sign Up</button>
                                </Link>
                            </div>
                        </div>

                        {/* Social Icons (FontAwesome handle ho raha hai layout mein) */}
                        <div className={styles['social-icons']}>
                            <div className={styles['fb-icon']}> <i className="fab fa-facebook-f" /></div>
                            <div className={styles['insta-icon']}> <i className="fab fa-instagram" /></div>
                            <div className={styles['enve-icon']}> <i className="far fa-envelope" /></div>
                        </div>
                    </div>

                    <div className={styles.empty} />
                </div>

                {/* 3. Footer Bottom */}
                <div className={styles['footer-bottom']}>
                    <hr className={styles.hrLine} />
                    <div className={styles.credits}>
                        <p>&copy; 2026 Beauty Parcel. All Rights Reserved </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;