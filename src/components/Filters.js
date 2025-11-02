import { useState } from "react";
import styles from "../styles/Home.module.css";

export default function Filters({ onFilter, products }) {
  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <div className={styles.filters}>
      <div className={styles.filterSection}>
        <input type="checkbox" id="customizable" />
        <label htmlFor="customizable">CUSTOMIZABLE</label>
      </div>

      <hr />

      <details open className={styles.filterGroup}>
        <summary>
          <h2>IDEAL FOR</h2>
        </summary>
        <p className={styles.allLink} onClick={() => onFilter("all")}>
          All
        </p>
        <div className={styles.filterOptions}>
          {categories.map((cat) => (
            <div key={cat} className={styles.filterOption}>
              <input type="checkbox" id={cat} onChange={() => onFilter(cat)} />
              <label htmlFor={cat}>{cat.toUpperCase()}</label>
            </div>
          ))}
        </div>
      </details>

      <hr />

      <details className={styles.filterGroup}>
        <summary>
          <h2>OCCASION</h2>
        </summary>
        <p className={styles.allLink}>All</p>
      </details>

      <hr />

      <details className={styles.filterGroup}>
        <summary>
          <h2>WORK</h2>
        </summary>
        <p className={styles.allLink}>All</p>
      </details>

      <hr />

      <details className={styles.filterGroup}>
        <summary>
          <h2>FABRIC</h2>
        </summary>
        <p className={styles.allLink}>All</p>
      </details>

      <hr />

      <details className={styles.filterGroup}>
        <summary>
          <h2>SEGMENT</h2>
        </summary>
        <p className={styles.allLink}>All</p>
      </details>

      <hr />

      <details className={styles.filterGroup}>
        <summary>
          <h2>SUITABLE FOR</h2>
        </summary>
        <p className={styles.allLink}>All</p>
      </details>

      <hr />

      <details className={styles.filterGroup}>
        <summary>
          <h2>RAW MATERIALS</h2>
        </summary>
        <p className={styles.allLink}>All</p>
      </details>

      <hr />

      <details className={styles.filterGroup}>
        <summary>
          <h2>PATTERN</h2>
        </summary>
        <p className={styles.allLink}>All</p>
      </details>
    </div>
  );
}
