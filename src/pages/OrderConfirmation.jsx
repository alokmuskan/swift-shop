
import { useLocation, Link } from "react-router-dom";

export default function OrderConfirmation() {
  const location = useLocation();
  const orderId = location.state?.orderId;

  return (
    <div className="text-center py-20">
      <h1 className="text-3xl font-bold mb-4">Thank you for your purchase!</h1>
      {orderId && (
        <p className="mb-6">
          Your order number is <span className="font-mono">{orderId}</span>.
        </p>
      )}
      <Link
        to="/"
        className="bg-primary text-white py-2 px-6 rounded hover:bg-primary/80 transition"
      >
        Return to Home
      </Link>
    </div>
  );
}
