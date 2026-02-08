import styles from "./AboutUs.module.css";

export const metadata = {
  title: "About Us | Beauty Parcel",
  description: "Your trusted partner in beauty delivery across Pakistan.",
};

export default function AboutUs() {
  return (
    <section className={styles['bp-about-section']}>
      <div className={styles['bp-about-container']}>
        
        <div className={styles['bp-info-column']}>
          <span className={styles['bp-tag']}>ABOUT BEAUTY PARCEL</span>
          <h2 className={styles['bp-heading']}>
            Your Trusted Partner in <span className={styles['text-red']}>Beauty Delivery</span>
          </h2>
          
          <p className={styles['bp-description']}>
            Beauty Parcel started with a simple vision: <strong>"Delivering Beauty for You."</strong> 
            We are more than just an online store; we are a bridge between world-class beauty brands and your doorstep.
          </p>
          
          <p className={styles['bp-description']}>
            With thousands of satisfied customers across Pakistan, our reputation is built on trust. 
            We source directly from authorized distributors to ensure that every parcel you receive 
            contains 100% original and fresh products.
          </p>

          <div className={styles['bp-feature-list']}>
            <div className={styles['bp-feature']}>
              <div className={styles['bp-icon-box']}>🚚</div>
              <div>
                <h4>Fastest Delivery</h4>
                <p>Reliable shipping across all major cities in Pakistan.</p>
              </div>
            </div>
            
            <div className={styles['bp-feature']}>
              <div className={styles['bp-icon-box']}>🛡️</div>
              <div>
                <h4>Authentic Guarantee</h4>
                <p>Every product is double-checked for 100% originality.</p>
              </div>
            </div>
          </div>
        </div>

        <div className={styles['bp-stats-column']}>
          <div className={styles['stats-card-main']}>
            <div className={styles['stat-box']}>
              <h3>75+</h3>
              <p>Partnered Brands</p>
            </div>
            <div className={styles['stat-box']}>
              <h3>24/7</h3>
              <p>Customer Support</p>
            </div>
            <div className={`${styles['stat-box']} ${styles['border-none']}`}>
              <h3>Rahim Yar Khan</h3>
              <p>Main Hub Office</p>
            </div>
          </div>

          <div className={styles['office-location']}>
            <p>📍 <strong>Headquarters:</strong> Plot #123, Beauty Street, Industrial Area, RYK.</p>
            <p>📞 <strong>Helpline:</strong> 021-3456789</p>
            <p>📧 <strong>Email:</strong> contact@beautyparcel.com</p>
          </div>
        </div>

      </div>
    </section>
  );
}