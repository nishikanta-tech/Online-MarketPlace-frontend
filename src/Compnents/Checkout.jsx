
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API = "https://online-marketplace-yqlm.onrender.com/api";

function Checkout() {
  const navigate = useNavigate();
  const userId = localStorage.getItem("id");

  const [cartItems, setCartItems]     = useState([]);
  const [loading, setLoading]         = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const [formData, setFormData] = useState({
    shippingAddress: {
      fullName: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
      country: "India"
    },
    paymentMethod: "COD",
    upiDetails: {
      upiId: "",
      utrNo: ""
    }
  });

  console.log(formData.upiDetails);

  const [orderSummary, setOrderSummary] = useState({
    subtotal: 0,
    shipping: 40,
    tax: 0,
    total: 0
  });

  // ── Fetch cart on mount ──────────────────────────────────────
  useEffect(() => {
    if (!userId) {
      navigate("/login");
      return;
    }
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const res  = await axios.get(`${API}/cart/${userId}`);
      const items = res.data.cartItems || [];
      setCartItems(items);
      calculateSummary(items);
    } catch (err) {
      console.error("Error fetching cart:", err);
    } finally {
      setLoading(false);
    }
  };

  const calculateSummary = (items) => {
    const subtotal = items.reduce((t, i) => t + i.price * i.quantity, 0);
    const shipping = subtotal > 999 ? 0 : 40;   // free shipping above ₹999
    const tax      = subtotal * 0.18;            // 18% GST
    const total    = subtotal + shipping + tax;
    setOrderSummary({ subtotal, shipping, tax, total });
  };

  // ── Form handlers ────────────────────────────────────────────
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.includes(".")) {
      const [parent, child] = name.split(".");
      setFormData(prev => ({
        ...prev,
        [parent]: { ...prev[parent], [child]: value }
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  // ── Place order ──────────────────────────────────────────────
  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    // Validate UPI details if payment method is UPI
    if (formData.paymentMethod === "UPI") {
      if (!formData.upiDetails.upiId || !formData.upiDetails.utrNo) {
        alert("Please enter UPI ID and UTR Number");
        return;
      }
    }

    setIsProcessing(true);

    try {
      const items = cartItems.map(item => ({
        productId: item.productId?._id || item.productId,
        quantity:  item.quantity
      }));

      // STEP 1 ── Create the order
      const orderRes = await axios.post(`${API}/order/createOrder`, {
        userId,
        items,
        shippingAddress: formData.shippingAddress,
        paymentMethod:   formData.paymentMethod,
        totalAmount:     orderSummary.total,
        ...(formData.paymentMethod === "UPI" && { upiDetails: formData.upiDetails })
      });

      const orderId = orderRes.data.orderId;

      // STEP 2 ── Create the payment record
      await axios.post(`${API}/payment/create`, {
        userId,
        orderId,
        paymentMethod: formData.paymentMethod,
        amount:        orderSummary.total,
        upiDetails: formData.paymentMethod === "UPI" ? formData.upiDetails : undefined,
        ...(formData.paymentMethod === "UPI" && { upiDetails: formData.upiDetails })
      });

      // STEP 3 ── Navigate based on payment method
      if (formData.paymentMethod === "UPI" || formData.paymentMethod === "Card") {
        navigate(`/payment/${orderId}`, {
          state: {
            orderId,
            amount:        orderSummary.total,
            paymentMethod: formData.paymentMethod,
            ...(formData.paymentMethod === "UPI" && { upiDetails: formData.upiDetails })
          }
        });
      } else {
        // COD → straight to confirmation
        navigate(`/order-confirmation/${orderId}`);
      }

    } catch (err) {
      console.error("Error placing order:", err);
      alert(err.response?.data?.message || "Failed to place order. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  // ── Payment methods ──────────────────────────────────────────
  const paymentMethods = [
    { id: "COD",  icon: "💵", name: "Cash on Delivery", desc: "Pay when you receive your order" },
    { id: "UPI",  icon: "📱", name: "UPI Payment",       desc: "PhonePe, GPay, Paytm, BHIM" },
    { id: "Card", icon: "💳", name: "Credit / Debit Card", desc: "Pay securely with your card" }
  ];

  // ── Loading screen ───────────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-indigo-500 border-r-transparent"></div>
          <p className="mt-4 text-gray-400">Loading your cart...</p>
        </div>
      </div>
    );
  }

  // ── Empty cart ───────────────────────────────────────────────
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
          <p className="text-gray-400 mb-6">Add some products before checking out</p>
          <button
            onClick={() => navigate("/products")}
            className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-medium hover:shadow-lg transition-all"
          >
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  // ── Main render ──────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black py-8 px-4 sm:px-6 lg:px-8">

      {/* Background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-5 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-5 animate-pulse"></div>
      </div>

      <div className="relative mx-auto max-w-7xl">

        {/* ── Header ── */}
        <div className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
            Secure Checkout
          </h1>
          <p className="mt-3 text-gray-400">Complete your purchase in a few simple steps</p>
        </div>

        {/* ── Step indicator ── */}
        <div className="mx-auto max-w-md mb-10">
          <div className="flex items-center justify-between relative">
            {/* connecting line */}
            <div className="absolute top-4 left-0 right-0 h-0.5 bg-gray-700 -z-10"></div>
            <div
              className="absolute top-4 left-0 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 -z-10 transition-all duration-500"
              style={{ width: currentStep === 1 ? "0%" : currentStep === 2 ? "50%" : "100%" }}
            ></div>

            {[
              { id: 1, label: "Shipping" },
              { id: 2, label: "Payment" },
              { id: 3, label: "Confirm" }
            ].map((step) => (
              <div key={step.id} className="flex flex-col items-center">
                <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  currentStep >= step.id
                    ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30"
                    : "bg-gray-800 text-gray-500 border border-gray-700"
                }`}>
                  {currentStep > step.id ? "✓" : step.id}
                </div>
                <p className={`mt-2 text-xs font-medium transition-colors ${
                  currentStep >= step.id ? "text-indigo-400" : "text-gray-500"
                }`}>
                  {step.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:grid lg:grid-cols-3 lg:gap-8">

          {/* ══════════════════════════════════════
              LEFT COLUMN — Form
          ══════════════════════════════════════ */}
          <div className="lg:col-span-2">
            <form onSubmit={handlePlaceOrder} className="space-y-6">

              {/* ── STEP 1: Shipping ── */}
              <div className={`relative rounded-2xl bg-gray-800/30 backdrop-blur-sm p-6 sm:p-8 border transition-all ${
                currentStep >= 1 ? "border-indigo-500/30" : "border-gray-700/50 opacity-60 pointer-events-none"
              }`}>
                <div className="absolute -top-3 left-6">
                  <span className="px-4 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-medium">
                    Step 1 · Shipping
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">

                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-300 mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="shippingAddress.fullName"
                      value={formData.shippingAddress.fullName}
                      onChange={handleChange}
                      required
                      placeholder="Enter your full name"
                      className="w-full rounded-xl bg-gray-900/60 px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 border border-gray-700"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      name="shippingAddress.phone"
                      value={formData.shippingAddress.phone}
                      onChange={handleChange}
                      required
                      placeholder="+91 9876543210"
                      className="w-full rounded-xl bg-gray-900/60 px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 border border-gray-700"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Pin Code *</label>
                    <input
                      type="text"
                      name="shippingAddress.pincode"
                      value={formData.shippingAddress.pincode}
                      onChange={handleChange}
                      required
                      placeholder="560001"
                      maxLength={6}
                      className="w-full rounded-xl bg-gray-900/60 px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 border border-gray-700"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-300 mb-2">Complete Address *</label>
                    <textarea
                      name="shippingAddress.address"
                      value={formData.shippingAddress.address}
                      onChange={handleChange}
                      required
                      rows={3}
                      placeholder="House no., Street, Area, Landmark"
                      className="w-full rounded-xl bg-gray-900/60 px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 border border-gray-700 resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">City *</label>
                    <input
                      type="text"
                      name="shippingAddress.city"
                      value={formData.shippingAddress.city}
                      onChange={handleChange}
                      required
                      placeholder="Your city"
                      className="w-full rounded-xl bg-gray-900/60 px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 border border-gray-700"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">State *</label>
                    <input
                      type="text"
                      name="shippingAddress.state"
                      value={formData.shippingAddress.state}
                      onChange={handleChange}
                      required
                      placeholder="Your state"
                      className="w-full rounded-xl bg-gray-900/60 px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 border border-gray-700"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-300 mb-2">Country</label>
                    <input
                      type="text"
                      value="India"
                      disabled
                      className="w-full rounded-xl bg-gray-900/30 px-4 py-3 text-gray-500 border border-gray-700 cursor-not-allowed"
                    />
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      const { fullName, phone, address, city, state, pincode } = formData.shippingAddress;
                      if (!fullName || !phone || !address || !city || !state || !pincode) {
                        alert("Please fill all shipping fields");
                        return;
                      }
                      setCurrentStep(2);
                    }}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium hover:shadow-lg hover:shadow-indigo-500/25 transition-all"
                  >
                    Continue to Payment →
                  </button>
                </div>
              </div>

              {/* ── STEP 2: Payment Method ── */}
              <div className={`relative rounded-2xl bg-gray-800/30 backdrop-blur-sm p-6 sm:p-8 border transition-all ${
                currentStep >= 2 ? "border-indigo-500/30" : "border-gray-700/50 opacity-50 pointer-events-none"
              }`}>
                <div className="absolute -top-3 left-6">
                  <span className="px-4 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-medium">
                    Step 2 · Payment
                  </span>
                </div>

                <div className="space-y-3 mt-2">
                  {paymentMethods.map((method) => (
                    <label
                      key={method.id}
                      className={`flex items-center gap-4 cursor-pointer rounded-xl border-2 p-4 transition-all hover:scale-[1.01] ${
                        formData.paymentMethod === method.id
                          ? "border-indigo-500 bg-indigo-500/10"
                          : "border-gray-700 hover:border-indigo-500/40"
                      }`}
                    >
                      <span className="text-3xl">{method.icon}</span>
                      <div className="flex-1">
                        <p className="text-white font-semibold">{method.name}</p>
                        <p className="text-gray-400 text-sm">{method.desc}</p>
                      </div>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method.id}
                        checked={formData.paymentMethod === method.id}
                        onChange={handleChange}
                        className="h-5 w-5 accent-indigo-500"
                      />
                    </label>
                  ))}
                </div>

                {/* UPI Payment Details */}
                {formData.paymentMethod === "UPI" && (
                  <div className="mt-6 space-y-4 rounded-xl bg-purple-500/10 border border-purple-500/20 p-6">
                    <div>
                      <label className="block text-sm font-medium text-purple-300 mb-2">📱 UPI ID *</label>
                      <input
                        type="text"
                        name="upiDetails.upiId"
                        value={formData.upiDetails.upiId}
                        onChange={handleChange}
                        placeholder="yourname@upi"
                        className="w-full rounded-xl bg-gray-900/60 px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 border border-gray-700"
                      />
                      <p className="text-xs text-purple-400 mt-1">e.g., yourname@okhdfcbank or yourname@googlepay</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-purple-300 mb-2">🔐 UTR Number *</label>
                      <input
                        type="text"
                        name="upiDetails.utrNo"
                        value={formData.upiDetails.utrNo}
                        onChange={handleChange}
                        placeholder="Enter 12-digit UTR number"
                        maxLength={12}
                        className="w-full rounded-xl bg-gray-900/60 px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 border border-gray-700"
                      />
                      <p className="text-xs text-purple-400 mt-1">You'll receive this after making the payment</p>
                    </div>

                    {/* QR Code Display */}
                    <div className="mt-4 pt-4 border-t border-purple-500/20">
                      <p className="text-sm font-medium text-purple-300 mb-3">📷 Scan QR Code to Pay</p>
                      <div className="flex justify-center">
                        <div className="bg-white p-3 rounded-lg">
                          <img
                            src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=9668477412@axl&pn=NishikantaJena&am=1000&tn=Order%20Payment"
                            alt="UPI QR Code"
                            className="w-48 h-48 object-contain"
                          />
                        </div>
                      </div>
                      <p className="text-xs text-gray-400 text-center mt-3">
                        Use any UPI app to scan and complete payment
                      </p>
                    </div>
                  </div>
                )}

                {/* Card Payment Notice */}
                {formData.paymentMethod === "Card" && (
                  <div className="mt-4 rounded-xl bg-blue-500/10 border border-blue-500/20 p-4">
                    <p className="text-blue-300 text-sm">
                      💳 You'll be redirected to the payment page to enter your card details
                    </p>
                  </div>
                )}

                {/* COD Notice */}
                {formData.paymentMethod === "COD" && (
                  <div className="mt-4 rounded-xl bg-green-500/10 border border-green-500/20 p-4">
                    <p className="text-green-300 text-sm">
                      💵 Keep ₹{orderSummary.total.toFixed(2)} ready at the time of delivery
                    </p>
                  </div>
                )}

                <div className="mt-6 flex justify-between">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    className="px-6 py-3 rounded-xl bg-gray-700 text-white font-medium hover:bg-gray-600 transition-colors"
                  >
                    ← Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentStep(3)}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium hover:shadow-lg hover:shadow-indigo-500/25 transition-all"
                  >
                    Review Order →
                  </button>
                </div>
              </div>

              {/* ── STEP 3: Review & Confirm ── */}
              <div className={`relative rounded-2xl bg-gray-800/30 backdrop-blur-sm p-6 sm:p-8 border transition-all ${
                currentStep >= 3 ? "border-indigo-500/30" : "border-gray-700/50 opacity-50 pointer-events-none"
              }`}>
                <div className="absolute -top-3 left-6">
                  <span className="px-4 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-medium">
                    Step 3 · Confirm
                  </span>
                </div>

                <div className="space-y-5 mt-2">

                  {/* Items preview */}
                  <div className="rounded-xl bg-gray-900/50 p-4">
                    <h3 className="font-semibold text-white mb-3">🛍️ Order Items</h3>
                    <div className="space-y-3 max-h-52 overflow-y-auto pr-1">
                      {cartItems.map((item, i) => (
                        <div key={i} className="flex items-center gap-3 p-2 hover:bg-white/5 rounded-lg">
                          <div className="h-14 w-14 shrink-0 rounded-lg bg-gray-800 overflow-hidden">
                            <img
                              src={
                                item.productId?.image
                                  ? `http://localhost:3000/${item.productId.image}`
                                  : "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80"
                              }
                              alt={item.productId?.productName}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-white text-sm font-medium truncate">{item.productId?.productName}</p>
                            <p className="text-gray-400 text-xs">Qty: {item.quantity}</p>
                          </div>
                          <p className="text-indigo-400 font-semibold text-sm shrink-0">
                            ₹{(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Shipping preview */}
                  <div className="rounded-xl bg-gray-900/50 p-4">
                    <h3 className="font-semibold text-white mb-2">📍 Shipping To</h3>
                    <p className="text-white text-sm">{formData.shippingAddress.fullName}</p>
                    <p className="text-gray-300 text-sm">{formData.shippingAddress.address}</p>
                    <p className="text-gray-400 text-sm">
                      {formData.shippingAddress.city}, {formData.shippingAddress.state} — {formData.shippingAddress.pincode}
                    </p>
                    <p className="text-gray-400 text-sm">📞 {formData.shippingAddress.phone}</p>
                  </div>

                  {/* Payment preview */}
                  <div className="rounded-xl bg-gray-900/50 p-4">
                    <h3 className="font-semibold text-white mb-3">💳 Payment</h3>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl">{paymentMethods.find(m => m.id === formData.paymentMethod)?.icon}</span>
                      <span className="text-white">{paymentMethods.find(m => m.id === formData.paymentMethod)?.name}</span>
                    </div>
                    {formData.paymentMethod === "UPI" && (
                      <div className="mt-3 pt-3 border-t border-gray-700 space-y-1">
                        <p className="text-gray-400 text-sm">UPI ID: <span className="text-indigo-400 font-medium">{formData.upiDetails.upiId}</span></p>
                        <p className="text-gray-400 text-sm">UTR No: <span className="text-indigo-400 font-medium">{formData.upiDetails.utrNo}</span></p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="px-6 py-3 rounded-xl bg-gray-700 text-white font-medium hover:bg-gray-600 transition-colors"
                  >
                    ← Back
                  </button>
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold hover:shadow-lg hover:shadow-indigo-500/25 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
                  >
                    {isProcessing ? (
                      <>
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                        Processing...
                      </>
                    ) : (
                      `Place Order · ₹${orderSummary.total.toFixed(2)}`
                    )}
                  </button>
                </div>
              </div>

            </form>
          </div>

          {/* ══════════════════════════════════════
              RIGHT COLUMN — Order Summary
          ══════════════════════════════════════ */}
          <div className="lg:col-span-1 mt-6 lg:mt-0">
            <div className="sticky top-6 space-y-4">

              {/* Summary card */}
              <div className="rounded-2xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700/50 p-6">
                <h2 className="text-xl font-bold text-white mb-5">Order Summary</h2>

                {/* Items list */}
                <div className="space-y-3 mb-5">
                  {cartItems.slice(0, 4).map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="h-12 w-12 shrink-0 rounded-lg bg-gray-800 overflow-hidden">
                        <img
                          src={
                            item.productId?.image
                              ? `http://localhost:3000/${item.productId.image}`
                              : "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80"
                          }
                          alt={item.productId?.productName}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm font-medium truncate">{item.productId?.productName}</p>
                        <div className="flex justify-between items-center">
                          <p className="text-gray-400 text-xs">× {item.quantity}</p>
                          <p className="text-indigo-400 text-sm font-semibold">₹{(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                  {cartItems.length > 4 && (
                    <p className="text-gray-400 text-sm text-center">+{cartItems.length - 4} more items</p>
                  )}
                </div>

                {/* Price breakdown */}
                <div className="border-t border-gray-700 pt-4 space-y-2">
                  <div className="flex justify-between text-gray-300 text-sm">
                    <span>Subtotal ({cartItems.length} items)</span>
                    <span>₹{orderSummary.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-300 text-sm">
                    <span>Shipping</span>
                    <span className={orderSummary.shipping === 0 ? "text-green-400" : ""}>
                      {orderSummary.shipping === 0 ? "FREE" : `₹${orderSummary.shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-300 text-sm">
                    <span>GST (18%)</span>
                    <span>₹{orderSummary.tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center border-t border-gray-700 pt-3 mt-1">
                    <span className="text-white font-bold text-lg">Total</span>
                    <span className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                      ₹{orderSummary.total.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Free shipping nudge */}
                {orderSummary.shipping > 0 && (
                  <div className="mt-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20 p-3">
                    <p className="text-yellow-400 text-xs text-center">
                      🚚 Add ₹{(999 - orderSummary.subtotal).toFixed(2)} more for FREE shipping!
                    </p>
                  </div>
                )}

                {/* Security badges */}
                <div className="mt-5 pt-5 border-t border-gray-700 flex justify-around">
                  <div className="text-center">
                    <div className="h-8 w-8 mx-auto mb-1 rounded-full bg-green-500/20 flex items-center justify-center">
                      <span className="text-green-400 text-xs">🔒</span>
                    </div>
                    <p className="text-xs text-gray-400">Secure</p>
                  </div>
                  <div className="text-center">
                    <div className="h-8 w-8 mx-auto mb-1 rounded-full bg-blue-500/20 flex items-center justify-center">
                      <span className="text-blue-400 text-xs">🛡️</span>
                    </div>
                    <p className="text-xs text-gray-400">Encrypted</p>
                  </div>
                  <div className="text-center">
                    <div className="h-8 w-8 mx-auto mb-1 rounded-full bg-purple-500/20 flex items-center justify-center">
                      <span className="text-purple-400 text-xs">↩️</span>
                    </div>
                    <p className="text-xs text-gray-400">Easy Returns</p>
                  </div>
                </div>
              </div>

              {/* Help card */}
              <div className="rounded-2xl bg-indigo-500/5 border border-indigo-500/20 p-4">
                <div className="flex items-start gap-3">
                  <div className="h-9 w-9 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0">
                    <span className="text-indigo-400">❓</span>
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">Need help?</p>
                    <p className="text-gray-400 text-xs mt-1">support@marketplace.com</p>
                    <button
                      type="button"
                      onClick={() => navigate("/")}
                      className="text-indigo-400 hover:text-indigo-300 text-xs mt-1"
                    >
                      View FAQs →
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Checkout;