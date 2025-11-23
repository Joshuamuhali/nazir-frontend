import { HeroCarouselWithAutoplay } from '@/components/hero-carousel';
import { Navigation, Footer } from '@/components';
import { ScrollAnimation, StaggerContainer, StaggerItem } from '@/components/scroll-animation';
import { useProducts } from '@/hooks/useProducts';
import { useTestimonials } from '@/hooks/useTestimonials';
import { ProductCard } from '@/components/ProductCard';
import { Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const { featuredProducts, loading: productsLoading, error: productsError } = useProducts();
  const { featuredTestimonials, loading: testimonialsLoading } = useTestimonials(true);
  const router = useNavigate();

  const loading = productsLoading || testimonialsLoading;

  // Show loading state
  if (loading) {
    return (
      <main className="min-h-screen">
        <Navigation />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4 text-nazir-emerald" />
            <p className="text-nazir-charcoal">Loading...</p>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  // Show error state
  if (productsError) {
    return (
      <main className="min-h-screen">
        <Navigation />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <p className="text-red-500 mb-4">Error loading content</p>
            <button 
              onClick={() => window.location.reload()} 
              className="bg-nazir-emerald text-white px-4 py-2 rounded"
            >
              Try Again
            </button>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroCarouselWithAutoplay />
      
      {/* About Section */}
      <ScrollAnimation direction="up" delay={0.2}>
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <ScrollAnimation direction="right" delay={0.4}>
                <div className="relative rounded-xl overflow-hidden aspect-square">
                  <div className="absolute inset-0 bg-nazir-emerald/10" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-8">
                      <h2 className="text-4xl font-display font-bold text-nazir-charcoal mb-4">
                        About Nazir
                      </h2>
                      <p className="text-nazir-charcoal/80 mb-6">
                        At Nazir, we believe beauty should be pure, honest, and powerful.
                      </p>
                      <button className="btn-primary">
                        Our Story
                      </button>
                    </div>
                  </div>
                </div>
              </ScrollAnimation>
              
              <ScrollAnimation direction="left" delay={0.6}>
                <div>
                  <h2 className="text-3xl md:text-4xl font-display font-bold text-nazir-charcoal mb-6">
                    Pure Herbal Blends for Natural Beauty
                  </h2>
                  <p className="text-lg text-nazir-charcoal/80 mb-6">
                    Every Nazir product is handcrafted using the finest herbs like ashwagandha, fenugreek, and batana oil to promote natural hair growth and wellness from within. Our formulations are free from harsh chemicals and synthetic ingredients.
                  </p>
                  <StaggerContainer staggerDelay={0.1}>
                    <div className="grid grid-cols-2 gap-6 mt-8">
                      <StaggerItem direction="up">
                        <div className="bg-nazir-offwhite p-6 rounded-lg">
                          <h3 className="font-display font-bold text-nazir-emerald text-xl mb-2">100% Natural</h3>
                          <p className="text-nazir-charcoal/70">Pure, plant-based ingredients for your hair and skin.</p>
                        </div>
                      </StaggerItem>
                      <StaggerItem direction="up">
                        <div className="bg-nazir-offwhite p-6 rounded-lg">
                          <h3 className="font-display font-bold text-nazir-emerald text-xl mb-2">Cruelty-Free</h3>
                          <p className="text-nazir-charcoal/70">Never tested on animals, always tested with love.</p>
                        </div>
                      </StaggerItem>
                    </div>
                  </StaggerContainer>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </section>
      </ScrollAnimation>
      
      {/* Featured Products */}
      <ScrollAnimation direction="fade" delay={0.8}>
        <section className="py-16 md:py-24 bg-nazir-offwhite">
          <div className="container mx-auto px-4">
            <ScrollAnimation direction="up" delay={0.2}>
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-nazir-charcoal mb-4">
                  Our Products
                </h2>
                <p className="text-lg text-nazir-charcoal/70 max-w-2xl mx-auto">
                  Handcrafted with natural ingredients to nourish and strengthen your hair.
                </p>
              </div>
            </ScrollAnimation>
            
            {loading ? (
              <div className="flex justify-center items-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-nazir-emerald" />
              </div>
            ) : featuredProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-nazir-charcoal/70">No featured products available at the moment.</p>
              </div>
            ) : (
              <StaggerContainer staggerDelay={0.15}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {featuredProducts.map((product, index) => (
                    <StaggerItem key={product.id} direction="up">
                      <ProductCard product={product} index={index} />
                    </StaggerItem>
                  ))}
                </div>
              </StaggerContainer>
            )}
            
            <ScrollAnimation direction="up" delay={1.2}>
              <div className="text-center mt-12">
                <button 
                  onClick={() => router('/products')}
                  className="btn-secondary px-8 py-3"
                >
                  View All Products
                </button>
              </div>
            </ScrollAnimation>
          </div>
        </section>
      </ScrollAnimation>
      
      {/* Testimonials */}
      <ScrollAnimation direction="fade" delay={1.4}>
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4">
            <ScrollAnimation direction="up" delay={0.2}>
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-nazir-charcoal mb-4">
                  What Our Customers Say
                </h2>
              </div>
            </ScrollAnimation>
            
            {loading ? (
              <div className="flex justify-center items-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-nazir-emerald" />
              </div>
            ) : featuredTestimonials.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-nazir-charcoal/70">No testimonials available at the moment.</p>
              </div>
            ) : (
              <StaggerContainer staggerDelay={0.2}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {featuredTestimonials.map((testimonial) => (
                    <StaggerItem key={testimonial.id} direction="up">
                      <div className="bg-nazir-offwhite p-8 rounded-xl">
                        <div className="text-nazir-gold text-4xl mb-4">"</div>
                        <p className="text-nazir-charcoal/80 mb-6 italic">{testimonial.quote}</p>
                        <div className="font-medium text-nazir-charcoal">
                          {testimonial.customer_name} • {testimonial.customer_location}
                        </div>
                      </div>
                    </StaggerItem>
                  ))}
                </div>
              </StaggerContainer>
            )}
          </div>
        </section>
      </ScrollAnimation>
      
      {/* CTA Section */}
      <ScrollAnimation direction="scale" delay={1.6}>
        <section className="py-16 md:py-24 bg-gradient-to-r from-nazir-emerald to-nazir-emerald/90 text-white">
          <div className="container mx-auto px-4 text-center">
            <ScrollAnimation direction="up" delay={0.3}>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                Ready to Transform Your Hair?
              </h2>
              <p className="text-xl mb-8 max-w-2xl mx-auto text-white/90">
                Experience the power of nature with our premium herbal hair care products.
              </p>
              <StaggerContainer staggerDelay={0.2}>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <StaggerItem direction="up">
                    <button 
                      onClick={() => router('/products')}
                      className="btn-secondary"
                    >
                      Shop Now
                    </button>
                  </StaggerItem>
                  <StaggerItem direction="up">
                    <button className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-3 rounded-full font-medium transition-colors duration-200">
                      Learn More
                    </button>
                  </StaggerItem>
                </div>
              </StaggerContainer>
            </ScrollAnimation>
          </div>
        </section>
      </ScrollAnimation>
      
      
      <Footer />
    </main>
  );
};

export default Home;
