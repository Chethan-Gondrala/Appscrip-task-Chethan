import ProductCard from "./ProductCard";
import styles from "../styles/Home.module.css";

export default function ProductGrid({ products }) {
  return (
    <div className={styles.productGrid}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
