import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import logoImg from "@/assets/logo.jpg";
import { useCartContext } from "@/context/CartContext";
import { MiniCart } from "@/components/MiniCart";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-md shadow-md border-b border-accent/10" : "bg-background/80 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <img 
            src={logoImg} 
            alt="Nazzir Logo" 
            className="h-10 w-10 rounded-full border-2 border-primary group-hover:border-accent transition-colors"
          />
          <div>
            <h1 className="text-2xl font-serif font-bold text-foreground group-hover:text-primary transition-colors">
              NAZZIR
            </h1>
            <p className="text-xs text-accent">Be Set Apart in Beauty</p>
          </div>
        </Link>

        <MiniCart />
      </div>
    </motion.nav>
  );
};
