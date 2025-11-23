import { Link } from 'react-router-dom';
import { Navigation, Footer } from '@/components';

const Learn = () => {
  const resources = [
    {
      title: "Blog",
      description: "Expert tips, tutorials, and insights on natural hair care and herbal wellness.",
      icon: "📝",
      href: "/blog",
      features: ["Weekly articles", "Expert advice", "DIY recipes", "Ingredient spotlights"]
    },
    {
      title: "Video Tutorials",
      description: "Step-by-step guides for mastering the Nazir Ritual and hair care techniques.",
      icon: "🎥",
      href: "/tutorials",
      features: ["Ritual demonstrations", "Styling tips", "Ingredient education", "Product reviews"]
    },
    {
      title: "Ingredient Glossary",
      description: "Comprehensive guide to every herb and botanical in our formulations.",
      icon: "🌿",
      href: "/ingredients/glossary",
      features: ["Scientific information", "Traditional uses", "Benefits explained", "Safety profiles"]
    }
  ];

  const recentArticles = [
    {
      title: "The Science Behind Ashwagandha for Hair Growth",
      excerpt: "Discover how this ancient adaptogenic herb works to strengthen hair follicles and reduce stress-related hair loss.",
      category: "Ingredient Spotlight",
      readTime: "5 min read",
      date: "Nov 15, 2024"
    },
    {
      title: "5 Common Mistakes in Natural Hair Care",
      excerpt: "Learn what to avoid in your hair care routine to maximize growth and maintain healthy hair.",
      category: "Tips & Tricks",
      readTime: "7 min read",
      date: "Nov 12, 2024"
    },
    {
      title: "Seasonal Hair Care: Winter Edition",
      excerpt: "Adjust your hair care routine for colder months with these expert tips and product recommendations.",
      category: "Seasonal Care",
      readTime: "6 min read",
      date: "Nov 8, 2024"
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
              Learn & Discover
            </h1>
            <p className="text-xl text-nazir-charcoal/80 leading-relaxed mb-8">
              Expand your knowledge of natural hair care and herbal wellness. 
              From expert tutorials to ingredient deep-dives, discover everything you need to transform your hair care journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/blog"
                className="bg-nazir-emerald text-white font-medium py-3 px-8 rounded-full hover:bg-nazir-emerald/90 transition-colors duration-200"
              >
                Read Latest Articles
              </Link>
              <Link 
                to="/tutorials"
                className="border-2 border-nazir-emerald text-nazir-emerald font-medium py-3 px-8 rounded-full hover:bg-nazir-emerald/10 transition-colors duration-200"
              >
                Watch Tutorials
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Resources */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-nazir-charcoal mb-4">
              Learning Resources
            </h2>
            <p className="text-lg text-nazir-charcoal/70 max-w-2xl mx-auto">
              Everything you need to master natural hair care
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {resources.map((resource, index) => (
              <div key={index} className="bg-nazir-offwhite rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 group">
                <div className="p-8">
                  <div className="w-16 h-16 bg-nazir-emerald rounded-full flex items-center justify-center mx-auto mb-6 text-3xl group-hover:scale-110 transition-transform duration-300">
                    {resource.icon}
                  </div>
                  
                  <h3 className="text-2xl font-display font-bold text-nazir-charcoal mb-3 text-center">
                    {resource.title}
                  </h3>
                  
                  <p className="text-nazir-charcoal/80 mb-6 text-center leading-relaxed">
                    {resource.description}
                  </p>
                  
                  <div className="space-y-2 mb-6">
                    {resource.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <div className="w-4 h-4 bg-nazir-emerald/20 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-nazir-emerald text-xs">•</span>
                        </div>
                        <span className="text-sm text-nazir-charcoal/80">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Link
                    to={resource.href}
                    className="block w-full bg-nazir-emerald text-white font-medium py-3 px-6 rounded-lg text-center hover:bg-nazir-emerald/90 transition-colors duration-200"
                  >
                    Explore {resource.title}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Articles */}
      <section className="py-16 md:py-24 bg-nazir-offwhite">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-nazir-charcoal mb-4">
                Latest from the Blog
              </h2>
              <p className="text-lg text-nazir-charcoal/70">
                Expert insights and tips for your hair care journey
              </p>
            </div>
            <Link 
              to="/blog"
              className="mt-4 lg:mt-0 border-2 border-nazir-emerald text-nazir-emerald font-medium py-2 px-6 rounded-full hover:bg-nazir-emerald/10 transition-colors duration-200"
            >
              View All Articles
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentArticles.map((article, index) => (
              <article key={index} className="bg-white rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="aspect-video bg-nazir-emerald/10 flex items-center justify-center">
                  <span className="text-4xl">📖</span>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center space-x-3 text-sm text-nazir-charcoal/60 mb-3">
                    <span className="bg-nazir-emerald/10 text-nazir-emerald px-2 py-1 rounded-full text-xs font-medium">
                      {article.category}
                    </span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                    <span>•</span>
                    <span>{article.date}</span>
                  </div>
                  
                  <h3 className="text-xl font-display font-bold text-nazir-charcoal mb-3 hover:text-nazir-emerald transition-colors cursor-pointer">
                    {article.title}
                  </h3>
                  
                  <p className="text-nazir-charcoal/80 mb-4 leading-relaxed">
                    {article.excerpt}
                  </p>
                  
                  <a
                    href="#"
                    className="text-nazir-emerald font-medium hover:text-nazir-emerald/80 transition-colors"
                  >
                    Read More →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Paths */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-nazir-charcoal mb-4">
              Learning Paths
            </h2>
            <p className="text-lg text-nazir-charcoal/70 max-w-2xl mx-auto">
              Structured journeys to help you master specific aspects of natural hair care
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Beginner's Guide to Natural Hair Care",
                description: "Perfect for those just starting their natural hair journey. Learn the fundamentals and build a solid foundation.",
                duration: "2 weeks",
                level: "Beginner",
                modules: 5,
                topics: ["Understanding hair types", "Basic ingredients", "Simple routines", "Common mistakes", "Product selection"]
              },
              {
                title: "Advanced Herbal Formulations",
                description: "Deep dive into the science behind herbal ingredients and how to create custom blends.",
                duration: "4 weeks", 
                level: "Advanced",
                modules: 8,
                topics: ["Herbal properties", "Formulation principles", "Safety guidelines", "Advanced techniques", "Troubleshooting"]
              }
            ].map((path, index) => (
              <div key={index} className="bg-nazir-offwhite rounded-xl p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display font-bold text-nazir-charcoal mb-2">
                      {path.title}
                    </h3>
                    <div className="flex items-center space-x-4 text-sm text-nazir-charcoal/60">
                      <span className="flex items-center space-x-1">
                        <span>⏱</span>
                        <span>{path.duration}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <span>📚</span>
                        <span>{path.modules} modules</span>
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        path.level === 'Beginner' ? 'bg-green-100 text-green-700' : 'bg-purple-100 text-purple-700'
                      }`}>
                        {path.level}
                      </span>
                    </div>
                  </div>
                </div>
                
                <p className="text-nazir-charcoal/80 mb-6 leading-relaxed">
                  {path.description}
                </p>
                
                <div className="mb-6">
                  <h4 className="font-display font-bold text-nazir-charcoal mb-3">What you'll learn:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {path.topics.map((topic, topicIndex) => (
                      <div key={topicIndex} className="flex items-center space-x-2">
                        <div className="w-4 h-4 bg-nazir-emerald/20 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-nazir-emerald text-xs">✓</span>
                        </div>
                        <span className="text-sm text-nazir-charcoal/80">{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <button className="w-full bg-nazir-emerald text-white font-medium py-3 px-6 rounded-lg hover:bg-nazir-emerald/90 transition-colors duration-200">
                  Start Learning Path
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-nazir-emerald to-nazir-emerald/90 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Join Our Learning Community
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-white/90">
            Connect with fellow natural hair enthusiasts, share experiences, and learn together in our supportive community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-nazir-emerald font-medium py-3 px-8 rounded-full hover:bg-gray-100 transition-colors duration-200">
              Join Community Forum
            </button>
            <button className="border-2 border-white text-white font-medium py-3 px-8 rounded-full hover:bg-white/10 transition-colors duration-200">
              Subscribe to Newsletter
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Learn;
