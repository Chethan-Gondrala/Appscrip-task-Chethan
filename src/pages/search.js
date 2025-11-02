import Head from "next/head";
import { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import styles from "../styles/Home.module.css";
import { useRouter } from "next/router";

export default function Search() {
  const router = useRouter();
  const { q } = router.query;
  const [searchResults, setSearchResults] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch all products
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setAllProducts(data);

        // Filter based on search query
        if (q) {
          const filtered = data.filter(
            (product) =>
              product.title.toLowerCase().includes(q.toLowerCase()) ||
              product.description.toLowerCase().includes(q.toLowerCase())
          );
          setSearchResults(filtered);
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
        setLoading(false);
      });
  }, [q]);

  return (
    <>
      <Head>
        <title>Search Results | Chethan Shoppy</title>
        <meta name="description" content={`Search results for: ${q}`} />
      </Head>

      <div className={styles.container}>
        <Header />

        <main className={styles.main}>
          <div className={styles.topBar}>
            <h1 className={styles.mainHeading}>SEARCH RESULTS</h1>
            <p className={styles.subHeading}>
              {loading
                ? "Loading..."
                : `Found ${searchResults.length} result(s) for "${q}"`}
            </p>
          </div>

          {loading ? (
            <p>Loading search results...</p>
          ) : searchResults.length > 0 ? (
            <div className={styles.productGrid}>
              {searchResults.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className={styles.noResults}>
              <p>No products found for "{q}"</p>
              <a href="/" className={styles.continueShoppingBtn}>
                BROWSE ALL PRODUCTS
              </a>
            </div>
          )}
        </main>

        <Footer />
      </div>
    </>
  );
}
