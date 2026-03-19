import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

function AllProducts() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [showFilters, setShowFilters] = useState(false);
  const navigate = useNavigate();

  const categories = [
    { name: "All", icon: "📦", color: "bg-gradient-to-r from-gray-600 to-gray-800" },
    { name: "Electronics", icon: "💻", color: "bg-gradient-to-r from-blue-500 to-cyan-500" },
    { name: "Fashion", icon: "👗", color: "bg-gradient-to-r from-pink-500 to-rose-500" },
    { name: "Home & Living", icon: "🏠", color: "bg-gradient-to-r from-emerald-500 to-green-500" },
    { name: "Sports", icon: "⚽", color: "bg-gradient-to-r from-orange-500 to-amber-500" },
    { name: "Books", icon: "📚", color: "bg-gradient-to-r from-purple-500 to-indigo-500" },
    { name: "Beauty", icon: "💄", color: "bg-gradient-to-r from-red-500 to-pink-500" },
    { name: "Toys", icon: "🎮", color: "bg-gradient-to-r from-yellow-500 to-orange-500" },
    { name: "Automotive", icon: "🚗", color: "bg-gradient-to-r from-gray-500 to-slate-500" },
  ];

  const sortOptions = [
    { value: "featured", label: "Featured" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "newest", label: "Newest" },
  ];

  // ---------------- API CALL ----------------
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      setError("");
      const res = await axios.get("https://online-marketplace-yqlm.onrender.com/api/fetchProducts");
      
      const productData = Array.isArray(res.data) ? res.data : [];
      setProducts(productData);
      setFilteredProducts(productData);
      
      // Set max price from products
      const maxPrice = Math.max(...productData.map(p => parseFloat(p.price) || 0));
      setPriceRange([0, maxPrice > 10000 ? maxPrice : 10000]);
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Failed to load products. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // ---------------- FILTER LOGIC ----------------
  useEffect(() => {
    let filtered = [...products];

    // Filter by category
    if (selectedCategory !== "All") {
      filtered = filtered.filter(product => 
        product.category?.toLowerCase().includes(selectedCategory.toLowerCase())
      );
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.productName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by price range
    filtered = filtered.filter(product => {
      const price = parseFloat(product.price) || 0;
      return price >= priceRange[0] && price <= priceRange[1];
    });

    // Sort products
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => (parseFloat(a.price) || 0) - (parseFloat(b.price) || 0));
        break;
      case "price-high":
        filtered.sort((a, b) => (parseFloat(b.price) || 0) - (parseFloat(a.price) || 0));
        break;
      case "newest":
        filtered.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
        break;
      default:
        // Featured (default order)
        break;
    }

    setFilteredProducts(filtered);
  }, [selectedCategory, searchQuery, sortBy, priceRange, products]);

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    // Add to cart logic here
    console.log("Add to cart:", product);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-square w-full bg-gray-800 rounded-lg mb-3"></div>
                <div className="h-3 bg-gray-800 rounded mb-2"></div>
                <div className="h-4 bg-gray-800 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black flex items-center justify-center pt-20 px-4">
        <div className="text-center w-full max-w-sm">
          <div className="h-20 w-20 mx-auto mb-4">
            <div className="h-full w-full rounded-full bg-gradient-to-r from-red-500/20 to-pink-500/20 flex items-center justify-center">
              <svg className="h-10 w-10 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.282 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
          </div>
          <p className="text-red-400 text-base mb-4">{error}</p>
          <button
            onClick={fetchProducts}
            className="px-5 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-full font-semibold hover:opacity-90 transition-opacity text-sm"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black pt-20">
      {/* Hero Header - Compact */}
      <div className="relative bg-gradient-to-r from-indigo-900/20 via-purple-900/20 to-pink-900/20">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative mx-auto max-w-7xl px-4 py-8 sm:py-10">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-white mb-2">Discover Products</h1>
            <p className="text-gray-300 text-sm">Browse premium products from trusted sellers</p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-3 sm:px-4 py-4">
        {/* Search and Filters - Compact Bar */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start sm:items-center">
            {/* Search Bar - Compact */}
            <div className="w-full sm:flex-1">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-lg bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-indigo-500 backdrop-blur-sm border border-white/10"
                />
                <svg
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            {/* Controls - Compact */}
            <div className="flex gap-2 w-full sm:w-auto">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-1.5 px-3 py-2 bg-white/5 rounded-lg text-white hover:bg-white/10 transition-colors backdrop-blur-sm border border-white/10 text-sm flex-1 sm:flex-none justify-center"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
                <span>Filters</span>
              </button>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 bg-white/5 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 backdrop-blur-sm border border-white/10 text-sm flex-1 sm:flex-none"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Filters Panel - Compact */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3 overflow-hidden"
              >
                <div className="bg-white/5 rounded-lg p-4 backdrop-blur-sm border border-white/10">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-white font-semibold mb-2 text-sm">Price Range</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs text-gray-400">
                          <span>₹{priceRange[0]}</span>
                          <span>₹{priceRange[1]}</span>
                        </div>
                        <div className="flex gap-2">
                          <input
                            type="range"
                            min="0"
                            max={priceRange[1]}
                            value={priceRange[0]}
                            onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                            className="flex-1 h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                          />
                        </div>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-2 text-sm">Quick Filters</h3>
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          onClick={() => setPriceRange([0, 1000])}
                          className="px-2.5 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-xs hover:bg-indigo-500/30 transition-colors"
                        >
                          Under ₹1k
                        </button>
                        <button
                          onClick={() => setPriceRange([0, 500])}
                          className="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-xs hover:bg-emerald-500/30 transition-colors"
                        >
                          Budget
                        </button>
                        <button
                          onClick={() => setPriceRange([5000, 10000])}
                          className="px-2.5 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs hover:bg-purple-500/30 transition-colors"
                        >
                          Premium
                        </button>
                        <button
                          onClick={() => {
                            setSearchQuery("");
                            setSelectedCategory("All");
                            setPriceRange([0, 10000]);
                          }}
                          className="px-2.5 py-1 bg-gray-500/20 text-gray-300 rounded-full text-xs hover:bg-gray-500/30 transition-colors"
                        >
                          Clear All
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Categories - Compact Horizontal Scroll */}
        <div className="mb-4">
          <div className="flex gap-1.5 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => setSelectedCategory(category.name)}
                className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 transition-all duration-200 text-xs ${
                  selectedCategory === category.name
                    ? `${category.color} text-white shadow`
                    : "bg-white/5 text-gray-300 hover:bg-white/10"
                }`}
              >
                <span className="text-sm">{category.icon}</span>
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Results Info - Compact */}
        <div className="mb-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-white">
                {selectedCategory === "All" ? "All Products" : selectedCategory}
              </h2>
              <p className="text-gray-400 text-xs">
                {filteredProducts.length} products
              </p>
            </div>
          </div>
        </div>

        {/* Products Grid - 3-4 columns on mobile */}
        {filteredProducts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <div className="h-16 w-16 mx-auto mb-4">
              <div className="h-full w-full rounded-full bg-gradient-to-r from-gray-700/20 to-gray-800/20 flex items-center justify-center">
                <svg className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">No products found</h3>
            <p className="text-gray-400 text-sm mb-4">
              Try adjusting your search or filter
            </p>
          </motion.div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4"
          >
            <AnimatePresence>
              {filteredProducts.map((product) => (
                <motion.div
                  key={product._id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => handleProductClick(product._id)}
                  className="group relative bg-gradient-to-b from-gray-800/30 to-gray-900/30 rounded-lg overflow-hidden cursor-pointer backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-200"
                >
                  {/* Product Image */}
                  <div className="aspect-square relative overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900">
                    <img
                      alt={product.productName}
                      src={
                        product.image 
                          ? `https://online-marketplace-yqlm.onrender.com/${product.image}` 
                          : 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
                      }
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80';
                      }}
                    />
                    
                    {/* Badges - Compact */}
                    <div className="absolute top-1.5 left-1.5">
                      <span className="px-1.5 py-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-semibold rounded">
                        {product.category?.split(' ')[0] || "Item"}
                      </span>
                    </div>
                    
                    {/* Stock Badge - Compact */}
                    <div className="absolute top-1.5 right-1.5">
                      <span className={`px-1.5 py-0.5 text-xs font-semibold rounded ${
                        product.stockQuantity > 0 
                          ? 'bg-emerald-500/90 text-white' 
                          : 'bg-red-500/90 text-white'
                      }`}>
                        {product.stockQuantity > 0 ? 'In Stock' : 'Out'}
                      </span>
                    </div>
                  </div>

                  {/* Product Info - Compact */}
                  <div className="p-2.5">
                    <h3 className="text-xs font-semibold text-white line-clamp-1 mb-1">
                      {product.productName}
                    </h3>
                    
                    {/* Price and Action */}
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-bold text-white">
                        ₹{parseFloat(product.price || 0).toFixed(2)}
                      </div>
                      
                      <button
                        onClick={(e) => handleAddToCart(e, product)}
                        disabled={product.stockQuantity <= 0}
                        className="p-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
                      >
                        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                      </button>
                    </div>
                    
                    {/* Rating - Compact */}
                    <div className="flex items-center gap-0.5 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`h-2.5 w-2.5 ${i < (product.rating || 4) ? 'text-yellow-400' : 'text-gray-600'}`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                      <span className="text-gray-400 text-xs ml-0.5">
                        ({product.reviewCount || 0})
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Load More Button - Only show on desktop */}
        {filteredProducts.length > 0 && filteredProducts.length < products.length && (
          <div className="text-center mt-6 hidden sm:block">
            <button className="px-6 py-2 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-full font-semibold hover:opacity-90 transition-opacity border border-white/10 text-sm">
              Load More Products
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default AllProducts;
