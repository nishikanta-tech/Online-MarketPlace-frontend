


import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function AboutCompany() {
  const navigate = useNavigate();

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    whileInView: {
      transition: {
        staggerChildren: 0.1
      }
    },
    viewport: { once: true }
  };

  const stats = [
    { id: 1, name: 'Products Available', value: '10,000+', icon: '📦' },
    { id: 2, name: 'Happy Customers', value: '50,000+', icon: '😊' },
    { id: 3, name: 'Verified Sellers', value: '2,000+', icon: '✅' },
    { id: 4, name: 'Countries Served', value: '25+', icon: '🌎' },
  ];

  const features = [
    {
      name: 'Quality Products',
      description: 'Every product is verified for quality before listing.',
      icon: '✨',
    },
    {
      name: 'Secure Payments',
      description: 'Your transactions are always safe and protected.',
      icon: '🔒',
    },
    {
      name: 'Fast Delivery',
      description: 'Quick shipping with real-time tracking.',
      icon: '⚡',
    },
    {
      name: '24/7 Support',
      description: 'We are here to help you anytime.',
      icon: '💬',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
      
      {/* Simple Hero Section */}
      <div className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              About{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Marketplace
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
              We're building a platform where quality meets convenience, 
              making online shopping better for everyone.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <motion.div
          variants={staggerContainer}
          whileInView="whileInView"
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.id}
              variants={fadeInUp}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 text-center shadow-lg border border-gray-100 dark:border-gray-700"
            >
              <div className="text-4xl mb-3">{stat.icon}</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{stat.name}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Simple Story Section - More Concise */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            variants={fadeInUp}
            whileInView="whileInView"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Our Story
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              Founded in 2023, Marketplace was created to solve a simple problem: 
              online shopping should be trustworthy and enjoyable. We started with 
              a small team and a big vision—to create a platform where quality 
              products and happy customers come together.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mt-4">
              Today, we're proud to serve thousands of customers worldwide, 
              always staying true to our core belief: put customers first, 
              and everything else follows.
            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            whileInView="whileInView"
            className="relative"
          >
            <div className="bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-3xl p-8">
              <div className="text-5xl mb-4">🚀</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Our Mission</h3>
              <p className="text-gray-600 dark:text-gray-300">
                To make online shopping simple, secure, and satisfying for everyone.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* What We Offer Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <motion.div
          variants={fadeInUp}
          whileInView="whileInView"
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            What We Offer
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Everything you need for a great shopping experience
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          whileInView="whileInView"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.name}
              variants={fadeInUp}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl mb-3">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {feature.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Simple CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <motion.div
          variants={fadeInUp}
          whileInView="whileInView"
          className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 text-center"
        >
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to get started?
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of happy customers shopping on our platform today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/products')}
              className="px-8 py-3 bg-white text-indigo-600 rounded-full font-semibold hover:bg-gray-100 transition-colors"
            >
              Start Shopping
            </button>
            <button
              onClick={() => navigate('/marketPlace')}
              className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white/10 transition-colors"
            >
              Become a Seller
            </button>
          </div>
        </motion.div>
      </div>

      {/* Simple Contact */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="text-center">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            Have questions?
          </h3>
          <a
            href="mailto:support@marketplace.com"
            className="text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            support@marketplace.com
          </a>
        </div>
      </div>

    </div>
  );
}

export default AboutCompany;