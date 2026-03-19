



import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Marketplace() {
  const [sellers, setSellers] = useState([]);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedSeller, setSelectedSeller] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const productsRes = await axios.get('https://online-marketplace-yqlm.onrender.com/api/fetchProducts');
      const allProducts = productsRes.data;
      setProducts(allProducts);

      const sellerMap = {};
      
      for (const product of allProducts) {
        if (product.sellerId) {
          if (!sellerMap[product.sellerId]) {
            try {
              const sellerRes = await axios.get(`https://online-marketplace-yqlm.onrender.com/api/user/${product.sellerId}`);
              sellerMap[product.sellerId] = {
                ...sellerRes.data,
                products: []
              };
            } catch (err) {
              sellerMap[product.sellerId] = {
                _id: product.sellerId,
                name: product.name || 'Unknown Seller',
                email: 'seller@example.com',
                products: []
              };
            }
          }
          sellerMap[product.sellerId].products.push(product);
        }
      }

      setSellers(Object.values(sellerMap));
    } catch (err) {
      console.error('Error fetching marketplace data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredSellers = sellers.filter(seller => {
    if (!searchQuery) return true;
    return seller.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
           seller.products.some(p => p.productName.toLowerCase().includes(searchQuery.toLowerCase()));
  });

  const displayedProducts = selectedSeller
    ? selectedSeller.products
    : products;

  const getRatingColor = (sellerName) => {
    const colors = [
      'from-blue-500 to-cyan-400',
      'from-purple-500 to-pink-500',
      'from-orange-500 to-red-500',
      'from-green-500 to-emerald-400',
      'from-indigo-500 to-purple-600'
    ];
    const index = sellerName.length % colors.length;
    return colors[index];
  };

  const LoadingSkeleton = () => (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 animate-pulse">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="h-10 bg-gray-800 rounded-lg w-1/3 mx-auto mb-8"></div>
        <div className="h-6 bg-gray-800 rounded w-1/4 mx-auto mb-12"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-gray-800 rounded-xl h-80"></div>
          ))}
        </div>
      </div>
    </div>
  );

  if (isLoading) {
    return <LoadingSkeleton />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:py-12 sm:px-6 lg:py-16 lg:px-8">
        
        {/* Hero Section */}
        <div className="mb-10 sm:mb-16 text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 mb-6">
            <span className="h-2 w-2 rounded-full bg-indigo-400 animate-pulse"></span>
            <span className="text-sm text-indigo-300">Live Marketplace</span>
          </div>
          
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
              Discover
            </span>
            <span className="text-white block mt-2">Unique Products</span>
          </h1>
          
          <p className="mt-6 text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Explore {products.length} premium products from {sellers.length} verified sellers
          </p>

          {/* Stats */}
          <div className="mt-10 flex flex-wrap justify-center gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-white">{sellers.length}</div>
              <div className="text-sm text-gray-400">Verified Sellers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">{products.length}</div>
              <div className="text-sm text-gray-400">Total Products</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">
                {Math.max(...products.map(p => parseFloat(p.price) || 0)).toFixed(0)}
              </div>
              <div className="text-sm text-gray-400">Highest Value</div>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-10 sm:mb-12 max-w-2xl mx-auto">
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative">
              <input
                type="text"
                placeholder="Search sellers, products, or categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-2xl bg-gray-800/50 backdrop-blur-sm px-6 py-4 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 border border-gray-700"
              />
              <svg
                className="absolute right-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8 sm:mb-10">
          <div className="flex flex-wrap gap-2 sm:gap-4 justify-center">
            <button
              onClick={() => { setSelectedSeller(null); setActiveTab("all"); }}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                !selectedSeller && activeTab === "all"
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25'
                  : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50'
              }`}
            >
              All Products
            </button>
            <button
              onClick={() => setActiveTab("sellers")}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === "sellers"
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25'
                  : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50'
              }`}
            >
              Top Sellers
            </button>
          </div>
        </div>

        {/* Sellers Section */}
        {(activeTab === "sellers" || !selectedSeller) && (
          <div className="mb-12 sm:mb-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                {selectedSeller ? "" : "Featured Sellers"}
              </h2>
              <div className="flex gap-2">
                <button className="p-2 rounded-lg bg-gray-800/50 hover:bg-gray-700/50">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button className="p-2 rounded-lg bg-gray-800/50 hover:bg-gray-700/50">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
              {filteredSellers.map((seller) => (
                <div
                  key={seller._id}
                  onClick={() => setSelectedSeller(seller)}
                  className="group relative cursor-pointer"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-0 group-hover:opacity-70 transition duration-1000 group-hover:duration-200"></div>
                  <div className="relative bg-gray-800/30 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 group-hover:border-indigo-500/50 transition-all duration-300 hover:scale-[1.02]">
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`relative flex-shrink-0`}>
                        <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${getRatingColor(seller.name)} flex items-center justify-center text-xl font-bold text-white shadow-lg`}>
                          {seller.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full bg-green-500 border-2 border-gray-800 flex items-center justify-center">
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-lg font-semibold text-white truncate">{seller.name}</h3>
                        <p className="text-sm text-gray-400 truncate">{seller.email}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex text-amber-400">
                            {[...Array(5)].map((_, i) => (
                              <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                          <span className="text-xs text-gray-500">4.8</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-6">
                      <div>
                        <div className="text-2xl font-bold text-white">{seller.products.length}</div>
                        <div className="text-xs text-gray-400">Products</div>
                      </div>
                      <div className="px-4 py-2 rounded-lg bg-indigo-500/10 group-hover:bg-indigo-500/20 transition-colors">
                        <span className="text-sm font-medium text-indigo-300">View Store</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Selected Seller Banner */}
        {selectedSeller && (
          <div className={`mb-10 relative overflow-hidden rounded-3xl bg-gradient-to-r ${getRatingColor(selectedSeller.name)} p-1`}>
            <div className="relative bg-gray-900/95 backdrop-blur-sm rounded-2xl p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4 sm:gap-6">
                  <div className="relative">
                    <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-2xl bg-white flex items-center justify-center text-3xl sm:text-4xl font-bold text-gray-900 shadow-xl">
                      {selectedSeller.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 border-2 border-gray-900 flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-white">{selectedSeller.name}</h2>
                    <p className="text-gray-300 mt-1">{selectedSeller.email}</p>
                    <div className="flex items-center gap-4 mt-3">
                      <span className="inline-flex items-center gap-1 text-sm text-gray-300">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                        </svg>
                        {selectedSeller.products.length} products
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedSeller(null)}
                  className="px-6 py-3 rounded-xl bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors border border-white/20 font-medium"
                >
                  Browse All Sellers
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Products Grid */}
        <div className="mb-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                {selectedSeller ? `${selectedSeller.name}'s Collection` : 'Featured Products'}
              </h2>
              <p className="text-gray-400 mt-2">Handpicked quality products for you</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="px-4 py-2 rounded-xl bg-gray-800/50 border border-gray-700">
                <span className="text-sm text-gray-300">{displayedProducts.length} items</span>
              </div>
              <select className="px-4 py-2 rounded-xl bg-gray-800/50 border border-gray-700 text-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option>Sort by: Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest First</option>
              </select>
            </div>
          </div>

          {displayedProducts.length === 0 ? (
            <div className="text-center py-16 sm:py-24">
              <div className="mx-auto max-w-md">
                <div className="h-40 w-40 mx-auto mb-6 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl flex items-center justify-center">
                  <svg className="h-20 w-20 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">No products found</h3>
                <p className="text-gray-400 mb-6">Try adjusting your search or browse all sellers</p>
                <button
                  onClick={() => { setSelectedSeller(null); setSearchQuery(""); }}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium hover:shadow-lg hover:shadow-indigo-500/25 transition-all"
                >
                  Browse All Products
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
              {displayedProducts.map((product) => (
                <div
                  key={product._id}
                  onClick={() => navigate(`/product/${product._id}`)}
                  className="group relative cursor-pointer"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-indigo-500/20 group-hover:via-purple-500/20 group-hover:to-pink-500/20 rounded-2xl blur transition duration-1000 group-hover:duration-200"></div>
                  <div className="relative bg-gray-800/30 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700/50 group-hover:border-indigo-500/50 transition-all duration-300 hover:scale-[1.02]">
                    {/* Product Image */}
                    <div className="aspect-square overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900">
                      <img
                        alt={product.productName}
                        src={product.image ? `http://localhost:3000/${product.image}` : 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80'}
                        className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80';
                        }}
                      />
                      <div className="absolute top-3 right-3">
                        <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          product.stockQuantity > 10 
                            ? 'bg-green-500/20 text-green-300' 
                            : product.stockQuantity > 0 
                            ? 'bg-amber-500/20 text-amber-300'
                            : 'bg-red-500/20 text-red-300'
                        }`}>
                          {product.stockQuantity > 0 ? `${product.stockQuantity} left` : 'Sold out'}
                        </div>
                      </div>
                    </div>

                    {/* Product Details */}
                    <div className="p-4 sm:p-5">
                      <h3 className="text-lg font-semibold text-white truncate mb-2">
                        {product.productName}
                      </h3>
                      <p className="text-sm text-gray-400 line-clamp-2 mb-4 min-h-[40px]">
                        {product.description || "Premium quality product"}
                      </p>
                      
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <div className="text-2xl font-bold text-white">
                            ₹{parseFloat(product.price).toLocaleString()}
                          </div>
                          <div className="text-xs text-gray-500">Incl. GST</div>
                        </div>
                        <button className="h-10 w-10 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                          </svg>
                        </button>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gray-800 text-xs font-medium text-gray-300">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M17.707 9.293a1 1 0 010 1.414l-7 7a1 1 0 01-1.414 0l-7-7A1 1 0 019.293 9.293L10 10.586l6.293-6.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          {product.category || "Uncategorized"}
                        </span>
                        <div className="flex items-center gap-1">
                          {[...Array(4)].map((_, i) => (
                            <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                          <svg className="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* View More Button */}
        {displayedProducts.length > 0 && !selectedSeller && (
          <div className="text-center mb-8">
            <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-gray-800 to-gray-900 text-gray-300 font-medium hover:text-white hover:from-gray-700 hover:to-gray-800 transition-all border border-gray-700 hover:border-gray-600">
              Load More Products
              <svg className="inline-block ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Marketplace;