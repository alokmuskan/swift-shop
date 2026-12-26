
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import productsData from "../data/products.json";

export default function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    // Simple logic: first two products as featured
    setFeatured(productsData.slice(0, 2));
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-white py-20 text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to Swift Shop</h1>
        <p className="text-xl mb-6">
          Curated premium products for indie brands.
        </p>
        <a
          href="/products"
          className="bg-secondary hover:bg-secondary/80 text-white font-semibold py-2 px-6 rounded"
        >
          Shop Now
        </a>
      </section>

      {/* Featured Products */}
      <section className="my-12">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Featured Products
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}
