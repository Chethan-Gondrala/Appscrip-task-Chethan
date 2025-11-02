import Head from "next/head";
import Header from "../components/Header";
import Footer from "../components/Footer";
import styles from "../styles/Home.module.css";

export default function Shop() {
  return (
    <>
      <Head>
        <title>Shop | Chethan Shopy</title>
        <meta
          name="description"
          content="Browse our premium collection of products"
        />
      </Head>

      <div className={styles.container}>
        <Header />

        <main className={styles.main}>
          <div className={styles.topBar}>
            <h1 className={styles.mainHeading}>SHOP OUR COLLECTION</h1>
            <p className={styles.subHeading}>
              Explore our finest selection of handpicked products curated just
              for you.
            </p>
          </div>

          <section className={styles.shopSection}>
            <div className={styles.shopCard}>
              <h2>New Arrivals</h2>
              <p>Discover the latest additions to our collection</p>
              <button>EXPLORE</button>
            </div>

            <div className={styles.shopCard}>
              <h2>Best Sellers</h2>
              <p>Popular items loved by our customers</p>
              <button>EXPLORE</button>
            </div>

            <div className={styles.shopCard}>
              <h2>On Sale</h2>
              <p>Great deals and discounts available now</p>
              <button>EXPLORE</button>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
