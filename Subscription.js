import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import { AuthContext } from "../context/AuthContext";
import { ToastContext } from "../context/ToastContext";
import { userAPI } from "../utils/api";

const Subscription = () => {
  const navigate = useNavigate();
  const { user, activateSubscription } = useContext(AuthContext);
  const { success, error } = useContext(ToastContext);
  const upiId = "yourupi@upi";
  const amount = 1;
  const upiLink = `upi://pay?pa=${upiId}&pn=StudentAssistant&am=${amount}&cu=INR`;
  const [loading, setLoading] = useState(false);

  const confirmPayment = async () => {
    if (!user) return;
    try {
      setLoading(true);
      await userAPI.subscribe(user.id);
      activateSubscription();
      success("Subscription activated");
      navigate("/dashboard");
    } catch (e) {
      error("Failed to update subscription");
    } finally {
      setLoading(false);
    }
  };

  if (user?.subscribed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 max-w-md w-full text-center">
          <h1 className="text-2xl font-bold mb-2">You're Premium</h1>
          <p className="text-gray-500 mb-6">All features are unlocked</p>
          <Link to="/dashboard" className="inline-block bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-semibold">
            Go to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 max-w-md w-full">
        <h1 className="text-2xl font-bold mb-2 text-center">Premium Subscription</h1>
        <p className="text-center text-gray-500 mb-6">Unlock all features for just ₹1</p>
        <div className="text-center mb-6">
          <span className="text-4xl font-bold text-green-600">₹1</span>
          <p className="text-sm text-gray-500">One-time payment</p>
        </div>
        <ul className="space-y-2 mb-6">
          {["Unlimited Notes Access", "AI Assistant (Limited)", "Lecture Downloads", "Priority Support"].map((f) => (
            <li key={f} className="flex items-center gap-2">
              <CheckCircle className="text-green-500" size={18} />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        <a
          href={upiLink}
          className="block w-full text-center bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold"
        >
          Pay ₹1 via UPI
        </a>
        <button
          onClick={confirmPayment}
          disabled={loading}
          className="mt-3 w-full text-center bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 rounded-lg font-semibold"
        >
          {loading ? "Activating..." : "I have paid, activate"}
        </button>
        <p className="text-xs text-center text-gray-400 mt-3">Works with GPay • PhonePe • Paytm • Any UPI App</p>
      </div>
    </div>
  );
};

export default Subscription;
