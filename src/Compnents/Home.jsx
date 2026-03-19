


import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const navigate = useNavigate();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);

  const carouselSlides = [
    {
      title: "Welcome to Our Marketplace",
      subtitle: "Discover Amazing Products",
      description: "Shop from our wide selection of quality items at unbeatable prices",
      buttonText: "Shop Now",
      buttonLink: "/products",
      bgColor: "from-amber-300/50 via-sky-300/50 to-fuchsia-300/50",
      image: "https://img.freepik.com/premium-photo/cheerful-market-scene-featuring-two-women-front-vibrant-yellow-shop-showcasing-colorful_747092-3473.jpg?w=2000"
    },
    {
      title: "Exclusive Deals",
      subtitle: "Up to 50% Off",
      description: "Limited time offers on selected products. Don't miss out!",
      buttonText: "View Deals",
      buttonLink: "/products?category=sale",
      bgColor: "from-orange-900/90 to-red-900/90",
      image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
    },
    {
      title: "Premium Quality",
      subtitle: "Trusted Sellers",
      description: "Browse products from verified sellers you can trust",
      buttonText: "Meet Sellers",
      buttonLink: "/marketPlace",
      bgColor: "from-emerald-900/90 to-cyan-900/90",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
    },
  ];

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  // Auto-slide carousel every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [carouselSlides.length]);

  const fetchFeaturedProducts = async () => {
    try {
      const res = await axios.get("https://online-marketplace-yqlm.onrender.com/api/fetchProducts");
      // Get first 8 products as featured
      setFeaturedProducts(res.data.slice(0, 8));
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const categories = [
    { 
      name: "Electronics", 
      icon: "💻", 
      count: "128+ Products", 
      color: "from-blue-500 via-cyan-500 to-blue-600",
      bgColor: "bg-gradient-to-br from-blue-500/20 to-blue-700/20",
      description: "Latest gadgets & devices"
    },
    { 
      name: "Fashion", 
      icon: "👗", 
      count: "256+ Products", 
      color: "from-pink-500 via-rose-500 to-pink-600",
      bgColor: "bg-gradient-to-br from-pink-500/20 to-rose-700/20",
      description: "Trendy clothing & accessories"
    },
    { 
      name: "Home & Living", 
      icon: "🏠", 
      count: "189+ Products", 
      color: "from-emerald-500 via-green-500 to-emerald-600",
      bgColor: "bg-gradient-to-br from-emerald-500/20 to-green-700/20",
      description: "Furniture & decor items"
    },
    { 
      name: "Sports & Fitness", 
      icon: "⚽", 
      count: "97+ Products", 
      color: "from-orange-500 via-amber-500 to-orange-600",
      bgColor: "bg-gradient-to-br from-orange-500/20 to-amber-700/20",
      description: "Gear & equipment"
    },
    { 
      name: "Books & Media", 
      icon: "📚", 
      count: "342+ Products", 
      color: "from-purple-500 via-indigo-500 to-purple-600",
      bgColor: "bg-gradient-to-br from-purple-500/20 to-indigo-700/20",
      description: "Books, music & movies"
    },
    { 
      name: "Beauty & Health", 
      icon: "💄", 
      count: "215+ Products", 
      color: "from-red-500 via-pink-500 to-red-600",
      bgColor: "bg-gradient-to-br from-red-500/20 to-pink-700/20",
      description: "Cosmetics & wellness"
    },
    { 
      name: "Toys & Games", 
      icon: "🎮", 
      count: "178+ Products", 
      color: "from-yellow-500 via-amber-500 to-yellow-600",
      bgColor: "bg-gradient-to-br from-yellow-500/20 to-amber-700/20",
      description: "Fun for all ages"
    },
    { 
      name: "Automotive", 
      icon: "🚗", 
      count: "89+ Products", 
      color: "from-gray-500 via-slate-500 to-gray-600",
      bgColor: "bg-gradient-to-br from-gray-500/20 to-slate-700/20",
      description: "Car accessories & parts"
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselSlides.length) % carouselSlides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const stats = [
    { value: "10K+", label: "Happy Customers" },
    { value: "2K+", label: "Verified Sellers" },
    { value: "50K+", label: "Products Sold" },
    { value: "24/7", label: "Support" },
  ];

  return (
    <div className="bg-gradient-to-b from-gray-900 via-gray-900 to-black min-h-screen">
      {/* Hero Carousel */}
      <div className="relative h-[70vh] overflow-hidden">
        {carouselSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <div className={`absolute inset-0 bg-gradient-to-r ${slide.bgColor}`}>
              <img
                src={slide.image}
                alt={slide.title}
                className="h-full w-full object-cover mix-blend-overlay"
              />
            </div>
            
            <div className="relative h-full flex items-center">
              <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="max-w-2xl">
                  <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight">
                    {slide.title}
                  </h1>
                  <p className="text-xl md:text-2xl text-white/90 mb-6 font-semibold">
                    {slide.subtitle}
                  </p>
                  <p className="text-lg text-white/80 mb-8">
                    {slide.description}
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <button
                      onClick={() => navigate(slide.buttonLink)}
                      className="px-8 py-4 bg-white text-gray-900 rounded-full font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
                    >
                      {slide.buttonText}
                    </button>
                    <button
                      onClick={() => navigate('/products')}
                      className="px-8 py-4 border-2 border-white/30 text-white rounded-full font-semibold hover:bg-white/10 transition-all backdrop-blur-sm"
                    >
                      Browse All Products
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Carousel Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 backdrop-blur-sm p-4 rounded-full text-white hover:bg-black/60 transition-all z-10"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 backdrop-blur-sm p-4 rounded-full text-white hover:bg-black/60 transition-all z-10"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3 z-10">
          {carouselSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'w-8 bg-white'
                  : 'w-2 bg-white/50 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-gray-900 to-black py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Categories Section - Redesigned */}
      <div className="py-20 bg-gray-900/50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Explore Categories
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Discover products across diverse categories that suit your lifestyle
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category) => (
              <div
                key={category.name}
                onClick={() => navigate(`/products?category=${category.name.toLowerCase()}`)}
                className="group relative overflow-hidden rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:scale-[1.02]"
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 ${category.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                
                {/* Border Gradient */}
                <div className={`absolute inset-0 rounded-2xl p-[1px] bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}>
                  <div className="absolute inset-0 bg-gray-900 rounded-2xl"></div>
                </div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="mb-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 group-hover:scale-110 transition-transform duration-300">
                      <span className="text-3xl">{category.icon}</span>
                    </div>
                  </div>

                  {/* Category Name */}
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-white/90">
                    {category.name}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 text-sm mb-4">
                    {category.description}
                  </p>

                  {/* Product Count */}
                  {/* <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold bg-gradient-to-r from-gray-800 to-gray-900 px-3 py-1 rounded-full text-gray-300">
                      {category.count}
                    </span>
                    <span className="text-gray-400 group-hover:text-white transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div> */}
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>

          {/* View All Categories Button */}
          <div className="text-center mt-12">
            <button
              onClick={() => navigate('/categories')}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg"
            >
              <span>View All Categories</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Featured Products */}
      <div className="py-20 bg-black/50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-4">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Featured Products
              </h2>
              <p className="text-xl text-gray-400">
                Handpicked items just for you
              </p>
            </div>
            <button
              onClick={() => navigate('/products')}
              className="px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-full font-semibold hover:opacity-90 transition-all"
            >
              View All Products
            </button>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-square bg-gray-800 rounded-2xl mb-4"></div>
                  <div className="h-4 bg-gray-800 rounded mb-2"></div>
                  <div className="h-6 bg-gray-800 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {featuredProducts.map((product) => (
                <div
                  key={product._id}
                  onClick={() => navigate(`/product/${product._id}`)}
                  className="group cursor-pointer"
                >
                  <div className="aspect-square overflow-hidden rounded-2xl bg-gray-900 mb-4 relative">
                    <img
                      src={product.image ? `http://localhost:3000/${product.image}` : 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'}
                      alt={product.productName}
                      className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm">
                      New
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2 line-clamp-1">
                    {product.productName}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-white">
                      ₹{parseFloat(product.price).toFixed(2)}
                    </span>
                    <button className="text-indigo-400 hover:text-indigo-300 transition-colors">
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Features */}
      <div className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Why Choose Us?
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              We provide the best shopping experience with our premium features
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800">
              <div className="h-12 w-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6">
                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Quality Guaranteed</h3>
              <p className="text-gray-400">
                Every product is thoroughly vetted for quality and authenticity by our team.
              </p>
            </div>

            <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800">
              <div className="h-12 w-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mb-6">
                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Fast Delivery</h3>
              <p className="text-gray-400">
                Get your products delivered within 2-3 business days with our express shipping.
              </p>
            </div>

            <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800">
              <div className="h-12 w-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-6">
                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Secure Payments</h3>
              <p className="text-gray-400">
                Your payment information is encrypted and protected with bank-level security.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="py-20 bg-gradient-to-r from-indigo-900/30 to-purple-900/30">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Stay Updated
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Subscribe to our newsletter for exclusive deals and updates
          </p>
          <div className="max-w-md mx-auto">
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
              <button className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-full font-semibold hover:opacity-90 transition-all whitespace-nowrap">
                Subscribe
              </button>
            </div>
            <p className="text-sm text-gray-400 mt-4">
              By subscribing, you agree to our Privacy Policy
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;

