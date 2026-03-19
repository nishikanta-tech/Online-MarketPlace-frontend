import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function Payment() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [order, setOrder] = useState(null);
  const [payment, setPayment] = useState(null);

  useEffect(() => {
    fetchOrderAndPayment();
  }, [orderId]);

  const fetchOrderAndPayment = async () => {
    try {
      // Fetch order details
      const orderRes = await fetch(`https://online-marketplace-yqlm.onrender.com/api/order/${orderId}`);
      const orderData = await orderRes.json();
      setOrder(orderData);

      // Fetch payment details
      const paymentRes = await fetch(`https://online-marketplace-yqlm.onrender.com/api/payment/order/${orderId}`);
      const paymentData = await paymentRes.json();
      setPayment(paymentData);

    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUPIPayment = async () => {
    setProcessing(true);

    try {
      // Simulate UPI payment process
      // In real app, integrate with payment gateway here
      
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate processing

      // Update payment status
      const response = await fetch('https://online-marketplace-yqlm.onrender.com/api/payment/status', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          paymentId: payment._id,
          paymentStatus: 'Success',
          transactionId: `UPI${Date.now()}`
        })
      });

      if (response.ok) {
        alert('Payment successful! ✅');
        navigate(`/order-confirmation/${orderId}`);
      }
    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  const handleCancelPayment = () => {
    if (window.confirm('Are you sure you want to cancel this payment?')) {
      navigate('/my-orders');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white">Loading payment details...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Complete Payment</h1>
          <p className="text-gray-400">Order #{orderId?.slice(-8)}</p>
        </div>

        {/* Payment Card */}
        <div className="bg-white/5 rounded-lg p-6 backdrop-blur-sm border border-white/10 mb-6">
          
          {/* Order Summary */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-white mb-4">Order Summary</h2>
            <div className="space-y-2">
              <div className="flex justify-between text-gray-300">
                <span>Order Amount</span>
                <span className="text-white font-semibold">₹{order?.totalAmount}</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Payment Method</span>
                <span className="text-white">{payment?.paymentMethod}</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Payment Status</span>
                <span className={`px-2 py-1 rounded text-sm ${
                  payment?.paymentStatus === 'Success' ? 'bg-green-500/20 text-green-400' :
                  payment?.paymentStatus === 'Pending' ? 'bg-yellow-500/20 text-yellow-400' :
                  'bg-red-500/20 text-red-400'
                }`}>
                  {payment?.paymentStatus}
                </span>
              </div>
            </div>
          </div>

          {/* Payment Status */}
          {payment?.paymentStatus === 'Pending' && payment?.paymentMethod === 'UPI' && (
            <div className="space-y-4">
              
              {/* UPI Payment Options */}
              <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-6">
                <h3 className="text-white font-semibold mb-4 text-center">Pay with UPI</h3>
                
                {/* QR Code Placeholder */}
                <div className="bg-white rounded-lg p-6 mb-4 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-48 h-48 bg-gray-200 rounded-lg flex items-center justify-center mb-2">
                      <span className="text-gray-500 text-sm">QR Code Here</span>
                    </div>
                    <p className="text-gray-600 text-sm">Scan to pay ₹{order?.totalAmount}</p>
                  </div>
                </div>

                {/* UPI ID */}
                <div className="bg-gray-800 rounded-lg p-4 mb-4">
                  <p className="text-gray-400 text-sm mb-1">UPI ID</p>
                  
                  <div className="flex items-center justify-between">
                    <p className="text-white font-mono">marketplace@upi</p>
                    <button className="text-purple-400 text-sm hover:text-purple-300">
                      Copy
                    </button>
                  </div>
                </div>

                {/* Payment Amount */}
                <div className="text-center mb-4">
                  <p className="text-gray-400 text-sm">Amount to Pay</p>
                  <p className="text-3xl font-bold text-white">₹{order?.totalAmount}</p>
                </div>

                {/* Pay Button */}
                <button
                  onClick={handleUPIPayment}
                  disabled={processing}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {processing ? 'Processing Payment...' : 'I have paid ✓'}
                </button>
              </div>

              {/* Popular UPI Apps */}
              <div>
                <p className="text-gray-400 text-sm mb-3 text-center">Or pay with</p>
                <div className="grid grid-cols-4 gap-3">
                  <button className="bg-white/5 hover:bg-white/10 rounded-lg p-3 transition-colors">
                    <div className="text-2xl mb-1">📱</div>
                    <p className="text-xs text-gray-300">PhonePe</p>
                  </button>
                  <button className="bg-white/5 hover:bg-white/10 rounded-lg p-3 transition-colors">
                    <div className="text-2xl mb-1">💳</div>
                    <p className="text-xs text-gray-300">Google Pay</p>
                  </button>
                  <button className="bg-white/5 hover:bg-white/10 rounded-lg p-3 transition-colors">
                    <div className="text-2xl mb-1">💰</div>
                    <p className="text-xs text-gray-300">Paytm</p>
                  </button>
                  <button className="bg-white/5 hover:bg-white/10 rounded-lg p-3 transition-colors">
                    <div className="text-2xl mb-1">🏦</div>
                    <p className="text-xs text-gray-300">BHIM</p>
                  </button>
                </div>
              </div>

              {/* Cancel */}
              <button
                onClick={handleCancelPayment}
                className="w-full text-red-400 hover:text-red-300 py-2 text-sm"
              >
                Cancel Payment
              </button>
            </div>
          )}

          {/* COD Message */}
          {payment?.paymentMethod === 'COD' && (
            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-6 text-center">
              <div className="text-5xl mb-3">📦</div>
              <h3 className="text-white font-semibold mb-2">Cash on Delivery</h3>
              <p className="text-gray-300 mb-4">
                Please keep ₹{order?.totalAmount} ready for payment at delivery
              </p>
              <button
                onClick={() => navigate(`/order-confirmation/${orderId}`)}
                className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                View Order Details
              </button>
            </div>
          )}

          {/* Payment Success */}
          {payment?.paymentStatus === 'Success' && (
            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-6 text-center">
              <div className="text-5xl mb-3">✅</div>
              <h3 className="text-white font-semibold mb-2">Payment Successful!</h3>
              <p className="text-gray-300 mb-2">
                Transaction ID: {payment?.transactionId}
              </p>
              <p className="text-gray-400 text-sm mb-4">
                Your order will be delivered soon
              </p>
              <button
                onClick={() => navigate('/my-orders')}
                className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                View My Orders
              </button>
            </div>
          )}
        </div>

        {/* Security Note */}
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
          <p className="text-blue-400 text-sm text-center">
            🔒 Your payment is secure and encrypted
          </p>
        </div>
      </div>
    </div>
  );
}

export default Payment;


