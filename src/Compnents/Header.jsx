
import { useNavigate } from "react-router-dom";
import { useState } from 'react';
import { Link } from "react-router-dom";

function Header({ role, setRole }) {
   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const userName = localStorage.getItem('name') || 'User';

  const handleLogout = () => {
    localStorage.clear();
    setRole('');
    navigate('/');
  };

  return (
    <header className="bg-gray-900">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8">
        {/* Logo */}
        <div className="flex lg:flex-1">
          <Link to="/" className="-m-2.5 p-1.5">
            <span className="sr-only">Your Company</span>
            <img
              alt="Company Logo"
              src="https://i.pinimg.com/736x/d8/a9/28/d8a9285cadb1b7fd8ec0e6ab35b43ebc.jpg"
              className="h-8 w-object-contain"
            />
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-400"
          >
            <span className="sr-only">Open main menu</span>
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex lg:gap-x-12">
          <Link to="/" className="text-sm font-semibold leading-6 text-white hover:text-gray-300">
            Home
          </Link>
          
          <Link to="/products" className="text-sm font-semibold leading-6 text-white hover:text-gray-300" >Products</Link>
          <Link to="/features" className="text-sm font-semibold leading-6 text-white hover:text-gray-300">
            Features
          </Link>
          <Link to="/marketPlace" className="text-sm font-semibold leading-6 text-white hover:text-gray-300">
            Marketplace
          </Link>
          <Link to="/aboutCompany" className="text-sm font-semibold leading-6 text-white hover:text-gray-300">
            Company
          </Link>

          {/* Show "Sell Product" for seller role */}
          {role === 'seller' && (
            <Link to="/sell" className="text-sm font-semibold leading-6 text-white hover:text-gray-300">
              Sell Product
            </Link>
          )}

          {/* Show admin-specific options for admin role */}
          {role === 'admin' && (
            <>
              <Link to="/sell" className="text-sm font-semibold leading-6 text-white hover:text-gray-300">
                Sell Product
              </Link>
              <Link to="/admin" className="text-sm font-semibold leading-6 text-white hover:text-gray-300">
                Admin Dashboard
              </Link>
            </>
          )}
        </div>

        {/* Auth Buttons / Profile Dropdown */}
        <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:gap-x-6 lg:items-center">
          {!role ? (
            <>
              <Link to="/login" className="text-sm font-semibold leading-6 text-white hover:text-gray-300">
                Log in
              </Link>
              <Link to="/register" className="text-sm font-semibold leading-6 text-white hover:text-gray-300">
                Register <span aria-hidden="true">&rarr;</span>
              </Link>
            </>
          ) : (
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-x-2 text-sm font-semibold leading-6 text-white hover:text-gray-300"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-500 text-white">
                  {userName.charAt(0).toUpperCase()}
                </div>
                <span>{userName}</span>
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Profile Dropdown */}
              {profileDropdownOpen && (
                <div className="absolute right-0 z-10 mt-3 w-56 rounded-lg bg-gray-800 shadow-lg ring-1 ring-white/10">
                  <div className="p-2">
                    <a
                      href="/my-profile"
                      className="flex items-center gap-x-3 rounded-lg px-3 py-2 text-sm text-white hover:bg-white/5"
                      onClick={() => setProfileDropdownOpen(false)}
                    >
                      <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      My Profile
                    </a>

                    <a
                      href="/cart"
                      className="flex items-center gap-x-3 rounded-lg px-3 py-2 text-sm text-white hover:bg-white/5"
                      onClick={() => setProfileDropdownOpen(false)}
                    >
                      <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      My Cart
                    </a>

                    <a
                      href="/my-orders"
                      className="flex items-center gap-x-3 rounded-lg px-3 py-2 text-sm text-white hover:bg-white/5"
                      onClick={() => setProfileDropdownOpen(false)}
                    >
                      <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      </svg>
                      My Orders
                    </a>

                    <div className="my-1 h-px bg-white/10" />

                    <button
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        handleLogout();
                      }}
                      className="flex w-full items-center gap-x-3 rounded-lg px-3 py-2 text-sm text-red-400 hover:bg-white/5"
                    >
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden">
          <div className="fixed inset-0 z-50" onClick={() => setMobileMenuOpen(false)} />
          <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-gray-900 px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-100/10">
            <div className="flex items-center justify-between">
              <a href="/" className="-m-1.5 p-1.5">
                <span className="sr-only">Your Company</span>
                <img
                  alt="Company Logo"
                  src="/src/assets/company.png"
                  className="h-8 w-auto"
                />
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="-m-2.5 rounded-md p-2.5 text-gray-400"
              >
                <span className="sr-only">Close menu</span>
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-white/10">
                <div className="space-y-2 py-6">
                  <Link to="/" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-white hover:bg-white/5">
                    Home
                  </Link>
                  <Link to="/products" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-white hover:bg-white/5">
                    Products
                  </Link>
                  <Link to="/features" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-white hover:bg-white/5">
                    Features
                  </Link>
                  <Link to="/marketPlace" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-white hover:bg-white/5">
                    Marketplace
                  </Link>
                  <Link to="/aboutCompany" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-white hover:bg-white/5">
                    Company
                  </Link>

                  {/* Mobile: Show Cart and Orders for logged-in users */}
                  {role && (
                    <>
                      <Link to="/cart" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-white hover:bg-white/5">
                        🛒 Cart
                      </Link>
                      <Link to="/my-orders" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-white hover:bg-white/5">
                        📦 My Orders
                      </Link>
                    </>
                  )}

                  {/* Mobile: Show "Sell Product" for seller role */}
                  {role === 'seller' && (
                    <Link to="/sell" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-white hover:bg-white/5">
                      Sell Product
                    </Link>
                  )}

                  {/* Mobile: Show admin-specific options for admin role */}
                  {role === 'admin' && (
                    <>
                      <Link to="/sell" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-white hover:bg-white/5">
                        Sell Product
                      </Link>
                      <Link to="/admin" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-white hover:bg-white/5">
                        Admin Dashboard
                      </Link>
                    </>
                  )}
                </div>
                <div className="py-6">
                  {!role ? (
                    <>
                      <Link to="/login" className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-white hover:bg-white/5">
                        Log in
                      </Link>
                      <Link to="/register" className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-white hover:bg-white/5">
                        Register
                      </Link>
                    </>
                  ) : (
                    <button
                      onClick={handleLogout}
                      className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-white hover:bg-white/5 w-full text-left"
                    >
                      Logout
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
