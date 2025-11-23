import { Link } from 'react-router-dom';
import { Navigation, Footer } from '@/components';

const RitualProcess = () => {
  const steps = [
    {
      phase: "Preparation",
      duration: "5 minutes",
      description: "Set the mood and prepare your space for the ritual",
      details: [
        "Find a quiet, comfortable space",
        "Gather your ritual products",
        "Play calming music if desired",
        "Take three deep breaths to center yourself"
      ],
      tips: "This mental preparation helps you transition from daily stress to a state of mindful self-care."
    },
    {
      phase: "Cleanse",
      duration: "10-15 minutes",
      description: "Gently cleanse your hair and scalp with our herbal formula",
      details: [
        "Wet hair thoroughly with warm water",
        "Apply Herbal Cleanser focusing on the scalp",
        "Massage gently for 2-3 minutes to stimulate circulation",
        "Rinse completely and pat hair dry with a soft towel"
      ],
      tips: "Focus on the sensation of the cleanser and the massage. This is not just cleaning—it's purifying."
    },
    {
      phase: "Treat",
      duration: "20-30 minutes",
      description: "Apply the Hair Growth Oil with intention and care",
      details: [
        "Warm the oil between your palms",
        "Section hair and apply oil from root to tip",
        "Massage scalp for 5-10 minutes using circular motions",
        "Cover with a warm towel and let it penetrate"
      ],
      tips: "While massaging, visualize healthy, strong hair growing. Your intention matters."
    },
    {
      phase: "Protect",
      duration: "5 minutes",
      description: "Seal the treatment and protect your hair",
      details: [
        "Apply Protective Serum to seal in moisture",
        "Focus on ends and damaged areas",
        "Style as desired or let air dry naturally",
        "Avoid heat styling for at least 24 hours"
      ],
      tips: "This final step locks in all the nutrients and creates a protective barrier."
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
              <span className="text-nazir-charcoal">The Process</span>
            </nav>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-nazir-charcoal mb-6">
              The Process
            </h1>
            <p className="text-xl text-nazir-charcoal/80 leading-relaxed">
              Step-by-step guidance for your sacred hair care ritual. 
              Each phase is designed to maximize the benefits while creating a moment of mindfulness in your day.
            </p>
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-nazir-charcoal mb-4">
              Four Phases of Transformation
            </h2>
            <p className="text-lg text-nazir-charcoal/70 max-w-2xl mx-auto">
              Complete ritual time: 40-60 minutes • Recommended frequency: 2-3 times per week
            </p>
          </div>
          
          <div className="space-y-12">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Timeline connector */}
                {index < steps.length - 1 && (
                  <div className="absolute left-8 top-24 w-0.5 h-24 bg-nazir-emerald/20 hidden md:block" />
                )}
                
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  {/* Step number */}
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-nazir-emerald rounded-full flex items-center justify-center text-white text-xl font-display font-bold">
                      {index + 1}
                    </div>
                  </div>
                  
                  {/* Step content */}
                  <div className="flex-grow">
                    <div className="bg-nazir-offwhite rounded-xl p-8">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                        <h3 className="text-2xl font-display font-bold text-nazir-charcoal mb-2 sm:mb-0">
                          {step.phase}
                        </h3>
                        <div className="flex items-center space-x-2 text-nazir-emerald">
                          <span className="text-2xl">⏱</span>
                          <span className="font-medium">{step.duration}</span>
                        </div>
                      </div>
                      
                      <p className="text-lg text-nazir-charcoal/80 mb-6">
                        {step.description}
                      </p>
                      
                      <div className="mb-6">
                        <h4 className="font-display font-bold text-nazir-charcoal mb-3">Step-by-step:</h4>
                        <ol className="space-y-2">
                          {step.details.map((detail, detailIndex) => (
                            <li key={detailIndex} className="flex items-start space-x-3">
                              <span className="w-6 h-6 bg-nazir-emerald/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="text-nazir-emerald text-xs font-bold">{detailIndex + 1}</span>
                              </span>
                              <span className="text-nazir-charcoal/80">{detail}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border-l-4 border-nazir-emerald">
                        <div className="flex items-start space-x-2">
                          <span className="text-nazir-emerald text-xl">💡</span>
                          <div>
                            <h5 className="font-display font-bold text-nazir-charcoal mb-1">Pro Tip</h5>
                            <p className="text-nazir-charcoal/80 text-sm">{step.tips}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Practices */}
      <section className="py-16 md:py-24 bg-nazir-offwhite">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-nazir-charcoal mb-4">
              Best Practices
            </h2>
            <p className="text-lg text-nazir-charcoal/70 max-w-2xl mx-auto">
              Tips to enhance your ritual experience and results
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Consistency is Key",
                description: "Regular practice amplifies results. Try to maintain your ritual schedule.",
                icon: "📅"
              },
              {
                title: "Listen to Your Hair",
                description: "Adjust frequency based on your hair's needs and response to the ritual.",
                icon: "👂"
              },
              {
                title: "Stay Hydrated",
                description: "Drink water before and after your ritual to support overall hair health.",
                icon: "💧"
              },
              {
                title: "Patience & Trust",
                description: "Natural transformation takes time. Trust the process and be patient.",
                icon: "⏳"
              },
              {
                title: "Document Your Journey",
                description: "Take photos and notes to track your progress and celebrate milestones.",
                icon: "📸"
              },
              {
                title: "Mindful Breathing",
                description: "Incorporate deep breathing throughout the ritual for enhanced relaxation.",
                icon: "🌬️"
              }
            ].map((practice, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="text-4xl mb-4">{practice.icon}</div>
                <h3 className="text-lg font-display font-bold text-nazir-charcoal mb-2">
                  {practice.title}
                </h3>
                <p className="text-nazir-charcoal/80 text-sm">
                  {practice.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-nazir-charcoal mb-8 text-center">
              Frequently Asked Questions
            </h2>
            
            <div className="space-y-6">
              {[
                {
                  question: "How often should I perform the ritual?",
                  answer: "We recommend 2-3 times per week for optimal results, but you can adjust based on your hair's needs and your schedule."
                },
                {
                  question: "Can I customize the ritual for my hair type?",
                  answer: "Absolutely! The ritual is designed to be adaptable. You can adjust the amount of product and timing based on your specific hair type and concerns."
                },
                {
                  question: "What if I don't have much time?",
                  answer: "Even a shortened version of the ritual (just the cleanse and treat phases) can be beneficial. Quality matters more than quantity."
                },
                {
                  question: "How long until I see results?",
                  answer: "Most people notice improved texture and shine within 2-3 weeks. Significant growth and strength improvements typically appear after 2-3 months of consistent practice."
                }
              ].map((faq, index) => (
                <div key={index} className="bg-nazir-offwhite rounded-xl p-6">
                  <h3 className="text-lg font-display font-bold text-nazir-emerald mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-nazir-charcoal/80">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-nazir-emerald to-nazir-emerald/90 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Ready to Begin Your Ritual?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-white/90">
            Gather your products and create your sacred space. Your transformation journey starts now.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/products"
              className="bg-white text-nazir-emerald font-medium py-3 px-8 rounded-full hover:bg-gray-100 transition-colors duration-200"
            >
              Get Ritual Products
            </Link>
            <Link 
              to="/ritual/philosophy"
              className="border-2 border-white text-white font-medium py-3 px-8 rounded-full hover:bg-white/10 transition-colors duration-200"
            >
              Read Our Philosophy
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default RitualProcess;
