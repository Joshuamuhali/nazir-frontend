import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Leaf, Sparkles, Droplet } from "lucide-react";
import Image from "next/future/image";

export const Hero = () => {
  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToRitual = () => {
    document.getElementById("ritual")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-nazir-emerald via-nazir-emerald/90 to-nazir-charcoal/90">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gold leaf pattern overlay */}
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMjAgM2M5LjM4OSAwIDE3IDcuNjExIDE3IDE3cy03LjYxMSAxNy0xNyAxN1MzIDI5LjM4OSAzIDIwIDEwLjYxMSAzIDIwIDN6bTAgM2MtNy43MiAwLTE0IDYuMjgtMTQgMTRzNi4yOCAxNCAxNCAxNCAxNC02LjI4IDE0LTE0UzI3LjcyIDYgMjAgNnptMCAyYzYuNjI3IDAgMTIgNS4zNzMgMTIgMTJzLTUuMzczIDEyLTEyIDEyUzggMjYuNjI3IDggMjAgMTMuMzczIDggMjAgOHoiIGZpbGw9IiNDNkE2NTYiLz48L3N2Zz4=')]"></div>
        
        {/* Gold bokeh effect */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-nazir-gold/20"
            initial={{
              width: `${Math.random() * 10 + 5}px`,
              height: `${Math.random() * 10 + 5}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.1,
            }}
            animate={{
              y: [0, (Math.random() - 0.5) * 40],
              x: [0, (Math.random() - 0.5) * 40],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 h-full min-h-screen flex items-center py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Section - Text & CTAs */}
          <motion.div 
            className="text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif font-bold text-white leading-tight mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Nurturing Natural Beauty with Pure Elegance
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Experience handcrafted herbal blends that restore, rejuvenate, and elevate your confidence — naturally.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <motion.div 
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1"
              >
                <Button
                  onClick={scrollToProducts}
                  className="w-full h-16 bg-nazir-emerald hover:bg-nazir-emerald/90 text-white text-lg rounded-lg border-2 border-nazir-gold/30 hover:border-nazir-gold/50 transition-all duration-300 group relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-nazir-gold/0 via-nazir-gold/10 to-nazir-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <Leaf className="w-5 h-5 mr-2" />
                  Explore Hair & Skin Products
                </Button>
              </motion.div>
              
              <motion.div 
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1"
              >
                <Button
                  onClick={scrollToRitual}
                  variant="outline"
                  className="w-full h-16 bg-transparent hover:bg-nazir-gold/10 text-nazir-gold border-2 border-nazir-gold/50 hover:border-nazir-gold text-lg rounded-lg transition-all duration-300 group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-nazir-gold/0 via-nazir-gold/5 to-nazir-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <Sparkles className="w-5 h-5 mr-2" />
                  Discover the Nazir Ritual
                </Button>
              </motion.div>
            </motion.div>

            <motion.p 
              className="mt-8 text-nazir-gold/80 flex items-center justify-start gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              <Droplet className="w-4 h-4" />
              <span>100% Natural • Organic • Handcrafted</span>
            </motion.p>
          </motion.div>

          {/* Right Section - Visual */}
          <motion.div 
            className="relative h-[500px] lg:h-full hidden lg:flex items-center justify-center"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <div className="absolute inset-0 bg-gradient-to-l from-nazir-charcoal/60 to-transparent z-10"></div>
            <div className="absolute w-[120%] h-[120%] bg-[url('/images/hero-model.jpg')] bg-cover bg-center bg-no-repeat">
              {/* Model image will be set as background */}
            </div>
            
            {/* Floating elements */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full bg-nazir-gold/20 backdrop-blur-sm"
                style={{
                  width: `${Math.random() * 100 + 50}px`,
                  height: `${Math.random() * 100 + 50}px`,
                  top: `${Math.random() * 80 + 10}%`,
                  left: `${Math.random() * 80 + 10}%`,
                  filter: 'blur(10px)',
                }}
                animate={{
                  y: [0, (Math.random() - 0.5) * 40],
                  x: [0, (Math.random() - 0.5) * 40],
                  scale: [1, 1.2, 1],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                  duration: Math.random() * 10 + 10,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                }}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
