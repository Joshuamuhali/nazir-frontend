import { Link } from 'react-router-dom';
import { Navigation, Footer } from '@/components';

const Ritual = () => {
  const ritualSteps = [
    {
      step: 1,
      title: "Cleanse & Prepare",
      description: "Begin with our gentle herbal cleanser to remove impurities and prepare your hair for treatment.",
      image: "/images/ritual-cleanse.jpg"
    },
    {
      step: 2,
      title: "Nourish & Treat",
      description: "Apply our herbal oil blend, massaging deeply into scalp and hair to deliver nutrients.",
      image: "/images/ritual-treat.jpg"
    },
    {
      step: 3,
      title: "Strengthen & Protect",
      description: "Seal with our protective herbal serum to lock in moisture and shield from damage.",
      image: "/images/ritual-protect.jpg"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-b from-nazir-emerald/10 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-nazir-charcoal mb-6">
              The Nazir Ritual
            </h1>
            <p className="text-xl text-nazir-charcoal/80 leading-relaxed mb-8">
              A sacred journey of self-care that transforms your hair and nurtures your soul. 
              Discover the ancient wisdom of herbal hair care in three simple steps.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/ritual/philosophy"
                className="bg-nazir-emerald text-white font-medium py-3 px-8 rounded-full hover:bg-nazir-emerald/90 transition-colors duration-200"
              >
                Our Philosophy
              </Link>
              <Link 
                to="/ritual/process"
                className="border-2 border-nazir-emerald text-nazir-emerald font-medium py-3 px-8 rounded-full hover:bg-nazir-emerald/10 transition-colors duration-200"
              >
                The Process
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* The Three Steps */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-nazir-charcoal mb-4">
              Three Steps to Transformation
            </h2>
            <p className="text-lg text-nazir-charcoal/70 max-w-2xl mx-auto">
              Our ritual is designed to be simple yet profound, fitting seamlessly into your self-care routine.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ritualSteps.map((step) => (
              <div key={step.step} className="text-center group">
                <div className="relative mb-6 overflow-hidden rounded-xl">
                  <div className="aspect-square bg-nazir-emerald/10 flex items-center justify-center">
                    <div className="text-6xl font-display font-bold text-nazir-emerald/30">
                      {step.step}
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-nazir-emerald/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <h3 className="text-2xl font-display font-bold text-nazir-charcoal mb-3">
                  {step.title}
                </h3>
                <p className="text-nazir-charcoal/80 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 md:py-24 bg-nazir-offwhite">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-nazir-charcoal mb-6">
                Benefits of the Ritual
              </h2>
              <div className="space-y-4">
                {[
                  "Strengthens hair from root to tip",
                  "Promotes natural hair growth",
                  "Reduces breakage and split ends",
                  "Adds natural shine and luster",
                  "Soothes scalp and reduces irritation",
                  "Connects you with nature's wisdom"
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-nazir-emerald rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <p className="text-nazir-charcoal/80">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-nazir-emerald/20 to-nazir-gold/20 rounded-xl flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-6xl mb-4">🌿</div>
                  <h3 className="text-2xl font-display font-bold text-nazir-charcoal mb-2">
                    Nature's Best
                  </h3>
                  <p className="text-nazir-charcoal/80">
                    100% natural ingredients for your hair care ritual
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products for Ritual */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-nazir-charcoal mb-4">
              Complete Your Ritual
            </h2>
            <p className="text-lg text-nazir-charcoal/70 max-w-2xl mx-auto">
              Discover the products that make the Nazir Ritual transformative
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Herbal Cleanser",
                description: "Gentle, sulfate-free formula with ashwagandha and aloe",
                price: "$28"
              },
              {
                name: "Hair Growth Oil",
                description: "Potent blend of batana oil, fenugreek, and essential herbs",
                price: "$45"
              },
              {
                name: "Protective Serum",
                description: "Lightweight sealant with chebe powder and natural proteins",
                price: "$35"
              }
            ].map((product, index) => (
              <div key={index} className="bg-nazir-offwhite rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="aspect-square bg-nazir-emerald/10 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-4xl">🌿</span>
                </div>
                <h3 className="text-xl font-display font-bold text-nazir-charcoal mb-2">
                  {product.name}
                </h3>
                <p className="text-nazir-charcoal/80 mb-4">{product.description}</p>
                <div className="text-2xl font-display font-bold text-nazir-emerald mb-4">
                  {product.price}
                </div>
                <button className="w-full bg-nazir-emerald text-white font-medium py-2 px-4 rounded-lg hover:bg-nazir-emerald/90 transition-colors duration-200">
                  Add to Ritual
                </button>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link 
              to="/products"
              className="border-2 border-nazir-emerald text-nazir-emerald font-medium py-3 px-8 rounded-full hover:bg-nazir-emerald/10 transition-colors duration-200"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-nazir-emerald to-nazir-emerald/90 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="text-6xl mb-6">"</div>
            <p className="text-xl md:text-2xl mb-8 font-display italic">
              The Nazir Ritual has completely transformed my hair care routine. 
              My hair has never been stronger, healthier, or more beautiful. 
              It's not just a routine, it's a sacred moment of self-care I look forward to every week.
            </p>
            <div className="text-lg">
              <strong>Sarah M.</strong> • Verified Customer
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Ritual;
