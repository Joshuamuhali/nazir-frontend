import { useState } from 'react';
import { Navigation, Footer } from '@/components';

const Tutorials = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Tutorials' },
    { id: 'ritual', name: 'The Ritual' },
    { id: 'styling', name: 'Styling Tips' },
    { id: 'ingredients', name: 'Ingredient Education' },
    { id: 'beginner', name: 'Beginner Basics' },
    { id: 'advanced', name: 'Advanced Techniques' }
  ];

  const tutorials = [
    {
      id: 1,
      title: "Complete Nazir Ritual Demonstration",
      description: "Follow along as we demonstrate the complete Nazir Ritual step-by-step, from preparation to the final protective seal.",
      category: "ritual",
      duration: "25 min",
      level: "Beginner",
      thumbnail: "/images/tutorial-ritual.jpg",
      featured: true,
      videoUrl: "#"
    },
    {
      id: 2,
      title: "Scalp Massage Techniques for Growth",
      description: "Learn the proper massage techniques to stimulate blood flow and maximize the effectiveness of our Hair Growth Oil.",
      category: "ritual",
      duration: "12 min",
      level: "Beginner",
      thumbnail: "/images/tutorial-massage.jpg",
      videoUrl: "#"
    },
    {
      id: 3,
      title: "Natural Styling: Protective Styles",
      description: "Discover beautiful protective styles that work with natural hair while promoting growth and health.",
      category: "styling",
      duration: "18 min",
      level: "Intermediate",
      thumbnail: "/images/tutorial-styling.jpg",
      videoUrl: "#"
    },
    {
      id: 4,
      title: "Understanding Your Hair Type",
      description: "Learn to identify your hair type and porosity to choose the right products and techniques.",
      category: "beginner",
      duration: "15 min",
      level: "Beginner",
      thumbnail: "/images/tutorial-hairtype.jpg",
      videoUrl: "#"
    },
    {
      id: 5,
      title: "DIY Herbal Hair Masks",
      description: "Create nourishing hair masks using kitchen ingredients and herbs to supplement your Nazir Ritual.",
      category: "ingredients",
      duration: "10 min",
      level: "Beginner",
      thumbnail: "/images/tutorial-masks.jpg",
      videoUrl: "#"
    },
    {
      id: 6,
      title: "Advanced: Custom Blending Techniques",
      description: "Learn how to customize your herbal treatments based on your specific hair needs and concerns.",
      category: "advanced",
      duration: "22 min",
      level: "Advanced",
      thumbnail: "/images/tutorial-blending.jpg",
      videoUrl: "#"
    }
  ];

  const filteredTutorials = selectedCategory === 'all' 
    ? tutorials 
    : tutorials.filter(tutorial => tutorial.category === selectedCategory);

  const featuredTutorial = tutorials.find(tutorial => tutorial.featured);

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-700';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'Advanced': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-b from-nazir-emerald/10 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-nazir-charcoal mb-6">
              Video Tutorials
            </h1>
            <p className="text-xl text-nazir-charcoal/80 leading-relaxed">
              Step-by-step video guides to help you master the Nazir Ritual and natural hair care techniques. 
              Learn at your own pace with expert demonstrations.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Tutorial */}
      {featuredTutorial && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="bg-nazir-offwhite rounded-xl overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="aspect-video lg:aspect-square bg-nazir-emerald/10 flex items-center justify-center relative group cursor-pointer">
                  <span className="text-6xl">▶️</span>
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
                      <span className="text-3xl text-nazir-emerald">▶</span>
                    </div>
                  </div>
                </div>
                <div className="p-8 lg:p-12">
                  <div className="flex items-center space-x-3 text-sm text-nazir-charcoal/60 mb-4">
                    <span className="bg-nazir-emerald text-white px-3 py-1 rounded-full text-xs font-medium">
                      Featured Tutorial
                    </span>
                    <span>•</span>
                    <span>{featuredTutorial.duration}</span>
                    <span>•</span>
                    <span className={getLevelColor(featuredTutorial.level)}>
                      {featuredTutorial.level}
                    </span>
                  </div>
                  
                  <h2 className="text-3xl font-display font-bold text-nazir-charcoal mb-4">
                    {featuredTutorial.title}
                  </h2>
                  
                  <p className="text-lg text-nazir-charcoal/80 mb-6 leading-relaxed">
                    {featuredTutorial.description}
                  </p>
                  
                  <button className="bg-nazir-emerald text-white font-medium py-3 px-8 rounded-lg hover:bg-nazir-emerald/90 transition-colors duration-200">
                    Watch Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Category Filter */}
      <section className="py-8 bg-nazir-offwhite">
        <div className="container mx-auto px-4">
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
      </section>

      {/* Tutorials Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTutorials.map((tutorial) => (
              <div key={tutorial.id} className="bg-nazir-offwhite rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 group">
                <div className="aspect-video bg-nazir-emerald/10 flex items-center justify-center relative cursor-pointer">
                  <span className="text-4xl">▶️</span>
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                      <span className="text-2xl text-nazir-emerald">▶</span>
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                    {tutorial.duration}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center space-x-3 text-sm text-nazir-charcoal/60 mb-3">
                    <span className="bg-nazir-emerald/10 text-nazir-emerald px-2 py-1 rounded-full text-xs font-medium capitalize">
                      {tutorial.category}
                    </span>
                    <span className={getLevelColor(tutorial.level)}>
                      {tutorial.level}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-display font-bold text-nazir-charcoal mb-3 group-hover:text-nazir-emerald transition-colors cursor-pointer">
                    {tutorial.title}
                  </h3>
                  
                  <p className="text-nazir-charcoal/80 mb-4 leading-relaxed line-clamp-2">
                    {tutorial.description}
                  </p>
                  
                  <button className="w-full bg-nazir-emerald text-white font-medium py-2 px-4 rounded-lg hover:bg-nazir-emerald/90 transition-colors duration-200">
                    Watch Tutorial
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          {filteredTutorials.length === 0 && (
            <div className="text-center py-12">
              <p className="text-nazir-charcoal/70 text-lg">
                No tutorials found in this category. Check back soon!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Tutorial Series */}
      <section className="py-16 bg-nazir-offwhite">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-nazir-charcoal mb-4">
              Tutorial Series
            </h2>
            <p className="text-lg text-nazir-charcoal/70 max-w-2xl mx-auto">
              Comprehensive multi-part series to deepen your knowledge
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Natural Hair Care Fundamentals",
                description: "A 5-part series covering everything you need to know about starting and maintaining a natural hair care routine.",
                episodes: 5,
                totalDuration: "1 hour 20 min",
                level: "Beginner"
              },
              {
                title: "Advanced Herbal Formulations",
                description: "Deep dive into the science behind herbal ingredients and how to create custom treatments.",
                episodes: 8,
                totalDuration: "2 hours 45 min",
                level: "Advanced"
              }
            ].map((series, index) => (
              <div key={index} className="bg-white rounded-xl p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display font-bold text-nazir-charcoal mb-2">
                      {series.title}
                    </h3>
                    <div className="flex items-center space-x-4 text-sm text-nazir-charcoal/60">
                      <span className="flex items-center space-x-1">
                        <span>📺</span>
                        <span>{series.episodes} episodes</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <span>⏱</span>
                        <span>{series.totalDuration}</span>
                      </span>
                      <span className={getLevelColor(series.level)}>
                        {series.level}
                      </span>
                    </div>
                  </div>
                </div>
                
                <p className="text-nazir-charcoal/80 mb-6 leading-relaxed">
                  {series.description}
                </p>
                
                <button className="w-full bg-nazir-emerald text-white font-medium py-3 px-6 rounded-lg hover:bg-nazir-emerald/90 transition-colors duration-200">
                  Start Series
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Request Tutorial */}
      <section className="py-16 bg-gradient-to-r from-nazir-emerald to-nazir-emerald/90 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Want to See a Specific Tutorial?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-white/90">
            Let us know what topics you'd like us to cover next. We're always creating new content based on your requests.
          </p>
          <button className="bg-white text-nazir-emerald font-medium py-3 px-8 rounded-full hover:bg-gray-100 transition-colors duration-200">
            Request a Tutorial
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Tutorials;
