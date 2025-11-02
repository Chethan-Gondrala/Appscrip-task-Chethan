import { useState, useEffect } from "react";
import styles from "../styles/Home.module.css";

export default function ProductCard({ product }) {
  const [isInWishlist, setIsInWishlist] = useState(false);

  // Check if product is in wishlist on mount
  useEffect(() => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
    const exists = wishlist.some((item) => item.id === product.id);
    setIsInWishlist(exists);
  }, [product.id]);

  const addToWishlist = () => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
    const exists = wishlist.some((item) => item.id === product.id);

    if (!exists) {
      wishlist.push(product);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      setIsInWishlist(true);
      alert(`${product.title} added to wishlist!`);
      window.dispatchEvent(new Event("storage"));
    } else {
      alert("Product already in wishlist!");
    }
  };

  const removeFromWishlist = () => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
    const filtered = wishlist.filter((item) => item.id !== product.id);
    localStorage.setItem("wishlist", JSON.stringify(filtered));
    setIsInWishlist(false);
    alert("Removed from wishlist!");
    window.dispatchEvent(new Event("storage"));
  };

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
      alert(`${product.title} quantity updated in cart!`);
    } else {
      cart.push({
        ...product,
        quantity: 1,
      });
      alert(`${product.title} added to cart!`);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("storage"));
  };

  return (
    <article className={styles.productCard}>
      <div className={styles.productImageWrapper}>
        <img
          src={product.image}
          alt={`${product.title} - premium quality product`}
          className={styles.productImage}
          loading="lazy"
        />
        {product.rating?.rate >= 4 && <span className={styles.badge}>NEW</span>}
      </div>

      <div className={styles.productInfo}>
        <h3 className={styles.productTitle}>{product.title}</h3>
        <p className={styles.productDescription}>
          {product.description.substring(0, 60)}...
        </p>
        <div className={styles.productFooter}>
          <span className={styles.productPrice}>${product.price}</span>
          <button
            className={styles.wishlistBtn}
            onClick={isInWishlist ? removeFromWishlist : addToWishlist}
            style={{ color: isInWishlist ? "red" : "gray" }}
          >
            {isInWishlist ? "❤️" : "🤍"}
          </button>
        </div>
        <button className={styles.addToCartBtn} onClick={addToCart}>
          ADD TO CART
        </button>
      </div>
    </article>
  );
}
