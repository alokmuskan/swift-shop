
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import productsData from "../data/products.json";
import Carousel from "../components/Carousel";
import { useCart } from "../hooks/useCart";
import { useCompare } from "../hooks/useCompare";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();
  const { addToCompare, isInCompare } = useCompare();

  useEffect(() => {
    const found = productsData.find((p) => p.id === id);
    setProduct(found);
  }, [id]);

  if (!product) return <p className="text-center py-10">Loading...</p>;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <Carousel images={product.images} />
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="lg:w-1/2">
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-primary text-2xl font-semibold mt-2">
            ${product.price.toFixed(2)}
          </p>
          <p className="mt-4">{product.description}</p>
          <div className="mt-6 flex space-x-4">
            <button
              onClick={() => addToCart(product)}
              className="bg-primary text-white py-2 px-4 rounded hover:bg-primary/80 transition"
            >
              Add to Cart
            </button>
            <button
              onClick={() => addToCompare(product)}
              className={`py-2 px-4 rounded border ${
                isInCompare(product.id)
                  ? "bg-secondary text-white"
                  : "bg-white text-secondary"
              } hover:bg-secondary/80 transition`}
            >
              {isInCompare(product.id) ? "In Compare" : "Compare"}
            </button>
          </div>
        </div>

        {/* Specs */}
        <div className="lg:w-1/2 bg-gray-100 p-4 rounded">
          <h2 className="text-xl font-semibold mb-3">Specifications</h2>
          <ul className="space-y-2">
            {Object.entries(product.specs).map(([key, value]) => (
              <li key={key}>
                <span className="font-medium">{key}:</span> {value}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
