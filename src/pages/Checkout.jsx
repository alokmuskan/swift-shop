
import { useState } from "react";
import { useCart } from "../hooks/useCart";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zip: "",
    country: ""
  });

  const [processing, setProcessing] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setProcessing(true);
    setTimeout(() => {
      clearCart();
      navigate("/order-confirmation", { state: { orderId: Date.now() } });
    }, 1500);
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-10">
        <p>Your cart is empty.</p>
        <a href="/products" className="text-primary underline">
          Shop Products
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Checkout</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            name="name"
            type="text"
            placeholder="Full Name"
            required
            value={form.name}
            onChange={handleChange}
            className="border rounded px-3 py-2"
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            required
            value={form.email}
            onChange={handleChange}
            className="border rounded px-3 py-2"
          />
          <input
            name="address"
            type="text"
            placeholder="Address"
            required
            value={form.address}
            onChange={handleChange}
            className="border rounded px-3 py-2 md:col-span-2"
          />
          <input
            name="city"
            type="text"
            placeholder="City"
            required
            value={form.city}
            onChange={handleChange}
            className="border rounded px-3 py-2"
          />
          <input
            name="zip"
            type="text"
            placeholder="ZIP / Postal Code"
            required
            value={form.zip}
            onChange={handleChange}
            className="border rounded px-3 py-2"
          />
          <input
            name="country"
            type="text"
            placeholder="Country"
            required
            value={form.country}
            onChange={handleChange}
            className="border rounded px-3 py-2"
          />
        </div>

        <div className="text-right text-xl font-semibold">
          Order Total: ${total.toFixed(2)}
        </div>

        <button
          type="submit"
          disabled={processing}
          className="w-full bg-primary text-white py-2 rounded hover:bg-primary/80 transition"
        >
          {processing ? "Processing…" : "Place Order"}
        </button>
      </form>
    </div>
  );
}
