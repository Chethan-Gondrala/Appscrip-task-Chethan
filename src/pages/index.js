import Head from "next/head";
import { useState, useMemo } from "react";
import Header from "../components/Header";
import Filters from "../components/Filters";
import ProductGrid from "../components/ProductGrid";
import Footer from "../components/Footer";
import styles from "../styles/Home.module.css";

export default function Home({ products }) {
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [showFilters, setShowFilters] = useState(true);
  const [sortBy, setSortBy] = useState("recommended");

  // Filter by category
  const handleFilter = (category) => {
    if (category === "all") {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter((p) => p.category === category);
      setFilteredProducts(filtered);
    }
  };

  // Sort products based on selected option
  const sortedProducts = useMemo(() => {
    let sorted = [...filteredProducts];

    switch (sortBy) {
      case "recommended":
        // Default order from API
        sorted = filteredProducts;
        break;

      case "newest":
        // Sort by product ID descending (newer products have higher IDs)
        sorted.sort((a, b) => b.id - a.id);
        break;

      case "popular":
        // Sort by rating descending
        sorted.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
        break;

      case "price-high-to-low":
        // Sort by price descending
        sorted.sort((a, b) => b.price - a.price);
        break;

      case "price-low-to-high":
        // Sort by price ascending
        sorted.sort((a, b) => a.price - b.price);
        break;

      default:
        break;
    }

    return sorted;
  }, [filteredProducts, sortBy]);

  return (
    <>
      <Head>
        <title>Product Listing Page | Premium Shopping Experience</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="Browse our curated collection of premium products"
        />
      </Head>

      <div className={styles.container}>
        <Header />

        <main className={styles.main}>
          <div className={styles.topBar}>
            <h1 className={styles.mainHeading}>DISCOVER OUR PRODUCTS</h1>
            <p className={styles.subHeading}>
              Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus
              scelerisque. Dolor integer scelerisque nibh amet mi ut elementum
              dolor.
            </p>
          </div>

          <div className={styles.controls}>
            <button
              className={styles.filterToggle}
              onClick={() => setShowFilters(!showFilters)}
            >
              {showFilters ? "HIDE FILTERS" : "SHOW FILTERS"}
            </button>

            <div className={styles.sortContainer}>
              <label htmlFor="sortSelect">SORT BY: </label>
              <select
                id="sortSelect"
                className={styles.sortDropdown}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="recommended">RECOMMENDED</option>
                <option value="newest">NEWEST FIRST</option>
                <option value="popular">POPULAR</option>
                <option value="price-high-to-low">PRICE: HIGH TO LOW</option>
                <option value="price-low-to-high">PRICE: LOW TO HIGH</option>
              </select>
            </div>

            <div className={styles.resultCount}>
              Showing {sortedProducts.length} products
            </div>
          </div>

          <div className={styles.content}>
            {showFilters && (
              <aside className={styles.sidebar}>
                <Filters onFilter={handleFilter} products={products} />
              </aside>
            )}

            <section className={styles.productsSection}>
              <ProductGrid products={sortedProducts} />
            </section>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}

// Server-Side Rendering (SSR)
export async function getServerSideProps() {
  try {
    const res = await fetch("https://fakestoreapi.com/products");
    const products = await res.json();

    return {
      props: {
        products,
      },
    };
  } catch (error) {
    return {
      props: {
        products: [],
      },
    };
  }
}
