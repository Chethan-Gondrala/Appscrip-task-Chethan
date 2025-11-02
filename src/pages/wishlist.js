import Head from "next/head";
import { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import styles from "../styles/Home.module.css";

export default function Wishlist() {
  const [wishlistItems, setWishlistItems] = useState([]);

  useEffect(() => {
    // Get wishlist from localStorage
    const savedWishlist = localStorage.getItem("wishlist");
    if (savedWishlist) {
      setWishlistItems(JSON.parse(savedWishlist));
    }
  }, []);

  const removeFromWishlist = (productId) => {
    const updated = wishlistItems.filter((item) => item.id !== productId);
    setWishlistItems(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  const addToCart = (product) => {
    alert(`${product.title} added to cart!`);
  };

  return (
    <>
      <Head>
        <title>My Wishlist | Chethan Shoppy</title>
        <meta name="description" content="View your saved wishlist items" />
      </Head>

      <div className={styles.container}>
        <Header />

        <main className={styles.main}>
          <div className={styles.topBar}>
            <h1 className={styles.mainHeading}>MY WISHLIST</h1>
            <p className={styles.subHeading}>
              {wishlistItems.length > 0
                ? `You have ${wishlistItems.length} item(s) in your wishlist`
                : "Your wishlist is empty"}
            </p>
          </div>

          {wishlistItems.length > 0 ? (
            <div className={styles.wishlistGrid}>
              {wishlistItems.map((item) => (
                <div key={item.id} className={styles.wishlistCard}>
                  <div className={styles.wishlistImage}>
                    <img src={item.image} alt={item.title} />
                  </div>
                  <div className={styles.wishlistInfo}>
                    <h3>{item.title}</h3>
                    <p className={styles.price}>${item.price}</p>
                    <div className={styles.wishlistActions}>
                      <button
                        className={styles.addCartBtn}
                        onClick={() => addToCart(item)}
                      >
                        ADD TO CART
                      </button>
                      <button
                        className={styles.removeBtn}
                        onClick={() => removeFromWishlist(item.id)}
                      >
                        REMOVE
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.emptyWishlist}>
              <p>No items in your wishlist yet.</p>
              <a href="/" className={styles.continueShoppingBtn}>
                CONTINUE SHOPPING
              </a>
            </div>
          )}
        </main>

        <Footer />
      </div>
    </>
  );
}
