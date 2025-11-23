import { useState } from 'react';
import { Navigation, Footer } from '@/components';

const IngredientGlossary = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Ingredients' },
    { id: 'herbs', name: 'Herbs' },
    { id: 'oils', name: 'Oils & Extracts' },
    { id: 'powders', name: 'Powders' },
    { id: 'essential', name: 'Essential Oils' },
    { id: 'vitamins', name: 'Vitamins & Minerals' }
  ];

  const ingredients = [
    {
      name: "Ashwagandha",
      scientific: "Withania somnifera",
      category: "herbs",
      description: "An ancient adaptogenic herb that helps the body manage stress and promotes overall wellness.",
      benefits: ["Reduces stress-induced hair loss", "Strengthens hair follicles", "Improves scalp circulation", "Anti-inflammatory properties"],
      traditionalUse: "Used in Ayurvedic medicine for over 3,000 years to promote vitality and strength.",
      safetyInfo: "Generally safe for topical use. Consult healthcare provider if pregnant or nursing.",
      dosage: "2-5% in formulations",
      origin: "India"
    },
    {
      name: "Fenugreek",
      scientific: "Trigonella foenum-graecum",
      category: "herbs",
      description: "Aromatic herb rich in proteins and nicotinic acid that nourishes hair follicles.",
      benefits: ["Stimulates hair growth", "Prevents dandruff", "Adds natural luster", "Reduces hair breakage"],
      traditionalUse: "Traditional Middle Eastern and Indian remedy for hair health and skin conditions.",
      safetyInfo: "Safe for external use. Patch test recommended for sensitive skin.",
      dosage: "3-7% in formulations",
      origin: "Mediterranean, South Asia"
    },
    {
      name: "Batana Oil",
      scientific: "Oenocarpus bataua",
      category: "oils",
      description: "Rare Amazonian fruit oil exceptionally rich in oleic and linoleic acids.",
      benefits: ["Accelerates hair growth", "Repairs damaged hair", "Deep conditioning", "UV protection"],
      traditionalUse: "Used by indigenous Amazon communities for centuries as a hair and skin treatment.",
      safetyInfo: "Generally safe. Avoid if allergic to palm oils.",
      dosage: "5-10% in formulations",
      origin: "Amazon Rainforest"
    },
    {
      name: "Chebe Powder",
      scientific: "Lupinus albus",
      category: "powders",
      description: "Traditional Chad hair treatment made from ground seeds and herbs.",
      benefits: ["Length retention", "Moisture sealing", "Strengthens hair shaft", "Prevents breakage"],
      traditionalUse: "Used by Basara women in Chad to achieve exceptionally long hair.",
      safetyInfo: "Safe for most hair types. Ensure proper mixing to prevent grittiness.",
      dosage: "10-15% in formulations",
      origin: "Chad, Central Africa"
    },
    {
      name: "Soursop Extract",
      scientific: "Annona muricata",
      category: "extracts",
      description: "Tropical fruit extract rich in vitamins C and E, plus antioxidants.",
      benefits: ["Scalp nourishment", "Promotes hair growth", "Anti-oxidant protection", "Vitamin enrichment"],
      traditionalUse: "Traditional Caribbean and South American remedy for hair and scalp health.",
      safetyInfo: "Generally safe. Avoid if allergic to Annonaceae family plants.",
      dosage: "2-5% in formulations",
      origin: "Caribbean, Central America"
    },
    {
      name: "Aloe Vera Gel",
      scientific: "Aloe barbadensis",
      category: "extracts",
      description: "Succulent plant gel containing 75 active components including vitamins, minerals, and amino acids.",
      benefits: ["Soothes scalp irritation", "Balances pH", "Moisturizes hair", "Provides amino acids"],
      traditionalUse: "Used in ancient Egyptian, Greek, and Roman medicine for healing and beautification.",
      safetyInfo: "Very safe. Rare allergic reactions reported.",
      dosage: "10-30% in formulations",
      origin: "North Africa, now cultivated worldwide"
    },
    {
      name: "Rosemary Essential Oil",
      scientific: "Rosmarinus officinalis",
      category: "essential",
      description: "Aromatic essential oil known for its stimulating and circulation-enhancing properties.",
      benefits: ["Stimulates hair follicles", "Improves circulation", "Anti-microbial", "Adds shine"],
      traditionalUse: "Mediterranean folk medicine for hair growth and memory enhancement.",
      safetyInfo: "Use diluted (1-2% max). Avoid during pregnancy.",
      dosage: "0.5-2% in formulations",
      origin: "Mediterranean"
    },
    {
      name: "Biotin (Vitamin B7)",
      scientific: "Biotin",
      category: "vitamins",
      description: "Water-soluble B-vitamin essential for keratin production and hair health.",
      benefits: ["Supports keratin production", "Strengthens hair shaft", "Improves hair elasticity", "Promotes healthy growth"],
      traditionalUse: "Modern supplement for hair, skin, and nail health.",
      safetyInfo: "Very safe. Excess amounts are excreted in urine.",
      dosage: "0.1-0.5% in formulations",
      origin: "Synthesized/derived from foods"
    }
  ];

  const filteredIngredients = ingredients.filter(ingredient => {
    const matchesSearch = ingredient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ingredient.scientific.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || ingredient.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-b from-nazir-emerald/10 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-nazir-charcoal mb-6">
              Ingredient Glossary
            </h1>
            <p className="text-xl text-nazir-charcoal/80 leading-relaxed">
              Comprehensive guide to every herb, oil, and botanical in our formulations. 
              Learn about the science, traditional uses, and benefits of each powerful ingredient.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 bg-nazir-offwhite">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Search Bar */}
            <div className="mb-6">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search ingredients by name or scientific name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 pl-12 rounded-lg text-nazir-charcoal outline-none focus:ring-2 focus:ring-nazir-emerald bg-white"
                />
                <span className="absolute left-4 top-3.5 text-nazir-charcoal/60">🔍</span>
              </div>
            </div>
            
            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-6 py-2 rounded-full font-medium transition-colors duration-200 ${
                    selectedCategory === category.id
                      ? 'bg-nazir-emerald text-white'
                      : 'bg-white text-nazir-charcoal hover:bg-nazir-emerald/10'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ingredients List */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredIngredients.map((ingredient, index) => (
              <div key={index} className="bg-nazir-offwhite rounded-xl p-8 hover:shadow-lg transition-shadow duration-300">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-display font-bold text-nazir-charcoal mb-2">
                      {ingredient.name}
                    </h3>
                    <p className="text-nazir-emerald italic">
                      {ingredient.scientific}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="bg-nazir-emerald/10 text-nazir-emerald px-3 py-1 rounded-full text-sm font-medium capitalize">
                      {ingredient.category}
                    </span>
                    <p className="text-sm text-nazir-charcoal/60 mt-2">
                      Origin: {ingredient.origin}
                    </p>
                  </div>
                </div>
                
                {/* Description */}
                <p className="text-nazir-charcoal/80 mb-6 leading-relaxed">
                  {ingredient.description}
                </p>
                
                {/* Benefits */}
                <div className="mb-6">
                  <h4 className="font-display font-bold text-nazir-charcoal mb-3">Key Benefits:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {ingredient.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="flex items-center space-x-2">
                        <div className="w-4 h-4 bg-nazir-emerald/20 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-nazir-emerald text-xs">•</span>
                        </div>
                        <span className="text-sm text-nazir-charcoal/80">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Traditional Use */}
                <div className="mb-6">
                  <h4 className="font-display font-bold text-nazir-charcoal mb-3">Traditional Use:</h4>
                  <p className="text-nazir-charcoal/80 text-sm leading-relaxed">
                    {ingredient.traditionalUse}
                  </p>
                </div>
                
                {/* Safety & Dosage */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg p-4">
                    <h5 className="font-display font-bold text-nazir-emerald mb-2 text-sm">Safety Info:</h5>
                    <p className="text-nazir-charcoal/80 text-sm">
                      {ingredient.safetyInfo}
                    </p>
                  </div>
                  <div className="bg-white rounded-lg p-4">
                    <h5 className="font-display font-bold text-nazir-emerald mb-2 text-sm">Recommended Dosage:</h5>
                    <p className="text-nazir-charcoal/80 text-sm">
                      {ingredient.dosage}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredIngredients.length === 0 && (
            <div className="text-center py-12">
              <p className="text-nazir-charcoal/70 text-lg">
                No ingredients found matching your search. Try different keywords or categories.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Reference Section */}
      <section className="py-16 bg-nazir-offwhite">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-display font-bold text-nazir-charcoal mb-8 text-center">
              Scientific References
            </h2>
            
            <div className="bg-white rounded-xl p-8">
              <p className="text-nazir-charcoal/80 mb-6">
                Our ingredient database is compiled from peer-reviewed scientific studies, traditional medicine texts, and clinical research. 
                We continuously update our information as new research becomes available.
              </p>
              
              <div className="space-y-4">
                <h3 className="font-display font-bold text-nazir-charcoal">Key Research Areas:</h3>
                <ul className="space-y-2 text-nazir-charcoal/80">
                  <li>• Dermatological research on hair follicle biology</li>
                  <li>• Clinical studies on herbal hair growth treatments</li>
                  <li>• Traditional medicine documentation and ethnobotanical research</li>
                  <li>• Safety and toxicology studies for topical applications</li>
                </ul>
              </div>
              
              <div className="mt-8 p-4 bg-nazir-emerald/10 rounded-lg">
                <p className="text-sm text-nazir-charcoal/80">
                  <strong>Note:</strong> This information is for educational purposes only. Always consult with a healthcare provider 
                  before starting new treatments, especially if you have existing health conditions or are pregnant/nursing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default IngredientGlossary;
