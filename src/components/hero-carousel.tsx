'use client';

import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import type { EmblaOptionsType, EmblaCarouselType } from 'embla-carousel';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const heroSlides = [
  {
    id: 1,
    title: 'Be Set Apart in Beauty',
    subtitle: 'Pure Herbal Blends for Healthy Hair & Natural Wellness',
    image: '/images/hero-1.jpg',
    cta: 'Shop Now',
    ctaHref: '/shop',
  },
  {
    id: 2,
    title: 'Nourish Your Roots',
    subtitle: 'Herbal Solutions for Stronger, Healthier Hair',
    image: '/images/hero-2.jpg',
    cta: 'Discover More',
    ctaHref: '/about',
  },
  {
    id: 3,
    title: 'Nature Meets Science',
    subtitle: 'Premium Herbal Blends for Radiant Beauty',
    image: '/images/hero-3.jpg',
    cta: 'Explore Products',
    ctaHref: '/shop',
  },
];

type PropType = {
  slides: typeof heroSlides;
  options?: EmblaOptionsType;
  plugins?: any[]; // We'll type this more specifically if needed
};

export function HeroCarousel(props: PropType) {
  const { slides, options } = props;
  const [emblaRef, emblaApi] = useEmblaCarousel(options);
  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
  const [nextBtnEnabled, setNextBtnEnabled] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollPrev = useCallback(
    () => emblaApi && emblaApi.scrollPrev(),
    [emblaApi]
  );
  
  const scrollNext = useCallback(
    () => emblaApi && emblaApi.scrollNext(),
    [emblaApi]
  );

  const scrollTo = useCallback(
    (index: number) => emblaApi && emblaApi.scrollTo(index),
    [emblaApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setPrevBtnEnabled(emblaApi.canScrollPrev());
    setNextBtnEnabled(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    
    onSelect();
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <motion.div 
      className="relative w-full overflow-hidden pt-16"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {slides.map((slide) => (
            <motion.div 
              key={slide.id} 
              className="relative w-full flex-[0_0_100%] min-w-0"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <div 
                className="relative w-full h-[80vh] bg-cover bg-center flex items-center"
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                <div className="absolute inset-0 bg-black/30" />
                <div className="container mx-auto px-4 relative z-10 text-white">
                  <motion.div 
                    className="max-w-2xl"
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                  >
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4">
                      {slide.title}
                    </h1>
                    <motion.p 
                      className="text-xl md:text-2xl mb-8"
                      initial={{ y: 30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.5 }}
                    >
                      {slide.subtitle}
                    </motion.p>
                    <motion.div
                      initial={{ y: 30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.7 }}
                    >
                      <Button 
                        asChild
                        className="bg-nazir-emerald hover:bg-nazir-emerald/90 text-white font-medium py-4 px-8 rounded-full text-lg transition-all duration-200 hover:shadow-lg hover:shadow-nazir-emerald/30"
                      >
                        <a href={slide.ctaHref}>
                          {slide.cta}
                        </a>
                      </Button>
                    </motion.div>
                    <motion.div 
                      className="mt-6 flex items-center space-x-2 text-sm"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.9 }}
                    >
                      <span>100% Natural</span>
                      <span>•</span>
                      <span>Organic</span>
                      <span>•</span>
                      <span>Handcrafted</span>
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <Button
        className={`absolute left-4 top-1/2 -translate-y-1/2 rounded-full w-12 h-12 p-0 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-0 ${!prevBtnEnabled ? 'opacity-50 cursor-default' : ''}`}
        onClick={scrollPrev}
        disabled={!prevBtnEnabled}
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </Button>
      
      <Button
        className={`absolute right-4 top-1/2 -translate-y-1/2 rounded-full w-12 h-12 p-0 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-0 ${!nextBtnEnabled ? 'opacity-50 cursor-default' : ''}`}
        onClick={scrollNext}
        disabled={!nextBtnEnabled}
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </Button>

      {/* Dots */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center space-x-2">
        {scrollSnaps.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-all ${index === selectedIndex ? 'bg-white w-8' : 'bg-white/50'}`}
            onClick={() => scrollTo(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </motion.div>
  );
}

// Default export with autoplay
import Autoplay from 'embla-carousel-autoplay';

export function HeroCarouselWithAutoplay() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);
  
  if (!mounted) {
    return <div className="w-full h-[80vh] bg-gray-100 pt-16" />;
  }
  
  return (
    <HeroCarousel 
      slides={heroSlides} 
      options={{
        loop: true,
        align: 'start',
        skipSnaps: false,
      }}
      plugins={[
        Autoplay({
          delay: 6000,
          stopOnInteraction: false,
          stopOnMouseEnter: true,
        }),
      ]}
    />
  );
}
