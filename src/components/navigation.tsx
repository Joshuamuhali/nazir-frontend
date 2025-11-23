'use client';

import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthContext } from '@/context/AuthProvider';
import { MiniCart } from '@/components/MiniCart';
import logoImg from '@/assets/logo.jpg';

type NavItem = {
  name: string;
  href: string;
  subItems?: NavItem[];
  icon?: React.ReactNode;
};

export function Navigation() {
  const { user, signOut } = useAuthContext();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  // Navigation items with submenus
  const navItems: NavItem[] = [
    {
      name: 'Products',
      href: '/products',
    },
    {
      name: 'The Nazir Ritual',
      href: '/ritual',
      subItems: [
        { name: 'Our Philosophy', href: '/ritual/philosophy' },
        { name: 'The Process', href: '/ritual/process' },
        { name: 'Ingredients', href: '/ingredients' },
      ]
    },
    {
      name: 'Learn',
      href: '/learn',
      subItems: [
        { name: 'Blog', href: '/blog' },
        { name: 'Tutorials', href: '/tutorials' },
        { name: 'Ingredient Glossary', href: '/ingredients/glossary' },
      ]
    },
    { name: 'Testimonials', href: '/#testimonials' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [navRef]);

  const toggleDropdown = (name: string) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };
  // Render navigation links
  const renderNavLinks = (isMobile = false) => {
    return navItems.map((item) => {
      const hasSubItems = item.subItems && item.subItems.length > 0;
      
      return (
        <div key={item.name} className="relative group">
          {hasSubItems ? (
            <>
              <button
                onClick={() => isMobile ? toggleDropdown(item.name) : null}
                className={`flex items-center space-x-1 text-sm font-medium ${
                  isMobile 
                    ? 'w-full px-4 py-3 text-left hover:bg-nazir-emerald/5' 
                    : 'text-nazir-charcoal hover:text-nazir-emerald'
                }`}
              >
                <span>{item.name}</span>
                <ChevronDown 
                  className={`w-4 h-4 transition-transform duration-200 ${
                    openDropdown === item.name ? 'rotate-180' : ''
                  }`} 
                />
              </button>
              
              {/* Desktop Dropdown */}
              {!isMobile && (
                <div className="absolute left-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="py-1">
                    {item.subItems?.map((subItem) => (
                      <Link
                        key={subItem.name}
                        to={subItem.href}
                        className="block px-4 py-2 text-sm text-nazir-charcoal hover:bg-nazir-emerald/5 hover:text-nazir-emerald"
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Mobile Dropdown */}
              {isMobile && openDropdown === item.name && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="pl-4 overflow-hidden"
                >
                  {item.subItems?.map((subItem) => (
                    <Link
                      key={subItem.name}
                      to={subItem.href}
                      className="block py-2 text-sm text-nazir-charcoal/80 hover:text-nazir-emerald"
                      onClick={() => setIsOpen(false)}
                    >
                      {subItem.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </>
          ) : (
            <Link
              to={item.href}
              className={`block ${
                isMobile 
                  ? 'px-4 py-3 text-nazir-charcoal hover:bg-nazir-emerald/5' 
                  : 'text-nazir-charcoal hover:text-nazir-emerald'
              } text-sm font-medium`}
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          )}
        </div>
      );
    });
  };


  return (
    <motion.header 
      ref={navRef as any}
      className={`fixed w-full z-50 transition-all duration-300 bg-white shadow-sm`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link to="/" className="flex items-center space-x-3 z-50 group">
              <img 
                src={logoImg} 
                alt="Nazir Logo" 
                className="h-10 w-10 rounded-full border-2 border-nazir-emerald group-hover:border-nazir-gold transition-colors"
              />
              <div>
                <span className="text-2xl font-display font-bold text-nazir-emerald group-hover:text-nazir-gold transition-colors">Nazir</span>
                <p className="text-xs text-nazir-charcoal/60 hidden sm:block">Be Set Apart in Beauty</p>
              </div>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <motion.nav 
            className="hidden md:flex items-center space-x-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {renderNavLinks()}
            
            {/* Cart & Account */}
            <motion.div 
              className="flex items-center space-x-2 ml-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.6 }}
            >
              <MiniCart />
              {user ? (
                <div className="flex items-center space-x-2">
                  <Link to="/profile">
                    <Button variant="outline" className="border-nazir-gold/50 text-nazir-charcoal hover:bg-nazir-gold/10 hover:border-nazir-gold">
                      <User className="h-4 w-4 mr-2" />
                      {user.email?.split('@')[0]}
                    </Button>
                  </Link>
                  <Button 
                    variant="ghost" 
                    onClick={signOut}
                    className="text-nazir-charcoal hover:bg-nazir-emerald/10"
                  >
                    Sign Out
                  </Button>
                </div>
              ) : (
                <Link to="/login">
                  <Button variant="outline" className="border-nazir-gold/50 text-nazir-charcoal hover:bg-nazir-gold/10 hover:border-nazir-gold">
                    Sign In
                  </Button>
                </Link>
              )}
            </motion.div>
          </motion.nav>

          {/* Mobile menu button */}
          <motion.div 
            className="flex items-center space-x-2 md:hidden"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <MiniCart />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="text-nazir-charcoal hover:bg-nazir-emerald/10"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              <motion.div
                key={isOpen ? 'close' : 'open'}
                initial={{ rotate: -180 }}
                animate={{ rotate: 0 }}
                transition={{ duration: 0.3 }}
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </motion.div>
            </Button>
          </motion.div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="md:hidden overflow-hidden"
            >
              <nav className="flex flex-col space-y-1 py-2">
                {renderNavLinks(true)}
                <div className="px-4 pt-4 border-t border-gray-100">
                  <Link to="/login">
                    <Button variant="outline" className="w-full border-nazir-gold/50 text-nazir-charcoal hover:bg-nazir-gold/10 hover:border-nazir-gold">
                      Sign In
                    </Button>
                  </Link>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
