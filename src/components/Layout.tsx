import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Plane, Calendar, Bookmark, Home } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  const navItems = [
    { name: 'Bosh sahifa', path: '/', icon: Home },
    { name: 'Rejalashtirish', path: '/plan', icon: Calendar },
    { name: 'Saqlanganlar', path: '/saved', icon: Bookmark },
  ];

  return (
    <div className="min-h-screen bg-transparent font-sans text-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/10 backdrop-blur-xl border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 shadow-lg">
                <Plane className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">Sayohat<span className="text-orange-400">Uz</span></span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "text-sm font-medium tracking-wide uppercase transition-all hover:text-orange-300",
                    location.pathname === item.path ? "text-white scale-105" : "text-white/60"
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <Link 
              to="/plan" 
              className="bg-white text-indigo-700 px-6 py-2 rounded-xl text-sm font-bold shadow-xl hover:bg-orange-500 hover:text-white transition-all scale-100 hover:scale-105 active:scale-95"
            >
              Yangi safar
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Mobile Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/10 backdrop-blur-xl border-t border-white/10 px-4 py-2 z-50">
        <div className="flex justify-around items-center">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex flex-col items-center gap-1 p-2 transition-all",
                location.pathname === item.path ? "text-orange-400 scale-110" : "text-white/40"
              )}
            >
              <item.icon size={20} />
              <span className="text-[10px] font-bold uppercase tracking-widest">{item.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Layout;
