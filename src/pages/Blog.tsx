import { useState } from 'react';
import { Navigation, Footer } from '@/components';

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Articles' },
    { id: 'tips', name: 'Tips & Tricks' },
    { id: 'ingredients', name: 'Ingredient Spotlight' },
    { id: 'ritual', name: 'The Ritual' },
    { id: 'seasonal', name: 'Seasonal Care' },
    { id: 'science', name: 'Science Behind' }
  ];

  const articles = [
    {
      id: 1,
      title: "The Science Behind Ashwagandha for Hair Growth",
      excerpt: "Discover how this ancient adaptogenic herb works to strengthen hair follicles and reduce stress-related hair loss. We dive deep into the research and traditional uses.",
      category: "ingredients",
      readTime: "5 min read",
      date: "Nov 15, 2024",
      author: "Dr. Sarah Chen",
      image: "/images/blog-ashwagandha.jpg",
      featured: true
    },
    {
      id: 2,
      title: "5 Common Mistakes in Natural Hair Care",
      excerpt: "Learn what to avoid in your hair care routine to maximize growth and maintain healthy hair. These simple changes can make a huge difference.",
      category: "tips",
      readTime: "7 min read",
      date: "Nov 12, 2024",
      author: "Amina Johnson",
      image: "/images/blog-mistakes.jpg"
    },
    {
      id: 3,
      title: "Seasonal Hair Care: Winter Edition",
      excerpt: "Adjust your hair care routine for colder months with these expert tips and product recommendations to keep your hair healthy all winter.",
      category: "seasonal",
      readTime: "6 min read",
      date: "Nov 8, 2024",
      author: "Michael Roberts",
      image: "/images/blog-winter.jpg"
    },
    {
      id: 4,
      title: "Mastering the Nazir Ritual: Step-by-Step Guide",
      excerpt: "Complete guide to performing the perfect Nazir Ritual at home. Tips, timing, and techniques for maximum results.",
      category: "ritual",
      readTime: "8 min read",
      date: "Nov 5, 2024",
      author: "Dr. Sarah Chen",
      image: "/images/blog-ritual.jpg"
    },
    {
      id: 5,
      title: "Understanding Hair Porosity and Product Selection",
      excerpt: "Learn how your hair's porosity affects product absorption and how to choose the right products for your specific hair type.",
      category: "science",
      readTime: "10 min read",
      date: "Nov 1, 2024",
      author: "Amina Johnson",
      image: "/images/blog-porosity.jpg"
    },
    {
      id: 6,
      title: "DIY Herbal Hair Masks You Can Make at Home",
      excerpt: "Simple recipes using kitchen ingredients and herbs to create nourishing hair masks between your regular Nazir Ritual.",
      category: "tips",
      readTime: "4 min read",
      date: "Oct 28, 2024",
      author: "Michael Roberts",
      image: "/images/blog-diy.jpg"
    }
  ];

  const filteredArticles = selectedCategory === 'all' 
    ? articles 
    : articles.filter(article => article.category === selectedCategory);

  const featuredArticle = articles.find(article => article.featured);

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-b from-nazir-emerald/10 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-nazir-charcoal mb-6">
              Nazir Blog
            </h1>
            <p className="text-xl text-nazir-charcoal/80 leading-relaxed">
              Expert insights, tips, and stories to guide your natural hair care journey. 
              From scientific research to practical advice, discover everything you need to know.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {featuredArticle && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="bg-nazir-offwhite rounded-xl overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="aspect-video lg:aspect-square bg-nazir-emerald/10 flex items-center justify-center">
                  <span className="text-6xl">🌟</span>
                </div>
                <div className="p-8 lg:p-12">
                  <div className="flex items-center space-x-3 text-sm text-nazir-charcoal/60 mb-4">
                    <span className="bg-nazir-emerald text-white px-3 py-1 rounded-full text-xs font-medium">
                      Featured
                    </span>
                    <span>•</span>
                    <span>{featuredArticle.readTime}</span>
                    <span>•</span>
                    <span>{featuredArticle.date}</span>
                  </div>
                  
                  <h2 className="text-3xl font-display font-bold text-nazir-charcoal mb-4 hover:text-nazir-emerald transition-colors cursor-pointer">
                    {featuredArticle.title}
                  </h2>
                  
                  <p className="text-lg text-nazir-charcoal/80 mb-6 leading-relaxed">
                    {featuredArticle.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-nazir-emerald rounded-full flex items-center justify-center">
                        <span className="text-white font-bold">
                          {featuredArticle.author.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-nazir-charcoal">{featuredArticle.author}</p>
                        <p className="text-sm text-nazir-charcoal/60">Expert Contributor</p>
                      </div>
                    </div>
                    
                    <button className="bg-nazir-emerald text-white font-medium py-2 px-6 rounded-lg hover:bg-nazir-emerald/90 transition-colors duration-200">
                      Read Article
                    </button>
                  </div>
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

      {/* Articles Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <article key={article.id} className="bg-nazir-offwhite rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 group">
                <div className="aspect-video bg-nazir-emerald/10 flex items-center justify-center group-hover:bg-nazir-emerald/20 transition-colors duration-300">
                  <span className="text-4xl">📖</span>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center space-x-3 text-sm text-nazir-charcoal/60 mb-3">
                    <span className="bg-nazir-emerald/10 text-nazir-emerald px-2 py-1 rounded-full text-xs font-medium capitalize">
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
                  
                  <p className="text-nazir-charcoal/80 mb-4 leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-nazir-emerald/20 rounded-full flex items-center justify-center">
                        <span className="text-nazir-emerald text-xs font-bold">
                          {article.author.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <span className="text-sm text-nazir-charcoal/70">{article.author}</span>
                    </div>
                    
                    <a
                      href="#"
                      className="text-nazir-emerald font-medium hover:text-nazir-emerald/80 transition-colors text-sm"
                    >
                      Read More →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          
          {filteredArticles.length === 0 && (
            <div className="text-center py-12">
              <p className="text-nazir-charcoal/70 text-lg">
                No articles found in this category. Check back soon!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-gradient-to-r from-nazir-emerald to-nazir-emerald/90 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Stay Updated
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-white/90">
            Get the latest articles, tips, and exclusive content delivered to your inbox weekly.
          </p>
          <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-grow px-4 py-3 rounded-lg text-nazir-charcoal outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-nazir-emerald font-medium py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors duration-200">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
