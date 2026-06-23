"use client";

import { useState } from "react";
import styles from "./ProductGallery.module.css";

export default function ProductGallery({ images = [], name }) {
  const list = images.length > 0 ? images : ["/images/products/placeholder.jpg"];
  const [active, setActive] = useState(0);

  return (
    <div className={styles.wrap}>
      <div className={styles.mainImage}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={list[active]} alt={name} />
      </div>
      {list.length > 1 && (
        <div className={styles.thumbs}>
          {list.map((img, idx) => (
            <button
              key={img + idx}
              className={idx === active ? styles.thumbActive : styles.thumb}
              onClick={() => setActive(idx)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img} alt={`${name} ${idx + 1}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
