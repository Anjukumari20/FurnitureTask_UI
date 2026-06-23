export const dynamic = "force-dynamic";

import Hero from "@/components/Hero";
import FeatureStrip from "@/components/FeatureStrip";
import CategoryNav from "@/components/CategoryNav";
import HomeCategoryGrid from "@/components/HomeCategoryGrid";
import BestSellingSection from "@/components/BestSellingSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import { connectDB } from "@/lib/mongodb";
import Product from "@/models/Product";
import styles from "./page.module.css";

async function getHomeProducts() {
  await connectDB();

  const [bestSellers, newArrivals, topRated] = await Promise.all([
    Product.find({ isActive: true, isBestSeller: true })
      .sort({ createdAt: -1 })
      .limit(5)
      .lean(),

    Product.find({ isActive: true, isNewArrival: true })
      .sort({ createdAt: -1 })
      .limit(5)
      .lean(),

    Product.find({ isActive: true })
      .sort({ rating: -1 })
      .limit(5)
      .lean(),
  ]);

  // Convert MongoDB ObjectIds to strings
  const serializeProducts = (products) =>
    products.map((product) => ({
      ...product,
      _id: product._id.toString(),
      createdAt: product.createdAt?.toISOString?.() || product.createdAt,
      updatedAt: product.updatedAt?.toISOString?.() || product.updatedAt,
    }));

  return {
    bestSellers: serializeProducts(bestSellers),
    newArrivals: serializeProducts(newArrivals),
    topRated: serializeProducts(topRated),
  };
}

export default async function HomePage() {
  const { bestSellers, newArrivals, topRated } =
    await getHomeProducts();

  return (
    <div
      className="container"
      style={{ paddingTop: 20, paddingBottom: 40 }}
    >
      <div className={styles.topRow}>
        <div className={styles.sidebar}>
          <CategoryNav />
        </div>

        <div className={styles.heroCol}>
          <Hero />
        </div>
      </div>

      <FeatureStrip />

      <HomeCategoryGrid />

      <BestSellingSection
        bestSellers={bestSellers}
        newArrivals={newArrivals}
        topRated={topRated}
      />

      <WhyChooseUs />
    </div>
  );
}