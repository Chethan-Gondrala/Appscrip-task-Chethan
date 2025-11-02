import styles from "../styles/Home.module.css";

export default function Footer() {
  const handleSocialClick = (platform) => {
    const urls = {
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
      facebook: "https://facebook.com",
    };
    window.open(urls[platform], "_blank");
  };

  const handlePageLink = (page) => {
    window.location.href = `/${page}`;
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.footerTop}>
        <div className={styles.footerNewsletter}>
          <h2>BE THE FIRST TO KNOW</h2>
          <p>Sign up for updates from Chethan Shoppy</p>
          <div className={styles.subscribeForm}>
            <input type="email" placeholder="Enter your e-mail..." required />
            <button onClick={() => alert("Thank you for subscribing!")}>
              SUBSCRIBE
            </button>
          </div>
        </div>

        <div className={styles.footerContact}>
          <h2>CONTACT US</h2>
          <p>
            <a href="tel:+918374803500">+91 8374803500</a>
          </p>
          <p>
            <a href="mailto:customercare@chethanshoppy.com">
              customercare@chethanshoppy.com
            </a>
          </p>
          <h2>CURRENCY</h2>
          <p>🇮🇳 Indian Rupee (₹)</p>
        </div>
      </div>

      <hr />

      <div className={styles.footerBottom}>
        <div className={styles.footerCol}>
          <h3>CHETHAN SHOPPY</h3>
          <ul>
            <li>
              <a href="/about">About Us</a>
            </li>
            <li>
              <a href="/stories">Stories</a>
            </li>
            <li>
              <a href="#artisans">Artisans</a>
            </li>
            <li>
              <a href="#boutiques">Boutiques</a>
            </li>
            <li>
              <a href="/contact">Contact Us</a>
            </li>
          </ul>
        </div>

        <div className={styles.footerCol}>
          <h3>QUICK LINKS</h3>
          <ul>
            <li>
              <a href="#orders">Orders & Shipping</a>
            </li>
            <li>
              <a href="#seller">Join/Login as a Seller</a>
            </li>
            <li>
              <a href="#payment">Payment & Pricing</a>
            </li>
            <li>
              <a href="#returns">Return & Refunds</a>
            </li>
            <li>
              <a href="#faqs">FAQs</a>
            </li>
          </ul>
        </div>

        <div className={styles.footerCol}>
          <h3>FOLLOW US</h3>
          <div className={styles.socialIcons}>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              title="Follow us on Instagram"
            >
              📷 Instagram
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              title="Follow us on LinkedIn"
            >
              💼 LinkedIn
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              title="Follow us on Facebook"
            >
              👍 Facebook
            </a>
          </div>

          <h3 style={{ marginTop: "20px" }}>WE ACCEPT</h3>
          <div className={styles.paymentIcons}>
            <span title="Visa">💳 Visa</span>
            <span title="Mastercard">💳 Mastercard</span>
            <span title="Google Pay">🔵 Google Pay</span>
            <span title="PhonePe">📱 PhonePe</span>
          </div>
        </div>
      </div>

      <div className={styles.footerCopyright}>
        <p>Copyright © 2025 Chethan Shoppy. All rights reserved.</p>
      </div>
    </footer>
  );
}
