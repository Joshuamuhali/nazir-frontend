import { Link } from 'react-router-dom';
import { Navigation, Footer } from '@/components';

const RitualPhilosophy = () => {
  const principles = [
    {
      title: "Holistic Approach",
      description: "We believe true beauty comes from within. Our ritual addresses not just the physical hair, but the emotional and spiritual aspects of self-care.",
      icon: "🌿"
    },
    {
      title: "Ancient Wisdom",
      description: "Drawing from centuries of herbal knowledge passed down through generations, we honor traditional remedies while embracing modern science.",
      icon: "📿"
    },
    {
      title: "Mindful Practice",
      description: "Each step of the ritual is designed to be a moment of mindfulness, connecting you with nature and yourself.",
      icon: "🧘"
    },
    {
      title: "Sustainable Beauty",
      description: "Our philosophy extends to sustainable sourcing and eco-conscious practices that honor both your health and the planet.",
      icon: "🌍"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-b from-nazir-emerald/10 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <nav className="text-sm text-nazir-charcoal/60 mb-4">
              <Link to="/ritual" className="hover:text-nazir-emerald transition-colors">The Nazir Ritual</Link>
              <span className="mx-2">/</span>
              <span className="text-nazir-charcoal">Our Philosophy</span>
            </nav>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-nazir-charcoal mb-6">
              Our Philosophy
            </h1>
            <p className="text-xl text-nazir-charcoal/80 leading-relaxed">
              At Nazir, we believe that hair care is more than just a routine—it's a sacred ritual that honors the connection between nature, body, and soul.
            </p>
          </div>
        </div>
      </section>

      {/* Main Philosophy */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-nazir-charcoal mb-6">
                Beauty in Balance
              </h2>
              <p className="text-lg text-nazir-charcoal/80 mb-6 leading-relaxed">
                Our philosophy is rooted in the understanding that true beauty emerges from balance—balance between ancient wisdom and modern science, between nurturing yourself and honoring nature, between the external and the internal.
              </p>
              <p className="text-lg text-nazir-charcoal/80 mb-6 leading-relaxed">
                The Nazir Ritual is designed to restore this balance in your life and your hair. Each product, each step, each moment is crafted with intention to help you reconnect with your natural essence.
              </p>
              <p className="text-lg text-nazir-charcoal/80 leading-relaxed">
                We don't just sell products; we share a way of life that honors the sacredness of self-care and the power of nature's pharmacy.
              </p>
            </div>
            
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-nazir-emerald/20 to-nazir-gold/20 rounded-xl flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-8xl mb-4">🌿</div>
                  <h3 className="text-2xl font-display font-bold text-nazir-charcoal mb-2">
                    Natural Wisdom
                  </h3>
                  <p className="text-nazir-charcoal/80">
                    Honoring centuries of herbal knowledge
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="py-16 md:py-24 bg-nazir-offwhite">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-nazir-charcoal mb-4">
              Our Core Principles
            </h2>
            <p className="text-lg text-nazir-charcoal/70 max-w-2xl mx-auto">
              The values that guide every aspect of the Nazir Ritual
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {principles.map((principle, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 bg-nazir-emerald rounded-full flex items-center justify-center mx-auto mb-6 text-4xl group-hover:scale-110 transition-transform duration-300">
                  {principle.icon}
                </div>
                <h3 className="text-xl font-display font-bold text-nazir-charcoal mb-3">
                  {principle.title}
                </h3>
                <p className="text-nazir-charcoal/80 leading-relaxed">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-nazir-charcoal mb-8 text-center">
              Our Commitment to You
            </h2>
            
            <div className="space-y-6">
              {[
                {
                  title: "Pure Ingredients",
                  description: "We source only the finest, most potent herbs and natural ingredients, never compromising on quality for cost."
                },
                {
                  title: "Ethical Sourcing",
                  description: "Every ingredient is ethically sourced, supporting sustainable farming practices and fair trade partnerships."
                },
                {
                  title: "Scientific Backing",
                  description: "While rooted in tradition, our formulations are validated by modern scientific research to ensure efficacy."
                },
                {
                  title: "Transparency",
                  description: "We believe in complete transparency about our ingredients, processes, and the impact of our products."
                }
              ].map((commitment, index) => (
                <div key={index} className="bg-nazir-offwhite rounded-xl p-6">
                  <h3 className="text-xl font-display font-bold text-nazir-emerald mb-3">
                    {commitment.title}
                  </h3>
                  <p className="text-nazir-charcoal/80 leading-relaxed">
                    {commitment.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Join the Ritual */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-nazir-emerald to-nazir-emerald/90 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Begin Your Journey
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-white/90">
            Discover the transformative power of the Nazir Ritual and join thousands who have found their natural beauty through our holistic approach.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/ritual/process"
              className="bg-white text-nazir-emerald font-medium py-3 px-8 rounded-full hover:bg-gray-100 transition-colors duration-200"
            >
              Learn the Process
            </Link>
            <Link 
              to="/products"
              className="border-2 border-white text-white font-medium py-3 px-8 rounded-full hover:bg-white/10 transition-colors duration-200"
            >
              Shop Ritual Products
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default RitualPhilosophy;
