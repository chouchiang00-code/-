import React, { useState } from 'react';
import { Menu, X, Leaf, Sparkles, ShoppingBag, ScrollText, BookOpen, Calendar, Users, Home } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { totalItems } = useCart();

  const navItems = [
    { name: '首页', path: '/', icon: <Home size={18} /> },
    { name: '薪火·传承', path: '/heritage', icon: <ScrollText size={18} /> },
    { name: '习艺·研学', path: '/study', icon: <BookOpen size={18} /> },
    { name: '观止·演艺', path: '/performance', icon: <Sparkles size={18} /> },
    { name: '疗愈·康养', path: '/wellness', icon: <Leaf size={18} /> },
    { name: '雅集·节庆', path: '/festivals', icon: <Calendar size={18} /> },
    { name: '甄选·市集', path: '/shop', icon: <ShoppingBag size={18} /> },
    { name: '缘起·我们', path: '/about', icon: <Users size={18} /> },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed w-full z-50 bg-xi-light/95 backdrop-blur-md border-b border-xi-green/10 transition-all duration-300 shadow-sm">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-xi-green rounded-full flex items-center justify-center text-xi-light font-bold text-xl font-serif group-hover:bg-xi-wood transition-colors">
              硒
            </div>
            <div className="flex flex-col">
                <span className="font-serif text-xl font-bold text-xi-green tracking-wide group-hover:text-xi-wood transition-colors">硒养传薪</span>
                <span className="text-[10px] text-xi-wood uppercase tracking-widest">Xi Yang Chuan Xin</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden xl:block">
            <div className="ml-4 flex items-baseline space-x-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    isActive(item.path) 
                      ? 'text-xi-green bg-xi-green/10 font-bold' 
                      : 'text-gray-600 hover:text-xi-green hover:bg-xi-green/5'
                  }`}
                >
                  {/* Icons hidden on desktop to save space for cultural names, shown on mobile */}
                  <span className="xl:hidden">{item.icon}</span>
                  <span>{item.name}</span>
                </Link>
              ))}
            </div>
          </div>
          
          <div className="flex items-center gap-2 md:ml-4">
             {/* Cart Icon (Visible on all screens) */}
             <Link to="/shop" className="relative p-2 text-gray-600 hover:text-xi-green transition-colors">
                <ShoppingBag size={20} />
                {totalItems > 0 && (
                  <span className="absolute top-1 right-0 bg-xi-red text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center shadow-sm animate-pulse">
                    {totalItems}
                  </span>
                )}
             </Link>

             {/* AI Feature Button (Separate) */}
             <div className="hidden md:flex items-center">
                <Link to="/digital" className="flex items-center px-4 py-2 bg-xi-dark text-xi-sand rounded-full text-xs font-medium hover:bg-xi-green transition-colors shadow-lg">
                    <Sparkles size={14} className="mr-1" />
                    数字工坊
                </Link>
             </div>
          </div>

          {/* Mobile menu button */}
          <div className="xl:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-xi-green hover:text-white hover:bg-xi-green focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="xl:hidden bg-xi-light border-b border-xi-green/10 absolute w-full shadow-xl">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center space-x-3 w-full text-left px-4 py-3 rounded-md text-base font-medium ${
                    isActive(item.path)
                    ? 'text-xi-green bg-xi-green/10'
                    : 'text-gray-700 hover:text-xi-green hover:bg-xi-green/5'
                }`}
              >
                 {item.icon}
                 <span>{item.name}</span>
              </Link>
            ))}
             <Link
                to="/digital"
                onClick={() => setIsOpen(false)}
                className="flex items-center space-x-3 w-full text-left px-4 py-3 rounded-md text-base font-medium text-gray-700 hover:text-xi-green hover:bg-xi-green/5"
              >
                 <Sparkles size={18} />
                 <span>数字工坊</span>
              </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;