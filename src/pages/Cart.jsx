
import { useCart } from "../hooks/useCart";
import { Link, useNavigate } from "react-router-dom";

export default function Cart() {
  const { items, updateQty, removeFromCart, total } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="text-center py-10">
        <p>Your cart is empty.</p>
        <Link to="/products" className="text-primary underline">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Shopping Cart</h1>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 text-left">Product</th>
            <th className="p-2 text-center">Price</th>
            <th className="p-2 text-center">Quantity</th>
            <th className="p-2 text-center">Subtotal</th>
            <th className="p-2 text-center">Remove</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className="border-b">
              <td className="p-2 flex items-center space-x-3">
                <img src={item.image} alt={item.name} className="h-12 w-12 object-cover rounded" />
                <span>{item.name}</span>
              </td>
              <td className="p-2 text-center">${item.price.toFixed(2)}</td>
              <td className="p-2 text-center">
                <input
                  type="number"
                  min="1"
                  value={item.qty}
                  onChange={(e) => updateQty(item.id, Number(e.target.value))}
                  className="w-16 border rounded text-center"
                />
              </td>
              <td className="p-2 text-center">
                ${(item.price * item.qty).toFixed(2)}
              </td>
              <td className="p-2 text-center">
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-600 hover:underline"
                >
                  ✕
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="text-right text-xl font-semibold">
        Total: ${total.toFixed(2)}
      </div>

      <div className="flex justify-end gap-4">
        <button
          onClick={() => navigate("/checkout")}
          className="bg-primary text-white py-2 px-6 rounded hover:bg-primary/80 transition"
        >
          Proceed to Checkout
        </button>
        <Link
          to="/products"
          className="bg-gray-300 text-gray-800 py-2 px-6 rounded hover:bg-gray-400 transition"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
