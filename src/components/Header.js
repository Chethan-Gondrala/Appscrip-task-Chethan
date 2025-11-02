import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import styles from "../styles/Home.module.css";

export default function Header() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [wishlistCount, setWishlistCount] = useState(0);
  const [cartCount, setCartCount] = useState(0);

  // Update counts whenever page loads or changes
  useEffect(() => {
    updateCounts();

    // Listen for storage changes
    window.addEventListener("storage", updateCounts);
    return () => window.removeEventListener("storage", updateCounts);
  }, []);

  const updateCounts = () => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const cartTotal = cart.reduce((sum, item) => sum + item.quantity, 0);
    setWishlistCount(wishlist.length);
    setCartCount(cartTotal);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
    }
  };

  const goToWishlist = () => {
    router.push("/wishlist");
  };

  const goToCart = () => {
    router.push("/cart");
  };

  return (
    <header className={styles.header}>
      <div className={styles.headerTop}>
        <div className={styles.logo}>
          <img
            style={{ width: "10%", height: "auto" }}
            src="/chethan shopy logo.jpeg"
            alt="Chethan Shoppy Logo"
          />
          <span className={styles.logoText}>Chethan Shoppy</span>
        </div>

        <nav className={styles.nav}>
          <a href="/">HOME</a>
          <a href="/shop">SHOP</a>
          <a href="/skills">SKILLS</a>
          <a href="/stories">STORIES</a>
          <a href="/about">ABOUT</a>
          <a href="/contact">CONTACT US</a>
        </nav>

        <div className={styles.headerIcons}>
          <form className={styles.searchForm} onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
            />
            <button type="submit" className={styles.searchBtn}>
              🔍
            </button>
          </form>

          <button
            className={styles.iconBtn}
            onClick={goToWishlist}
            title="Go to Wishlist"
          >
            ❤
            {wishlistCount > 0 && (
              <span className={styles.badge}>{wishlistCount}</span>
            )}
          </button>

          <button
            className={styles.iconBtn}
            onClick={goToCart}
            title="Shopping Cart"
          >
            🛒
            {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
          </button>

          <a href="/profile" className={styles.iconBtn} title="Profile">
            👤
          </a>

          <select className={styles.langSelect}>
            <option>ENG</option>
            <option>HIN</option>
          </select>
        </div>
      </div>
    </header>
  );
}
