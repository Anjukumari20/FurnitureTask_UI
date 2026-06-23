"use client";

import { useState } from "react";
import styles from "./ProductTabs.module.css";

export default function ProductTabs({ product }) {
  const [tab, setTab] = useState("description");

  return (
    <div className={styles.wrap}>
      <div className={styles.tabHeader}>
        <button className={tab === "description" ? styles.activeTab : styles.tab} onClick={() => setTab("description")}>
          Description
        </button>
        <button className={tab === "specs" ? styles.activeTab : styles.tab} onClick={() => setTab("specs")}>
          Specifications
        </button>
        <button className={tab === "features" ? styles.activeTab : styles.tab} onClick={() => setTab("features")}>
          Features
        </button>
      </div>

      <div className={styles.content}>
        {tab === "description" && <p>{product.description || "No description available."}</p>}

        {tab === "specs" && (
          <table>
            <tbody>
              <tr>
                <td>Material</td>
                <td>{product.specifications?.material || "—"}</td>
              </tr>
              <tr>
                <td>Color</td>
                <td>{product.specifications?.color || "—"}</td>
              </tr>
              <tr>
                <td>Dimensions</td>
                <td>{product.specifications?.dimensions || "—"}</td>
              </tr>
              <tr>
                <td>Weight</td>
                <td>{product.specifications?.weight || "—"}</td>
              </tr>
              <tr>
                <td>SKU</td>
                <td>{product.sku}</td>
              </tr>
              <tr>
                <td>Supplier</td>
                <td>{product.supplier}</td>
              </tr>
            </tbody>
          </table>
        )}

        {tab === "features" &&
          (product.features?.length > 0 ? (
            <ul className={styles.featureList}>
              {product.features.map((f, idx) => (
                <li key={idx}>{f}</li>
              ))}
            </ul>
          ) : (
            <p className="text-muted">No features listed.</p>
          ))}
      </div>
    </div>
  );
}
