import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function OrderConfirmation() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchOrder();
  }, [orderId]);

  const fetchOrder = async () => {
    try {
      const res = await axios.get(`https://online-marketplace-yqlm.onrender.com/api/order/${orderId}`);
      setOrder(res.data);
    } catch (err) {
      console.error('Error fetching order:', err);
      alert('Failed to load order details');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-indigo-500 border-r-transparent"></div>
          <p className="mt-4 text-white">Loading order...</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white">Order not found</h2>
          <button
            onClick={() => navigate('/products')}
            className="mt-4 text-indigo-400 hover:text-indigo-300"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        
        {/* Success Message */}
        <div className="text-center mb-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-500/20">
            <svg className="h-10 w-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white">Order Confirmed!</h1>
          <p className="mt-2 text-gray-400">Thank you for your purchase</p>
          <p className="mt-1 text-sm text-gray-500">Order ID: {order._id}</p>
        </div>

        {/* Order Details */}
        <div className="space-y-6">
          
          {/* Order Status */}
          <div className="rounded-lg bg-white/5 p-6 backdrop-blur-sm">
            <h2 className="text-lg font-medium text-white mb-4">Order Status</h2>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Status:</span>
              <span className="inline-flex items-center rounded-full bg-yellow-500/10 px-3 py-1 text-sm font-medium text-yellow-400 ring-1 ring-inset ring-yellow-500/20">
                {order.orderStatus}
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-gray-400">Payment:</span>
              <span className="text-white">{order.paymentMethod.toUpperCase()}</span>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="rounded-lg bg-white/5 p-6 backdrop-blur-sm">
            <h2 className="text-lg font-medium text-white mb-4">Shipping Address</h2>
            <div className="text-gray-300 space-y-1">
              <p>{order.shippingAddress.fullName}</p>
              <p>{order.shippingAddress.phone}</p>
              <p>{order.shippingAddress.address}</p>
              <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
              <p>{order.shippingAddress.country}</p>
            </div>
          </div>

          {/* Order Items */}
          <div className="rounded-lg bg-white/5 p-6 backdrop-blur-sm">
            <h2 className="text-lg font-medium text-white mb-4">Order Items</h2>
            <div className="space-y-4">
              {order.orderitems?.map((item, index) => (
                <div key={index} className="flex justify-between border-b border-white/10 pb-4 last:border-0 last:pb-0">
                  <div>
                    <h3 className="text-sm font-medium text-white">{item.productName}</h3>
                    <p className="text-sm text-gray-400">Quantity: {item.quantity}</p>
                  </div>
                  <p className="text-sm font-semibold text-indigo-400">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-between border-t border-white/10 pt-4">
              <span className="text-base font-medium text-white">Total Amount</span>
              <span className="text-xl font-bold text-indigo-400">₹{order.totalAmount.toFixed(2)}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => navigate('/my-orders')}
              className="flex-1 rounded-md bg-indigo-500 px-6 py-3 text-base font-semibold text-white hover:bg-indigo-400"
            >
              View My Orders
            </button>
            <button
              onClick={() => navigate('/products')}
              className="flex-1 rounded-md bg-white/10 px-6 py-3 text-base font-semibold text-white hover:bg-white/20"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderConfirmation;