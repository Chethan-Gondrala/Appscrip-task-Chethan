import Head from "next/head";
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Header from "../components/Header";
import Footer from "../components/Footer";
import styles from "../styles/Home.module.css";

export default function Cart() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get cart from localStorage
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
    setLoading(false);
  }, []);

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    const updated = cartItems.map((item) =>
      item.id === productId ? { ...item, quantity } : item
    );
    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const removeFromCart = (productId) => {
    const updated = cartItems.filter((item) => item.id !== productId);
    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const clearCart = () => {
    if (confirm("Are you sure you want to clear the cart?")) {
      setCartItems([]);
      localStorage.setItem("cart", JSON.stringify([]));
    }
  };

  // Calculate totals
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <>
      <Head>
        <title>Shopping Cart | Chethan Shoppy</title>
        <meta
          name="description"
          content="Review your shopping cart and proceed to checkout"
        />
      </Head>

      <div className={styles.container}>
        <Header />

        <main className={styles.main}>
          <div className={styles.topBar}>
            <h1 className={styles.mainHeading}>SHOPPING CART</h1>
            <p className={styles.subHeading}>
              {cartItems.length > 0
                ? `You have ${cartItems.length} item(s) in your cart`
                : "Your cart is empty"}
            </p>
          </div>

          {cartItems.length > 0 ? (
            <div className={styles.cartWrapper}>
              <div className={styles.cartItems}>
                <div className={styles.cartHeader}>
                  <span className={styles.colProduct}>PRODUCT</span>
                  <span className={styles.colPrice}>PRICE</span>
                  <span className={styles.colQty}>QUANTITY</span>
                  <span className={styles.colTotal}>TOTAL</span>
                  <span className={styles.colAction}>ACTION</span>
                </div>

                {cartItems.map((item) => (
                  <div key={item.id} className={styles.cartItem}>
                    <div className={styles.colProduct}>
                      <img src={item.image} alt={item.title} />
                      <div>
                        <h4>{item.title}</h4>
                        <p className={styles.productId}>ID: {item.id}</p>
                      </div>
                    </div>

                    <div className={styles.colPrice}>
                      ${item.price.toFixed(2)}
                    </div>

                    <div className={styles.colQty}>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className={styles.qtyBtn}
                      >
                        −
                      </button>
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) =>
                          updateQuantity(item.id, parseInt(e.target.value) || 1)
                        }
                        min="1"
                        className={styles.qtyInput}
                      />
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className={styles.qtyBtn}
                      >
                        +
                      </button>
                    </div>

                    <div className={styles.colTotal}>
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>

                    <div className={styles.colAction}>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className={styles.removeBtn}
                        title="Remove from cart"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.cartSummary}>
                <h2>ORDER SUMMARY</h2>

                <div className={styles.summaryRow}>
                  <span>Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>

                <div className={styles.summaryRow}>
                  <span>Tax (10%):</span>
                  <span>${tax.toFixed(2)}</span>
                </div>

                <div className={styles.summaryRow}>
                  <span>Shipping:</span>
                  <span>FREE</span>
                </div>

                <hr />

                <div className={styles.summaryRow + " " + styles.total}>
                  <span>TOTAL:</span>
                  <span>${total.toFixed(2)}</span>
                </div>

                <button className={styles.checkoutBtn}>
                  PROCEED TO CHECKOUT
                </button>

                <button
                  className={styles.continueShopping}
                  onClick={() => router.push("/")}
                >
                  CONTINUE SHOPPING
                </button>

                <button className={styles.clearCartBtn} onClick={clearCart}>
                  CLEAR CART
                </button>
              </div>
            </div>
          ) : (
            <div className={styles.emptyCart}>
              <div className={styles.emptyCartContent}>
                <p className={styles.emptyCartIcon}>🛒</p>
                <p className={styles.emptyCartText}>Your cart is empty</p>
                <p className={styles.emptyCartSubtext}>
                  Add some products to get started!
                </p>
                <a href="/" className={styles.continueShoppingBtn}>
                  START SHOPPING
                </a>
              </div>
            </div>
          )}
        </main>

        <Footer />
      </div>
    </>
  );
}
