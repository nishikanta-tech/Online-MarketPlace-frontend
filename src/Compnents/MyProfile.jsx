import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';

function MyProfile() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    role: '',
    dob: '',
    gender: ''
  });

  useEffect(() => {
    const userId = localStorage.getItem('id');
    if (!userId) {
      navigate('/login');
      return;
    }

    // Load user data from localStorage
    
  //   setUserData({
  //     name: localStorage.getItem('name') || '',
  //     email: localStorage.getItem('email') || '',
  //     phone: localStorage.getItem('phone') || '',
  //     address: localStorage.getItem('address') || '',
  //     role: localStorage.getItem('role') || '',
  //     dob: localStorage.getItem('dob') || '',
  //     gender: localStorage.getItem('gender') || ''
  //   });

  // }, [navigate]);

   axios.get(`https://online-marketplace-yqlm.onrender.com/api/profile/${userId}`)
    .then((res) => {
      setUserData({
        name: res.data.name || '',
        email: res.data.email || '',
        phone: res.data.phone || '',
        address: res.data.address || '',
        role: res.data.role || '',
         gender: res.data.gender || '',
        dob: res.data.dob || ''
       
      });
    })
    .catch((err) => {
      console.error(err);
      alert("Failed to load profile");
    });
}, [navigate]);

  const getRoleBadgeColor = (role) => {
    const colors = {
      admin: 'bg-purple-500/10 text-purple-400 ring-purple-500/20',
      seller: 'bg-blue-500/10 text-blue-400 ring-blue-500/20',
      user: 'bg-green-500/10 text-green-400 ring-green-500/20',
    };
    return colors[role] || colors.user;
  };

  const quickLinks = [
    {
      name: 'My Cart',
      description: 'View and manage items in your cart',
      icon: '🛒',
      link: '/cart',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'My Orders',
      description: 'Track your orders and purchase history',
      icon: '📦',
      link: '/my-orders',
      color: 'from-purple-500 to-pink-500'
    },
    {
      name: 'Browse Products',
      description: 'Explore our product collection',
      icon: '🛍️',
      link: '/products',
      color: 'from-green-500 to-emerald-500'
    },
    {
      name: 'Marketplace',
      description: 'Discover sellers and their products',
      icon: '🏪',
      link: '/marketplace',
      color: 'from-orange-500 to-red-500'
    },
  ];

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-white">My Profile</h1>
          <p className="mt-2 text-sm text-gray-400">Manage your account and preferences</p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <div className="rounded-lg bg-white/5 p-6 backdrop-blur-sm">
              {/* Avatar */}
              <div className="flex flex-col items-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-4xl font-bold text-white">
                  {userData.name.charAt(0).toUpperCase()}
                </div>
                <h2 className="mt-4 text-xl font-semibold text-white">{userData.name}</h2>
                <p className="text-sm text-gray-400">{userData.email}</p>
                
                {/* Role Badge */}
                <span className={`mt-3 inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ring-1 ring-inset ${getRoleBadgeColor(userData.role)}`}>
                  {userData.role.charAt(0).toUpperCase() + userData.role.slice(1)}
                </span>
              </div>

              {/* Quick Stats */}
              <div className="mt-8 space-y-4">
                <div className="flex items-center justify-between rounded-lg bg-white/5 p-3">
                  <span className="text-sm text-gray-400">Member Since</span>
                  <span className="text-sm font-medium text-white">2026</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-white/5 p-3">
                  <span className="text-sm text-gray-400">Account Status</span>
                  <span className="text-sm font-medium text-green-400">Active</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Personal Information */}
            <div className="rounded-lg bg-white/5 p-6 backdrop-blur-sm">
              <h3 className="text-lg font-medium text-white mb-4">Personal Information</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-400">Full Name</label>
                  <p className="mt-1 text-white">{userData.name || 'Not provided'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400">Email</label>
                  <p className="mt-1 text-white">{userData.email || 'Not provided'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400">Phone</label>
                  <p className="mt-1 text-white">{userData.phone || 'Not provided'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400">Gender</label>
                  <p className="mt-1 text-white">{userData.gender || 'Not provided'}</p>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-400">Address</label>
                  <p className="mt-1 text-white">{userData.address || 'Not provided'}</p>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="rounded-lg bg-white/5 p-6 backdrop-blur-sm">
              <h3 className="text-lg font-medium text-white mb-4">Quick Links</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {quickLinks.map((link) => (
                  <div
                    key={link.name}
                    onClick={() => navigate(link.link)}
                    className={`cursor-pointer rounded-lg bg-gradient-to-br ${link.color} p-4 transition-all hover:scale-105`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">{link.icon}</div>
                      <div>
                        <h4 className="font-semibold text-white">{link.name}</h4>
                        <p className="text-sm text-white/80">{link.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Account Actions */}
            <div className="rounded-lg bg-white/5 p-6 backdrop-blur-sm">
              <h3 className="text-lg font-medium text-white mb-4">Account Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={() => navigate('/login')}
                  className="w-full rounded-lg bg-white/10 px-4 py-3 text-left text-white hover:bg-white/20 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span>Change Password</span>
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </button>

                {userData.role === 'seller' && (
                  <button
                    onClick={() => navigate('/sell')}
                    className="w-full rounded-lg bg-indigo-500 px-4 py-3 text-left text-white hover:bg-indigo-400 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span>Sell Products</span>
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </button>
                )}

                {userData.role === 'admin' && (
                  <button
                    onClick={() => navigate('/admin')}
                    className="w-full rounded-lg bg-purple-500 px-4 py-3 text-left text-white hover:bg-purple-400 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span>Admin Dashboard</span>
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MyProfile;



