


import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  
  // State for all data
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalSellers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0
  });
  
  const [sellers, setSellers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [payments, setPayments] = useState([]);

const getOrderPayment = (orderId) => {
  return payments.find(p => p.orderId?._id === orderId);
};
  useEffect(() => {
    // Check if user is admin
    const role = localStorage.getItem('role');
    if (role !== 'admin') {
      navigate('/login');
      return;
    }

    fetchAllData();
  }, [navigate]);

  const fetchAllData = async () => {
    try {
      setLoading(true);

      // Fetch all products
      const productsRes = await fetch('https://online-marketplace-yqlm.onrender.com/api/fetchProducts');
      const productsData = await productsRes.json();
      setProducts(productsData);

      // Fetch all users
      const usersRes = await fetch('https://online-marketplace-yqlm.onrender.com/api/getAllUsers');
      const usersData = await usersRes.json();
      setUsers(usersData);

      // Filter sellers from users
      const sellersData = usersData.filter(user => user.role === 'seller' || user.role === 'admin');
      setSellers(sellersData);

      // Fetch all orders
      const ordersRes = await fetch('https://online-marketplace-yqlm.onrender.com/api/getAllOrders');
      const ordersData = await ordersRes.json();
      setOrders(ordersData);

      // Fetch all payments
const paymentsRes = await fetch("https://online-marketplace-yqlm.onrender.com/api/getAllPayments");
const paymentsData = await paymentsRes.json();
setPayments(paymentsData);


      // Calculate stats
      const totalRevenue = ordersData.reduce((sum, order) => sum + order.totalAmount, 0);
      const pendingOrders = ordersData.filter(order => order.orderStatus === 'Pending').length;

      setStats({
        totalUsers: usersData.filter(u => u.role === 'user').length,
        totalSellers: sellersData.length,
        totalProducts: productsData.length,
        totalOrders: ordersData.length,
        totalRevenue: totalRevenue,
        pendingOrders: pendingOrders
      });

    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      const response = await fetch('https://online-marketplace-yqlm.onrender.com/api/order/status', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          orderId,
          orderStatus: newStatus
        })
      });

      if (response.ok) {
        alert('Order status updated successfully');
        fetchAllData();
      }
    } catch (error) {
      console.error('Error updating order status:', error);
      alert('Failed to update order status');
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      const response = await fetch(`https://online-marketplace-yqlm.onrender.com/api/deleteProduct/${productId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        alert('Product deleted successfully');
        fetchAllData();
      }
    } catch (error) {
      console.error('Error deleting product:', error);
      alert('Failed to delete product');
    }
  };

  // Get products by seller
  const getSellerProducts = (sellerId) => {
    return products.filter(product => product.sellerId === sellerId);
  };

  // Get orders by seller (orders containing seller's products)
  const getSellerOrders = (sellerId) => {
    return orders.filter(order => 
      order.orderItems?.some(item => {
        const product = products.find(p => p._id === item.productId);
        return product?.sellerId === sellerId;
      })
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black flex items-center justify-center pt-20">
        <div className="text-center">
          <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-indigo-500 border-r-transparent"></div>
          <p className="mt-4 text-white">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black pt-20">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white">Admin Dashboard</h1>
              <p className="mt-2 text-gray-400">Manage your entire marketplace platform</p>
            </div>
            <button
              onClick={fetchAllData}
              className="px-4 py-2 bg-white/5 text-white rounded-lg font-medium hover:bg-white/10 transition-colors border border-white/10"
            >
              Refresh Data
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Total Users', value: stats.totalUsers, icon: '👥', color: 'from-blue-500 to-cyan-500' },
            { label: 'Total Sellers', value: stats.totalSellers, icon: '🏪', color: 'from-purple-500 to-pink-500' },
            { label: 'Total Products', value: stats.totalProducts, icon: '📦', color: 'from-emerald-500 to-green-500' },
            { label: 'Total Orders', value: stats.totalOrders, icon: '🛒', color: 'from-orange-500 to-amber-500' },
            { label: 'Total Revenue', value: `₹${stats.totalRevenue.toLocaleString()}`, icon: '💰', color: 'from-yellow-500 to-orange-500' },
            { label: 'Pending Orders', value: stats.pendingOrders, icon: '⏳', color: 'from-red-500 to-pink-500' }
          ].map((stat, index) => (
            <div
              key={index}
              className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${stat.color} p-6 backdrop-blur-sm border border-white/10`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/90 text-sm font-medium">{stat.label}</p>
                  <p className="text-3xl font-bold text-white mt-2">{stat.value}</p>
                </div>
                <div className="text-4xl opacity-80">{stat.icon}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="flex space-x-1 bg-white/5 backdrop-blur-sm rounded-xl p-1 border border-white/10">
            {['overview', 'sellers', 'products', 'orders', 'users'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="capitalize">{tab}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
          
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white mb-4">Recent Activity</h2>
              
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Recent Orders */}
                <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-xl p-6 border border-white/10">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-white">Recent Orders</h3>
                    <span className="text-sm text-gray-400">{orders.length} total</span>
                  </div>
                  <div className="space-y-3">
                    {orders.slice(0, 5).map((order) => (
                      <div key={order._id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                        <div>
                          <p className="text-white font-medium">Order #{String(order._id).slice(-6)}</p>
                          <p className="text-gray-400 text-sm">₹{order.totalAmount}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          order.orderStatus === 'Delivered' ? 'bg-green-500/20 text-green-400' :
                          order.orderStatus === 'Pending' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-blue-500/20 text-blue-400'
                        }`}>
                          {order.orderStatus}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Top Products */}
                <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-xl p-6 border border-white/10">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-white">Top Products</h3>
                    <span className="text-sm text-gray-400">{products.length} total</span>
                  </div>
                  <div className="space-y-3">
                    {products.slice(0, 5).map((product) => (
                      <div key={product._id} className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                        {product.image && (
                          <img 
                            src={`https://online-marketplace-yqlm.onrender.com/${product.image}`} 
                            alt={product.productName}
                            className="h-12 w-12 rounded-lg object-cover"
                          />
                        )}
                        <div className="flex-1">
                          <p className="text-white font-medium text-sm">{product.productName}</p>
                          <p className="text-gray-400 text-xs">Stock: {product.stockQuantity}</p>
                        </div>
                        <p className="text-green-400 font-bold">₹{product.price}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Sellers Tab */}
          {activeTab === 'sellers' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">All Sellers</h2>
                <span className="px-3 py-1 bg-indigo-500/20 text-indigo-400 rounded-full text-sm">
                  {sellers.length} sellers
                </span>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {sellers.map((seller) => {
                  const sellerProducts = getSellerProducts(seller._id);
                  const sellerOrders = getSellerOrders(seller._id);
                  const sellerRevenue = sellerOrders.reduce((sum, order) => sum + order.totalAmount, 0);

                  return (
                    <div key={seller._id} className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-xl p-5 border border-white/10">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="h-14 w-14 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xl font-bold">
                          {seller.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="text-lg font-semibold text-white">{seller.name}</h3>
                              <p className="text-gray-400 text-sm">{seller.email}</p>
                            </div>
                            <span className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded-full text-xs">
                              {seller.role}
                            </span>
                          </div>
                          <p className="text-gray-500 text-xs mt-1">ID: {String(seller._id).slice(-8)}</p>
                        </div>
                      </div>

                      {/* Seller Stats */}
                      <div className="grid grid-cols-3 gap-3 mb-4">
                        <div className="bg-white/5 rounded-lg p-3 text-center">
                          <p className="text-gray-400 text-xs">Products</p>
                          <p className="text-white text-lg font-bold">{sellerProducts.length}</p>
                        </div>
                        <div className="bg-white/5 rounded-lg p-3 text-center">
                          <p className="text-gray-400 text-xs">Orders</p>
                          <p className="text-white text-lg font-bold">{sellerOrders.length}</p>
                        </div>
                        <div className="bg-white/5 rounded-lg p-3 text-center">
                          <p className="text-gray-400 text-xs">Revenue</p>
                          <p className="text-white text-lg font-bold">₹{sellerRevenue.toLocaleString()}</p>
                        </div>
                      </div>

                      {/* Seller Products */}
                      <details className="group">
                        <summary className="flex items-center justify-between text-purple-400 cursor-pointer text-sm font-medium hover:text-purple-300">
                          <span>View Products ({sellerProducts.length})</span>
                          <svg className="w-4 h-4 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </summary>
                        <div className="mt-3 space-y-2">
                          {sellerProducts.slice(0, 3).map((product) => (
                            <div key={product._id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                              <div className="flex items-center gap-3">
                                {product.image && (
                                  <img src={`http://localhost:3000/${product.image}`} alt={product.productName} className="h-10 w-10 rounded object-cover" />
                                )}
                                <div>
                                  <p className="text-white text-sm font-medium">{product.productName}</p>
                                  <p className="text-gray-400 text-xs">{product.category}</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="text-green-400 font-semibold text-sm">₹{product.price}</p>
                                <p className="text-gray-400 text-xs">Stock: {product.stockQuantity}</p>
                              </div>
                            </div>
                          ))}
                          {sellerProducts.length > 3 && (
                            <p className="text-center text-gray-400 text-sm">+{sellerProducts.length - 3} more products</p>
                          )}
                        </div>
                      </details>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Products Tab */}
          {activeTab === 'products' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">All Products</h2>
                <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-sm">
                  {products.length} products
                </span>
              </div>
              <div className="overflow-x-auto rounded-xl border border-white/10">
                <table className="w-full">
                  <thead>
                    <tr className="bg-white/5">
                      <th className="text-left text-gray-400 text-sm font-medium py-4 px-6">Product</th>
                      <th className="text-left text-gray-400 text-sm font-medium py-4 px-6">Category</th>
                      <th className="text-left text-gray-400 text-sm font-medium py-4 px-6">Price</th>
                      <th className="text-left text-gray-400 text-sm font-medium py-4 px-6">Stock</th>
                      <th className="text-left text-gray-400 text-sm font-medium py-4 px-6">Seller ID</th>
                      <th className="text-left text-gray-400 text-sm font-medium py-4 px-6">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {products.map((product) => (
                      <tr key={product._id} className="hover:bg-white/5 transition-colors">
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            {product.image && (
                              <img src={`https://online-marketplace-yqlm.onrender.com/${product.image}`} alt={product.productName} className="h-12 w-12 rounded-lg object-cover" />
                            )}
                            <div>
                              <p className="text-white text-sm font-medium">{product.productName}</p>
                              <p className="text-gray-400 text-xs line-clamp-1">{product.description}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <span className="px-3 py-1 bg-indigo-500/20 text-indigo-400 rounded-full text-xs">
                            {product.category}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <span className="text-green-400 font-semibold">₹{product.price}</span>
                        </td>
                        <td className="py-4 px-6">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            product.stockQuantity > 10 ? 'bg-green-500/20 text-green-400' :
                            product.stockQuantity > 0 ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-red-500/20 text-red-400'
                          }`}>
                            {product.stockQuantity}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <code className="text-gray-400 text-xs bg-white/5 px-2 py-1 rounded">
                            {String(product.sellerId).slice(-6)}
                          </code>
                        </td>
                        <td className="py-4 px-6">
                          <button
                            onClick={() => handleDeleteProduct(product._id)}
                            className="px-3 py-1 bg-red-500/20 text-red-400 rounded-lg text-sm hover:bg-red-500/30 transition-colors"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">All Orders</h2>
                <span className="px-3 py-1 bg-amber-500/20 text-amber-400 rounded-full text-sm">
                  {orders.length} orders
                </span>
              </div>
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order._id} className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-xl p-6 border border-white/10">
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-6">
                      <div>
                        <h3 className="text-lg font-semibold text-white">Order #{String(order._id).slice(-8)}</h3>
                        <div className="flex items-center gap-4 mt-2">
                          <code className="text-gray-400 text-xs bg-white/5 px-2 py-1 rounded">
                            User: {String(order.userId).slice(-6)}
                          </code>
                          <span className="text-gray-500 text-sm">
                            {new Date(order.createdAt).toLocaleDateString('en-IN', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-green-400">₹{order.totalAmount}</p>
                        <p className="text-gray-400 text-sm">{order.paymentMethod}</p>
                      </div>

                      {(() => {
  const payment = getOrderPayment(order._id);
  return payment ? (
    <div className="mt-3 text-sm text-gray-300">
      <p>Transaction ID: {payment.transactionId || "N/A"}</p>
      <p>Status: {payment.paymentStatus}</p>

      {payment.paymentMethod === "UPI" && payment.upiDetails && (
        <>
          <p>UPI ID: {payment.upiDetails.upiId}</p>
          <p>UTR: {payment.upiDetails.utrNo}</p>
        </>
      )}
    </div>
  ) : (
    <p className="text-gray-400 text-sm mt-2">No payment record</p>
  );
})()}

                    </div>

                    {/* Order Items */}
                    <div className="mb-4">
                      <p className="text-gray-400 text-sm mb-3 font-medium">Order Items:</p>
                      <div className="space-y-2">
                        {order.orderItems?.map((item, idx) => {
                          const product = products.find(p => p._id === item.productId);
                          return (
                            <div key={idx} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                              <div className="flex items-center gap-3">
                                {product?.image && (
                                  <img src={`https://online-marketplace-yqlm.onrender.com/${product.image}`} alt="Product" className="h-10 w-10 rounded-lg object-cover" />
                                )}
                                <div>
                                  <p className="text-white text-sm font-medium">{product?.productName || 'Product'}</p>
                                  <p className="text-gray-400 text-xs">Quantity: {item.quantity}</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="text-white font-semibold">₹{item.price * item.quantity}</p>
                                <p className="text-gray-400 text-xs">₹{item.price} each</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Shipping Address */}
                    <div className="mb-4 p-3 bg-white/5 rounded-lg">
                      <p className="text-gray-400 text-sm mb-1 font-medium">Shipping Address:</p>
                      <p className="text-white text-sm">
                        {order.shippingAddress 
                          ? `${order.shippingAddress.address || ''}, ${order.shippingAddress.city || ''}, ${order.shippingAddress.state || ''} ${order.shippingAddress.pincode || ''}`.replace(/,\s*$/, '')
                          : 'N/A'
                        }
                      </p>
                    </div>

                    {/* Status Update */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t border-white/10">
                      <div className="flex items-center gap-3">
                        <span className="text-gray-400 text-sm">Status:</span>
                        <select
                          value={order.orderStatus}
                          onChange={(e) => handleUpdateOrderStatus(order._id, e.target.value)}
                          className="bg-white/5 text-white border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          order.paymentStatus === 'Paid' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          Payment: {order.paymentStatus}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          order.orderStatus === 'Delivered' ? 'bg-green-500/20 text-green-400' :
                          order.orderStatus === 'Pending' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-blue-500/20 text-blue-400'
                        }`}>
                          {order.orderStatus}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Users Tab */}
          {activeTab === 'users' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">All Users</h2>
                <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm">
                  {users.filter(u => u.role === 'user').length} users
                </span>
              </div>
              <div className="overflow-x-auto rounded-xl border border-white/10">
                <table className="w-full">
                  <thead>
                    <tr className="bg-white/5">
                      <th className="text-left text-gray-400 text-sm font-medium py-4 px-6">Name</th>
                      <th className="text-left text-gray-400 text-sm font-medium py-4 px-6">Email</th>
                      <th className="text-left text-gray-400 text-sm font-medium py-4 px-6">Phone</th>
                      <th className="text-left text-gray-400 text-sm font-medium py-4 px-6">Role</th>
                      <th className="text-left text-gray-400 text-sm font-medium py-4 px-6">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {users.filter(u => u.role === 'user').map((user) => (
                      <tr key={user._id} className="hover:bg-white/5 transition-colors">
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold">
                              {user.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p className="text-white text-sm font-medium">{user.name}</p>
                              <code className="text-gray-400 text-xs">ID: {String(user._id).slice(-6)}</code>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <p className="text-gray-300 text-sm">{user.email}</p>
                        </td>
                        <td className="py-4 px-6">
                          <p className="text-gray-300 text-sm">{user.phone || 'N/A'}</p>
                        </td>
                        <td className="py-4 px-6">
                          <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs">
                            {user.role}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs">
                            Active
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;