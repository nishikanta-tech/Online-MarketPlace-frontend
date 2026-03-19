


import { useState, useEffect, useRef } from "react";
import {
  ArrowPathIcon,
  CloudArrowUpIcon,
  LockClosedIcon,
  UserCircleIcon,
  ShoppingBagIcon,
  ShieldCheckIcon,
  RocketLaunchIcon,
  CurrencyRupeeIcon
} from "@heroicons/react/24/outline";

const featuresList = [
  {
    name: "Sell Your Products",
    description:
      "List your items in minutes and reach millions of buyers worldwide. Our intuitive dashboard helps you manage inventory, track sales, and grow your business.",
    icon: CloudArrowUpIcon,
    color: "from-blue-500 to-cyan-500",
    stats: "10K+ Active Sellers"
  },
  {
    name: "Secure Payments",
    description:
      "Enterprise-grade encryption protects every transaction. Multiple payment options with instant settlements and fraud protection for peace of mind.",
    icon: LockClosedIcon,
    color: "from-green-500 to-emerald-500",
    stats: "100% Secure"
  },
  {
    name: "User Authentication",
    description:
      "Multi-layer security with OTP verification, social login, and biometric options. Your account stays protected with advanced authentication methods.",
    icon: ArrowPathIcon,
    color: "from-purple-500 to-pink-500",
    stats: "2FA Enabled"
  },
  {
    name: "Smart Analytics",
    description:
      "Real-time insights into your sales, customer behavior, and market trends. Make data-driven decisions with our comprehensive analytics dashboard.",
    icon: ShoppingBagIcon,
    color: "from-orange-500 to-red-500",
    stats: "Live Tracking"
  },
  {
    name: "Seller Protection",
    description:
      "Comprehensive seller protection policy with dispute resolution. Get paid on time with our secure escrow system and seller guarantees.",
    icon: ShieldCheckIcon,
    color: "from-indigo-500 to-purple-500",
    stats: "100% Protection"
  },
  {
    name: "Fast Delivery",
    description:
      "Integrated logistics network with real-time tracking. Ship products faster with our partnered courier services and automated label generation.",
    icon: RocketLaunchIcon,
    color: "from-yellow-500 to-orange-500",
    stats: "Same Day"
  },
  {
    name: "Multiple Roles",
    description:
      "Dedicated dashboards for buyers, sellers, and admins. Custom permissions and access levels ensure smooth operations for all user types.",
    icon: UserCircleIcon,
    color: "from-teal-500 to-cyan-500",
    stats: "3 User Types"
  },
  {
    name: "Easy Payouts",
    description:
      "Automated settlements with multiple withdrawal options. Get your earnings directly to your bank account with transparent fee structure.",
    icon: CurrencyRupeeIcon,
    color: "from-violet-500 to-purple-500",
    stats: "Instant Transfer"
  }
];

function FeatureCard({ feature, index }) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);

  return (
    <div
      ref={cardRef}
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated background gradient */}
      <div
        className={`absolute -inset-0.5 bg-gradient-to-r ${feature.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition duration-1000 group-hover:duration-200`}
      ></div>
      
      {/* Card content */}
      <div className="relative h-full bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-8 hover:border-transparent transition-all duration-500 hover:scale-[1.02]">
        
        {/* Icon with gradient background */}
        <div className="flex items-center justify-between mb-6">
          <div className={`relative`}>
            <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} rounded-xl blur-md opacity-50`}></div>
            <div className={`relative h-14 w-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg transform transition-transform group-hover:scale-110 group-hover:rotate-3`}>
              <feature.icon className="h-7 w-7 text-white" />
            </div>
          </div>
          
          {/* Stats badge */}
          <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-gray-300">
            {feature.stats}
          </div>
        </div>

        {/* Title with gradient on hover */}
        <h3 className={`text-xl font-bold text-white mb-3 transition-colors duration-300 group-hover:bg-gradient-to-r ${feature.color} group-hover:bg-clip-text group-hover:text-transparent`}>
          {feature.name}
        </h3>
        
        {/* Description */}
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          {feature.description}
        </p>

        {/* Animated line */}
        <div className={`h-0.5 w-0 group-hover:w-full bg-gradient-to-r ${feature.color} transition-all duration-500`}></div>

        {/* Floating particles on hover */}
        {isHovered && (
          <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-white rounded-full animate-ping"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${i * 0.2}s`,
                  opacity: 0.3
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Features() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative bg-gradient-to-b from-gray-900 via-gray-900 to-gray-950 py-24 sm:py-32 overflow-hidden">
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>
        
        {/* Simple grid pattern - FIXED VERSION */}
        <div className="absolute inset-0 opacity-5">
          <div className="h-full w-full" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.1) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}></div>
        </div>
      </div>

      <div ref={sectionRef} className="relative mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Header section with animated gradient */}
        <div className={`mx-auto max-w-3xl text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            <span className="text-sm font-medium text-indigo-300">✨ Why Choose Us</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
              Powerful Features
            </span>
            <br />
            <span className="text-white">for Modern Marketplace</span>
          </h2>
          
          <p className="mt-6 text-lg text-gray-300 leading-relaxed">
            Everything you need to run a successful online marketplace. 
            <span className="text-indigo-400"> Secure, scalable, and built for growth.</span>
          </p>

          {/* Stats counter */}
          <div className="mt-10 flex flex-wrap justify-center gap-8">
            {[
              { label: 'Active Users', value: '50K+', color: 'from-blue-500 to-cyan-500' },
              { label: 'Transactions', value: '₹10Cr+', color: 'from-green-500 to-emerald-500' },
              { label: 'Satisfaction', value: '98%', color: 'from-purple-500 to-pink-500' }
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Features grid */}
        <div className={`mx-auto mt-20 lg:mt-32 transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuresList.map((feature, index) => (
              <FeatureCard key={feature.name} feature={feature} index={index} />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className={`mt-20 text-center transition-all duration-1000 delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="inline-flex items-center gap-4 p-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600">
            <button className="px-8 py-4 rounded-full bg-gray-900 text-white font-semibold hover:bg-gray-800 transition-colors">
              Start Selling Today
            </button>
            <span className="pr-6 text-white font-medium">→</span>
          </div>
          <p className="mt-4 text-sm text-gray-400">
            Join 10,000+ sellers who trust our platform
          </p>
        </div>

         {/* Floating badges */}
        {/* <div className="absolute -top-10 -right-10 hidden lg:block">
          <div className="relative animate-float">
            <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 p-4 shadow-xl">
              <div className="h-full w-full rounded-xl bg-white/10 backdrop-blur flex items-center justify-center">
                <span className="text-3xl"></span>
              </div>
            </div>
          </div>
        </div> */}
        
        {/* <div className="absolute -bottom-10 -left-10 hidden lg:block">
          <div className="relative animate-float animation-delay-2000">
            <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 p-4 shadow-xl">
              <div className="h-full w-full rounded-xl bg-white/10 backdrop-blur flex items-center justify-center">
                <span className="text-3xl"></span>
              </div>
            </div>
          </div>
        </div> */}
      </div> 

      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

export default Features;