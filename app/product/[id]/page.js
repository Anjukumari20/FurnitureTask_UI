import { notFound } from "next/navigation";
import ProductGallery from "@/components/product/ProductGallery";
import ProductInfo from "@/components/product/ProductInfo";
import ProductTabs from "@/components/product/ProductTabs";
import ProductCard from "@/components/ProductCard";
import { connectDB } from "@/lib/mongodb";
import Product from "@/models/Product";
import styles from "./product.module.css";

export const dynamic = "force-dynamic";

async function getProduct(idOrSlug) {
  await connectDB();
  let product = null;

  const mongoose = (await import("mongoose")).default;
  if (mongoose.Types.ObjectId.isValid(idOrSlug)) {
    product = await Product.findById(idOrSlug).lean();
  }
  if (!product) {
    product = await Product.findOne({ slug: idOrSlug }).lean();
  }
  if (!product) return { product: null, related: [] };

  const related = await Product.find({
    category: product.category,
    _id: { $ne: product._id },
    isActive: true,
  })
    .limit(4)
    .lean();

  return { product, related };
}

export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  const { product, related } = await getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container" style={{ paddingTop: 24, paddingBottom: 50 }}>
      <div className={styles.grid}>
        <ProductGallery images={product.images} name={product.name} />
        <ProductInfo product={product} />
      </div>

      <ProductTabs product={product} />

      {related.length > 0 && (
        <section className="section">
          <h2 style={{ marginBottom: 18 }}>Related Products</h2>
          <div className={styles.relatedGrid}>
            {related.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
