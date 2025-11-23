import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { useState } from "react";
import { Product } from "@/hooks/useProducts";
import { useCartContext } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
  index: number;
}

export const ProductCard = ({ product, index }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart, loading } = useCartContext();

  const handleAddToCart = async () => {
    try {
      await addToCart(product, 1);
      
      toast.success("Added to cart", {
        description: `${product.name} has been added to your cart.`,
        icon: <Sparkles className="h-4 w-4" />,
      });
    } catch (error) {
      toast.error("Failed to add to cart", {
        description: "Please try again.",
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group"
    >
      <Card 
        className="bg-white border border-gray-200 shadow-lg rounded-2xl overflow-hidden transition-all duration-300 group-hover:shadow-2xl group-hover:border-nazir-emerald/50 group-hover:scale-105"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <CardContent className="p-5">
          <div className="w-full h-48 bg-gradient-to-br from-nazir-emerald/10 to-nazir-emerald/20 flex items-center justify-center rounded-xl mb-4 overflow-hidden relative border border-nazir-emerald/20">
            {product.image_url ? (
              <motion.img
                src={product.image_url}
                alt={product.name}
                className="w-full h-full object-cover"
                animate={{ scale: isHovered ? 1.15 : 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            ) : (
              <motion.div 
                className="flex items-center justify-center text-nazir-emerald/60"
                animate={{ 
                  rotate: isHovered ? 360 : 0,
                  scale: isHovered ? 1.1 : 1
                }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              >
                <ShoppingCart className="h-12 w-12" />
              </motion.div>
            )}
          </div>
          <motion.h2 
            className="text-xl font-semibold mb-2 text-nazir-charcoal"
            animate={{ y: isHovered ? -2 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {product.name}
          </motion.h2>
          <motion.p 
            className="text-gray-600 text-sm mb-3 line-clamp-2"
            animate={{ y: isHovered ? -2 : 0 }}
            transition={{ duration: 0.3, delay: 0.05 }}
          >
            Premium quality herbal product for natural wellness and beauty.
          </motion.p>
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-nazir-emerald/10 text-nazir-emerald border border-nazir-emerald/20">
              In Stock
            </span>
            <span className="text-xs text-gray-500">
              {product.stock} available
            </span>
          </div>
          <div className="flex items-center justify-between">
            <motion.span 
              className="text-lg font-bold text-nazir-emerald"
              animate={{ scale: isHovered ? 1.05 : 1 }}
              transition={{ duration: 0.3 }}
            >
              ${product.price.toFixed(2)}
            </motion.span>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                onClick={handleAddToCart}
                disabled={loading}
                className="bg-nazir-emerald hover:bg-nazir-emerald/90 text-white font-semibold px-4 py-2 rounded-xl shadow-md transition-all duration-300 hover:shadow-lg"
              >
                {loading ? 'Adding...' : 'Add to Cart'}
              </Button>
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
