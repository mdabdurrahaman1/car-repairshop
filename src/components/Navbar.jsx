import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Wrench, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const menuItems = [
    { name: 'HOME', path: '/' },
    { name: 'ABOUT', path: '/about' },
    { name: 'SERVICES', path: '/services' },
    { name: 'REVIEWS', path: '/reviews' },
    { name: 'CONTACT', path: '/contact' }
  ];

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-[100]">
      <div className="flex items-center justify-between px-3 md:px-10 py-4 max-w-7xl mx-auto">
        
        {/* Logo Section */}
        <Link to="/" className="flex items-center gap-1.5 shrink-0">
          <div className="bg-blue-600 p-1.5 rounded-md">
            <Wrench className="text-white w-4 h-4 md:w-5 md:h-5" />
          </div>
          <h1 className="text-sm md:text-xl font-black tracking-tighter text-slate-900 leading-none uppercase">
            Sunrise Motor <span className="text-blue-600">Works</span>
          </h1>
        </Link>

        {/* Desktop Menu - Tablet er niche hide hoye jabe */}
        <ul className="hidden lg:flex items-center gap-6">
          {menuItems.map((item) => (
            <li key={item.name}>
              <Link 
                to={item.path} 
                className={`text-[10px] font-black tracking-widest transition-all ${
                  location.pathname === item.path ? 'text-blue-600' : 'text-slate-700 hover:text-blue-600'
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Auth Buttons & Mobile Toggle */}
        <div className="flex items-center gap-1.5 md:gap-3">
          {/* Sign In - Always Visible */}
          <Link 
            to="/signin" 
            className="text-[10px] md:text-xs font-black text-slate-900 px-2 md:px-3 py-2 hover:text-blue-600 transition-colors"
          >
            SIGN IN
          </Link>

          {/* Sign Up - Always Visible (Small on mobile, Normal on desktop) */}
          <Link 
            to="/signup" 
            className="bg-blue-600 text-white px-3 md:px-6 py-2 md:py-2.5 rounded-lg text-[10px] md:text-xs font-black tracking-widest shadow-md shadow-blue-100 hover:bg-slate-900 transition-all"
          >
            SIGN UP
          </Link>
          
          {/* Hamburger Menu - Only Mobile/Tablet */}
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="lg:hidden p-1.5 ml-1 bg-slate-50 rounded-lg text-slate-900"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* --- MOBILE SIDEBAR --- */}
      <div 
        className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`} 
        onClick={() => setIsOpen(false)} 
      />

      <div className={`fixed top-0 right-0 h-full w-[280px] bg-white shadow-2xl z-[110] transform transition-transform duration-500 ease-in-out lg:hidden ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="p-8 flex flex-col h-full">
          <div className="flex justify-between items-center mb-10 border-b pb-4">
            <span className="text-[10px] font-black text-slate-400 tracking-[0.2em]">NAVIGATION MENU</span>
            <button onClick={() => setIsOpen(false)} className="p-2 rounded-full bg-slate-100 text-slate-900"><X size={18} /></button>
          </div>

          <ul className="space-y-6 flex-grow">
            {menuItems.map((item) => (
              <li key={item.name}>
                <Link 
                  to={item.path} 
                  className={`text-xl font-black tracking-tighter block transition-all ${
                    location.pathname === item.path ? 'text-blue-600' : 'text-slate-900'
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Emergency Support in Mobile Menu */}
          <div className="mt-auto p-5 bg-blue-50 rounded-2xl">
            <p className="text-[10px] font-black text-blue-600 uppercase mb-1">Help Line</p>
            <p className="text-sm font-black text-slate-900">+880 1818 013960</p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;