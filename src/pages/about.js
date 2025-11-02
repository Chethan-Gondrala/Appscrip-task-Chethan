import Head from "next/head";
import Header from "../components/Header";
import Footer from "../components/Footer";
import styles from "../styles/Home.module.css";

export default function About() {
  return (
    <>
      <Head>
        <title>About Us | Chethan Shopy</title>
        <meta
          name="description"
          content="Learn about Chethan Shopy - Our mission and values"
        />
      </Head>

      <div className={styles.container}>
        <Header />

        <main className={styles.main}>
          <div className={styles.topBar}>
            <h1 className={styles.mainHeading}>ABOUT CHETHAN SHOPY</h1>
            <p className={styles.subHeading}>
              Your trusted destination for premium products and exceptional
              service
            </p>
          </div>

          <section className={styles.aboutSection}>
            <div className={styles.aboutContent}>
              <h2>Our Mission</h2>
              <p>
                At Chethan Shopy, we believe in providing premium quality
                products with exceptional customer service. Our mission is to
                make shopping convenient, safe, and enjoyable for everyone.
              </p>

              <h2>Our Values</h2>
              <ul>
                <li>
                  <strong>Quality:</strong> We ensure every product meets our
                  high standards
                </li>
                <li>
                  <strong>Trust:</strong> Your confidence is our most valuable
                  asset
                </li>
                <li>
                  <strong>Innovation:</strong> We constantly improve our
                  services
                </li>
                <li>
                  <strong>Community:</strong> We value every customer
                  relationship
                </li>
              </ul>

              <h2>Why Choose Us?</h2>
              <p>
                With years of experience in e-commerce, we've built a reputation
                for reliability, quality products, and outstanding customer
                support. Join thousands of satisfied customers today!
              </p>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
