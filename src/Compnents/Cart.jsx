import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  const userId = localStorage.getItem('id');

  useEffect(() => {
    if (!userId) {
      navigate('/login');
      return;
    }
    fetchCart();
  }, [userId, navigate]);

  const fetchCart = async () => {
    setIsLoading(true);
    try {
      const res = await axios.get(`https://online-marketplace-yqlm.onrender.com/api/cart/${userId}`);
      setCartItems(res.data.cartItems || []);
      setTotalPrice(res.data.totalPrice || 0);
    } catch (err) {
      console.error('Error fetching cart:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const updateQuantity = async (productId, newQuantity) => {
    if (newQuantity < 1) return;

    try {
      await axios.put('https://online-marketplace-yqlm.onrender.com/api/cart/update', {
        userId,
        productId,
        quantity: newQuantity
      });
      fetchCart();
    } catch (err) {
      console.error('Error updating cart:', err);
      alert(err.response?.data?.message || 'Failed to update cart');
    }
  };

  const removeItem = async (productId) => {
    try {
      await axios.delete('https://online-marketplace-yqlm.onrender.com/api/cart/remove', {
        data: { userId, productId }
      });
      fetchCart();
    } catch (err) {
      console.error('Error removing item:', err);
      alert('Failed to remove item');
    }
  };

  const clearCart = async () => {
    if (!window.confirm('Are you sure you want to clear your cart?')) return;

    try {
      await axios.delete(`https://online-marketplace-yqlm.onrender.com/api/cart/clear/${userId}`);
      fetchCart();
    } catch (err) {
      console.error('Error clearing cart:', err);
      alert('Failed to clear cart');
    }
  };

  const handleCheckout = () => {
    navigate('/checkout', {
      state: {
        items: cartItems,
        fromCart: true
      }
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-indigo-500 border-r-transparent"></div>
          <p className="mt-4 text-white">Loading cart...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-white">Shopping Cart</h1>
          <p className="mt-2 text-sm text-gray-400">
            {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        {cartItems.length === 0 ? (
          // Empty Cart
          <div className="text-center py-16">
            <svg
              className="mx-auto h-24 w-24 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <h2 className="mt-6 text-2xl font-semibold text-white">Your cart is empty</h2>
            <p className="mt-2 text-gray-400">Start shopping to add items to your cart</p>
            <button
              onClick={() => navigate('/products')}
              className="mt-6 rounded-md bg-indigo-500 px-6 py-3 text-base font-semibold text-white hover:bg-indigo-400"
            >
              Browse Products
            </button>
          </div>
        ) : (
          <div className="lg:grid lg:grid-cols-12 lg:gap-8">
            
            {/* Cart Items */}
            <div className="lg:col-span-8">
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item._id}
                    className="flex gap-4 rounded-lg bg-white/5 p-4 backdrop-blur-sm"
                  >
                    {/* Product Image */}
                    <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md bg-gray-800">
                      <img
                        src={item.productId?.image ? `https://online-marketplace-yqlm.onrender.com/${item.productId.image}` : 'https://via.placeholder.com/150'}
                        alt={item.productId?.productName}
                        className="h-full w-full object-cover object-center"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/150?text=No+Image';
                        }}
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex flex-1 flex-col">
                      <div className="flex justify-between">
                        <div>
                          <h3 className="text-base font-medium text-white">
                            {item.productId?.productName || 'Product'}
                          </h3>
                          <p className="mt-1 text-sm text-gray-400">
                            ${parseFloat(item.price).toFixed(2)} each
                          </p>
                        </div>
                        <button
                          onClick={() => removeItem(item.productId._id)}
                          className="text-gray-400 hover:text-red-400 transition-colors"
                        >
                          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.productId._id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            className="flex h-8 w-8 items-center justify-center rounded-md bg-white/10 text-white hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                            </svg>
                          </button>
                          
                          <span className="w-12 text-center text-white">{item.quantity}</span>
                          
                          <button
                            onClick={() => updateQuantity(item.productId._id, item.quantity + 1)}
                            className="flex h-8 w-8 items-center justify-center rounded-md bg-white/10 text-white hover:bg-white/20"
                          >
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                          </button>
                        </div>

                        {/* Subtotal */}
                        <p className="text-lg font-semibold text-indigo-400">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Clear Cart Button */}
              <button
                onClick={clearCart}
                className="mt-6 text-sm text-red-400 hover:text-red-300"
              >
                Clear Cart
              </button>
            </div>

            {/* Order Summary */}
            <div className="mt-8 lg:col-span-4 lg:mt-0">
              <div className="rounded-lg bg-white/5 p-6 backdrop-blur-sm">
                <h2 className="text-lg font-medium text-white">Order Summary</h2>

                <div className="mt-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-400">Subtotal</p>
                    <p className="text-sm font-medium text-white">${totalPrice.toFixed(2)}</p>
                  </div>

                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-400">Shipping</p>
                    <p className="text-sm font-medium text-white">Calculated at checkout</p>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-4">
                    <p className="text-base font-medium text-white">Total</p>
                    <p className="text-2xl font-bold text-indigo-400">${totalPrice.toFixed(2)}</p>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="mt-6 w-full rounded-md bg-indigo-500 px-6 py-3 text-base font-semibold text-white hover:bg-indigo-400 focus:outline-2 focus:outline-offset-2 focus:outline-indigo-500"
                >
                  Proceed to Checkout
                </button>

                <button
                  onClick={() => navigate('/products')}
                  className="mt-4 w-full rounded-md bg-white/10 px-6 py-3 text-base font-semibold text-white hover:bg-white/20"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;