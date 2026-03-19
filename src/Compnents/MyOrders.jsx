import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  const userId = localStorage.getItem('id');

  useEffect(() => {
    if (!userId) {
      navigate('/login');
      return;
    }
    fetchOrders();
  }, [userId, navigate]);

  const fetchOrders = async () => {
    try {
      const res = await axios.get(`https://online-marketplace-yqlm.onrender.com/api/orders/${userId}`);
      setOrders(res.data);
    } catch (err) {
      console.error('Error fetching orders:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-500/10 text-yellow-400 ring-yellow-500/20',
      processing: 'bg-blue-500/10 text-blue-400 ring-blue-500/20',
      shipped: 'bg-purple-500/10 text-purple-400 ring-purple-500/20',
      delivered: 'bg-green-500/10 text-green-400 ring-green-500/20',
      cancelled: 'bg-red-500/10 text-red-400 ring-red-500/20',
    };
    return colors[status] || colors.pending;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-indigo-500 border-r-transparent"></div>
          <p className="mt-4 text-white">Loading orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-white">My Orders</h1>
          <p className="mt-2 text-sm text-gray-400">
            Track and manage your orders
          </p>
        </div>

        {orders.length === 0 ? (
          // Empty State
          <div className="text-center py-16">
            <svg
              className="mx-auto h-24 w-24 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h2 className="mt-6 text-2xl font-semibold text-white">No orders yet</h2>
            <p className="mt-2 text-gray-400">Start shopping to create your first order</p>
            <button
              onClick={() => navigate('/products')}
              className="mt-6 rounded-md bg-indigo-500 px-6 py-3 text-base font-semibold text-white hover:bg-indigo-400"
            >
              Browse Products
            </button>
          </div>
        ) : (
          // Orders List
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order._id}
                className="rounded-lg bg-white/5 p-6 backdrop-blur-sm"
              >
                {/* Order Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4 pb-4 border-b border-white/10">
                  <div>
                    <p className="text-sm text-gray-400">Order ID</p>
                    <p className="text-white font-mono">{order._id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Date</p>
                    <p className="text-white">{formatDate(order.createdAt)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Total</p>
                    <p className="text-xl font-bold text-indigo-400">₹{order.totalAmount.toFixed(2)}</p>
                  </div>
                  <div>
                    <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ring-1 ring-inset ${getStatusColor(order.orderStatus)}`}>
                      {order.orderStatus}
                    </span>
                  </div>
                </div>

                {/* Order Items */}
                <div className="space-y-3 mb-4">
                  {order.orderitems?.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-medium text-white">{item.productName}</h3>
                        <p className="text-sm text-gray-400">Qty: {item.quantity} × ₹{item.price.toFixed(2)}</p>
                      </div>
                      <p className="text-sm font-semibold text-indigo-400">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Shipping Address */}
                <div className="mb-4">
                  <p className="text-sm text-gray-400 mb-1">Shipping Address</p>
                  <p className="text-sm text-white">
                    {order.shippingAddress.fullName}, {order.shippingAddress.city}, {order.shippingAddress.state}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <button
                    onClick={() => navigate(`/order-confirmation/${order._id}`)}
                    className="rounded-md bg-indigo-500 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-400"
                  >
                    View Details
                  </button>
                  {order.orderStatus === 'delivered' && (
                    <button
                      onClick={() => navigate(`/product/${order.items[0].productId}`)}
                      className="rounded-md bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/20"
                    >
                      Buy Again
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyOrders;