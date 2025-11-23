import { Navigation, Footer } from '@/components';

const Ingredients = () => {
  const keyIngredients = [
    {
      name: "Ashwagandha",
      scientific: "Withania somnifera",
      description: "An ancient adaptogenic herb that strengthens hair follicles and reduces stress-related hair loss.",
      benefits: ["Promotes hair growth", "Reduces breakage", "Strengthens roots", "Anti-inflammatory"],
      origin: "India, cultivated for over 3,000 years"
    },
    {
      name: "Fenugreek",
      scientific: "Trigonella foenum-graecum",
      description: "Rich in proteins and nicotinic acid that stimulate hair growth and add luster.",
      benefits: ["Prevents hair loss", "Adds shine", "Moisturizes scalp", "Fights dandruff"],
      origin: "Mediterranean and South Asia"
    },
    {
      name: "Batana Oil",
      scientific: "Oenocarpus bataua",
      description: "Rare Amazonian oil known as the 'miracle hair growth oil' for its remarkable restorative properties.",
      benefits: ["Accelerates growth", "Repairs damage", "Deep conditioning", "UV protection"],
      origin: "Amazon Rainforest, harvested sustainably"
    },
    {
      name: "Chebe Powder",
      scientific: "Lupinus albus",
      description: "Traditional Chad hair treatment that strengthens hair and prevents breakage.",
      benefits: ["Length retention", "Moisture retention", "Strengthens hair", "Protects ends"],
      origin: "Chad, used by Basara women for centuries"
    },
    {
      name: "Soursop",
      scientific: "Annona muricata",
      description: "Tropical fruit rich in vitamins and minerals that nourish hair follicles.",
      benefits: ["Scalp health", "Hair growth", "Anti-oxidant", "Vitamins A & C"],
      origin: "Caribbean and Central America"
    },
    {
      name: "Aloe Vera",
      scientific: "Aloe barbadensis",
      description: "Soothing plant that balances scalp pH and provides essential amino acids.",
      benefits: ["Scalp soothing", "pH balance", "Moisturizing", "Hair conditioning"],
      origin: "North Africa, now cultivated worldwide"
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
              Our Ingredients
            </h1>
            <p className="text-xl text-nazir-charcoal/80 leading-relaxed">
              Discover the powerful herbs and botanicals that make Nazir products transformative. 
              Each ingredient is carefully selected for its potency, purity, and proven benefits.
            </p>
          </div>
        </div>
      </section>

      {/* Key Ingredients Grid */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-nazir-charcoal mb-4">
              Key Ingredients
            </h2>
            <p className="text-lg text-nazir-charcoal/70 max-w-2xl mx-auto">
              The stars of our formulations, each with unique properties for hair health
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {keyIngredients.map((ingredient, index) => (
              <div key={index} className="bg-nazir-offwhite rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-display font-bold text-nazir-charcoal mb-1">
                        {ingredient.name}
                      </h3>
                      <p className="text-sm text-nazir-emerald italic">
                        {ingredient.scientific}
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-nazir-emerald/20 rounded-full flex items-center justify-center">
                      <span className="text-2xl">🌿</span>
                    </div>
                  </div>
                  
                  <p className="text-nazir-charcoal/80 mb-4 leading-relaxed">
                    {ingredient.description}
                  </p>
                  
                  <div className="mb-4">
                    <h4 className="font-display font-bold text-nazir-charcoal mb-2 text-sm">Key Benefits:</h4>
                    <div className="flex flex-wrap gap-2">
                      {ingredient.benefits.map((benefit, benefitIndex) => (
                        <span 
                          key={benefitIndex}
                          className="bg-nazir-emerald/10 text-nazir-emerald text-xs px-3 py-1 rounded-full"
                        >
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="text-sm text-nazir-charcoal/60 border-t border-nazir-emerald/20 pt-3">
                    <strong>Origin:</strong> {ingredient.origin}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sourcing Philosophy */}
      <section className="py-16 md:py-24 bg-nazir-offwhite">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-nazir-charcoal mb-6">
                Our Sourcing Philosophy
              </h2>
              <p className="text-lg text-nazir-charcoal/80 mb-6 leading-relaxed">
                We believe the quality of our products begins with the quality of our ingredients. 
                That's why we go to extraordinary lengths to source the finest herbs and botanicals from around the world.
              </p>
              <div className="space-y-4">
                {[
                  "Direct partnerships with sustainable farms",
                  "Fair trade practices that support communities",
                  "Rigorous testing for purity and potency",
                  "Seasonal harvesting for maximum efficacy",
                  "Small-batch processing to preserve nutrients"
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-nazir-emerald rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <p className="text-nazir-charcoal/80">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-nazir-emerald/20 to-nazir-gold/20 rounded-xl flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-8xl mb-4">🌍</div>
                  <h3 className="text-2xl font-display font-bold text-nazir-charcoal mb-2">
                    Global Sourcing
                  </h3>
                  <p className="text-nazir-charcoal/80">
                    Bringing the world's best herbs to your hair care ritual
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-nazir-charcoal mb-4">
              Quality Assurance
            </h2>
            <p className="text-lg text-nazir-charcoal/70 max-w-2xl mx-auto">
              Our commitment to purity and potency
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                title: "Lab Tested",
                description: "Every batch tested for purity and contaminants",
                icon: "🔬"
              },
              {
                title: "Organic Preferred",
                description: "Prioritizing organic and wild-crafted ingredients",
                icon: "🌱"
              },
              {
                title: "No Fillers",
                description: "100% active ingredients with no artificial additives",
                icon: "✨"
              },
              {
                title: "Fresh Processed",
                description: "Small batches to ensure maximum freshness",
                icon: "⚡"
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-nazir-emerald rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                  {item.icon}
                </div>
                <h3 className="text-lg font-display font-bold text-nazir-charcoal mb-2">
                  {item.title}
                </h3>
                <p className="text-nazir-charcoal/80 text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ingredient Glossary Link */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-nazir-emerald to-nazir-emerald/90 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Want to Learn More?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-white/90">
            Explore our comprehensive ingredient glossary to discover the science behind each botanical.
          </p>
          <a
            href="/ingredients/glossary"
            className="bg-white text-nazir-emerald font-medium py-3 px-8 rounded-full hover:bg-gray-100 transition-colors duration-200 inline-block"
          >
            View Ingredient Glossary
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Ingredients;
