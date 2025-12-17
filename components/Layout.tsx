import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, Search, Menu, User, Heart, X, ChevronDown, Phone, LogOut } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const Header = () => {
  const { cart, auth, logout, categories, wishlist } = useStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would filter or navigate to search results
    console.log("Searching for:", searchTerm);
  };

  if (location.pathname.startsWith('/admin')) return null;

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-blue-900 text-white text-xs py-1 px-4 text-center font-medium">
        super sale! 60-80% off on all gadgets • FREE Shipping on orders over ₹999
      </div>

      <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            
            {/* Logo & Mobile Menu Toggle */}
            <div className="flex items-center gap-3">
              <button className="lg:hidden" onClick={() => setIsMenuOpen(true)}>
                <Menu size={24} className="text-gray-700" />
              </button>
              <Link to="/" className="text-2xl font-bold text-blue-600 tracking-tighter">
                DEO<span className="text-orange-500">DAP</span>
              </Link>
            </div>

            {/* Search Bar - Desktop */}
            <div className="hidden lg:flex flex-1 max-w-2xl mx-auto">
              <form onSubmit={handleSearch} className="flex w-full">
                <div className="relative w-full">
                  <input
                    type="text"
                    placeholder="Search for products..."
                    className="w-full pl-4 pr-10 py-2.5 bg-gray-50 border border-gray-300 rounded-l-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-black"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <Search className="absolute right-3 top-3 text-gray-400" size={18} />
                </div>
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-r-lg font-medium transition-colors">
                  Search
                </button>
              </form>
            </div>

            {/* Icons */}
            <div className="flex items-center gap-4 lg:gap-6">
              {/* Wishlist */}
              <button className="relative hidden lg:block text-gray-600 hover:text-blue-600">
                <Heart size={24} />
                {wishlist.length > 0 && (
                   <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">{wishlist.length}</span>
                )}
              </button>

              {/* Cart */}
              <Link to="/cart" className="relative text-gray-600 hover:text-blue-600 group flex items-center gap-2">
                <div className="relative">
                  <ShoppingCart size={24} />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full animate-bounce">
                      {cartCount}
                    </span>
                  )}
                </div>
                <div className="hidden lg:block text-left leading-tight">
                  <p className="text-xs text-gray-500">Total</p>
                  <p className="text-sm font-bold text-gray-800">₹{cart.reduce((a,b) => a + (b.price * b.quantity), 0)}</p>
                </div>
              </Link>

              {/* Account */}
              {auth.isAuthenticated ? (
                <div className="relative group hidden lg:block">
                   <button className="flex items-center gap-2 text-gray-700 hover:text-blue-600">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
                        {auth.user?.name[0]}
                      </div>
                      <span className="text-sm font-medium max-w-[80px] truncate">{auth.user?.name}</span>
                   </button>
                   <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg py-2 hidden group-hover:block border border-gray-100">
                      {auth.user?.role === 'ADMIN' && (
                        <Link to="/admin" className="block px-4 py-2 hover:bg-gray-50 text-sm text-gray-700">Admin Dashboard</Link>
                      )}
                      <button onClick={logout} className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-red-600 flex items-center gap-2">
                        <LogOut size={16} /> Logout
                      </button>
                   </div>
                </div>
              ) : (
                <Link to="/login" className="hidden lg:flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  <User size={18} />
                  Login
                </Link>
              )}
            </div>
          </div>
          
          {/* Mobile Search */}
          <div className="mt-3 lg:hidden">
            <div className="relative w-full">
              <input type="text" placeholder="Search..." className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 text-black" />
              <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
            </div>
          </div>
        </div>

        {/* Category Navbar - Desktop */}
        <div className="hidden lg:block bg-white border-b border-gray-200">
          <div className="container mx-auto px-4">
            <ul className="flex items-center gap-8 text-sm font-medium text-gray-600 overflow-x-auto scrollbar-hide py-3">
              <li className="flex items-center gap-1 text-blue-600 cursor-pointer whitespace-nowrap">
                <Menu size={16} /> All Categories
              </li>
              {categories.slice(0, 8).map(cat => (
                <li key={cat.id} className="hover:text-orange-500 cursor-pointer whitespace-nowrap transition-colors">
                  {cat.name}
                </li>
              ))}
              <li className="ml-auto flex items-center gap-1 text-orange-600 font-bold cursor-pointer">
                 Hot Deals
              </li>
            </ul>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[100] flex">
          <div className="bg-black/50 w-full absolute inset-0" onClick={() => setIsMenuOpen(false)}></div>
          <div className="bg-white w-[80%] max-w-sm h-full relative shadow-xl flex flex-col">
            <div className="p-4 bg-blue-600 text-white flex justify-between items-center">
              <span className="font-bold text-lg">Menu</span>
              <button onClick={() => setIsMenuOpen(false)}><X size={24} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              {!auth.isAuthenticated && (
                <Link to="/login" className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg text-blue-700 font-medium mb-4" onClick={() => setIsMenuOpen(false)}>
                  <User size={20} /> Login / Register
                </Link>
              )}
              <h3 className="font-bold text-gray-800 mb-3">Categories</h3>
              <ul className="space-y-2">
                {categories.map(cat => (
                  <li key={cat.id} className="py-2 border-b border-gray-50 text-gray-600" onClick={() => setIsMenuOpen(false)}>
                    {cat.name}
                  </li>
                ))}
              </ul>
              {auth.isAuthenticated && (
                <div className="mt-8 border-t pt-4">
                  <button onClick={() => { logout(); setIsMenuOpen(false); }} className="flex items-center gap-2 text-red-500 font-medium">
                    <LogOut size={20} /> Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const Footer = () => {
  const location = useLocation();
  if (location.pathname.startsWith('/admin')) return null;

  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">DEO<span className="text-orange-500">DAP</span></h3>
            <p className="text-sm text-gray-400 mb-4">
              India's leading wholesaler of dropshipping products. High quality kitchenware, hardware, and home decor items.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>About Us</li>
              <li>Contact Us</li>
              <li>Terms & Conditions</li>
              <li>Privacy Policy</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Customer Care</h4>
            <ul className="space-y-2 text-sm">
              <li>My Account</li>
              <li>Track Order</li>
              <li>Wishlist</li>
              <li>Returns & Exchange</li>
            </ul>
          </div>
          <div>
             <h4 className="font-bold text-white mb-4">Contact Us</h4>
             <div className="flex items-center gap-2 mb-2 text-sm">
               <Phone size={16} className="text-orange-500" /> +91 98765 43210
             </div>
             <p className="text-sm text-gray-400">123, Industrial Estate, Rajkot, Gujarat, India.</p>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} DeoDap Clone. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pb-10">
        {children}
      </main>
      <Footer />
    </div>
  );
};