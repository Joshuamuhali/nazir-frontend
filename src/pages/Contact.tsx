import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Navigation, Footer } from '@/components';
import { ScrollAnimation, StaggerContainer, StaggerItem } from '@/components/scroll-animation';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <ScrollAnimation direction="fade" delay={0.2}>
        <section className="pt-24 pb-16 bg-gradient-to-b from-nazir-emerald/10 to-white">
          <div className="container mx-auto px-4">
            <ScrollAnimation direction="up" delay={0.3}>
              <div className="text-center max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-nazir-charcoal mb-6">
                  Contact Us
                </h1>
                <p className="text-xl text-nazir-charcoal/80 leading-relaxed">
                  We'd love to hear from you. Whether you have questions about our products, need help with an order, or want to share your experience with Nazir, we're here to help.
                </p>
                <a
                  href="/faq"
                  className="text-nazir-emerald font-medium hover:text-nazir-emerald/80 transition-colors"
                >
                  View FAQ →
                </a>
              </div>
            </ScrollAnimation>
          </div>
        </section>
      </ScrollAnimation>

      {/* Contact Form Section */}
      <ScrollAnimation direction="fade" delay={0.4}>
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <ScrollAnimation direction="right" delay={0.5}>
                <div>
                  <h2 className="text-2xl md:text-3xl font-display font-bold text-nazir-charcoal mb-6">
                    Send us a Message
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <StaggerContainer staggerDelay={0.1}>
                      <StaggerItem direction="up">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium text-nazir-charcoal mb-2">
                            Name *
                          </label>
                          <motion.input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 rounded-lg border border-nazir-emerald/20 focus:ring-2 focus:ring-nazir-emerald focus:border-transparent outline-none transition-all duration-200"
                            placeholder="Your full name"
                            whileFocus={{ scale: 1.02, borderColor: '#10b981' }}
                            transition={{ duration: 0.2 }}
                          />
                        </div>
                      </StaggerItem>
                      
                      <StaggerItem direction="up">
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-nazir-charcoal mb-2">
                            Email *
                          </label>
                          <motion.input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 rounded-lg border border-nazir-emerald/20 focus:ring-2 focus:ring-nazir-emerald focus:border-transparent outline-none transition-all duration-200"
                            placeholder="your@email.com"
                            whileFocus={{ scale: 1.02, borderColor: '#10b981' }}
                            transition={{ duration: 0.2 }}
                          />
                        </div>
                      </StaggerItem>
                      
                      <StaggerItem direction="up">
                        <div>
                          <label htmlFor="subject" className="block text-sm font-medium text-nazir-charcoal mb-2">
                            Subject *
                          </label>
                          <motion.input
                            type="text"
                            id="subject"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 rounded-lg border border-nazir-emerald/20 focus:ring-2 focus:ring-nazir-emerald focus:border-transparent outline-none transition-all duration-200"
                            placeholder="How can we help?"
                            whileFocus={{ scale: 1.02, borderColor: '#10b981' }}
                            transition={{ duration: 0.2 }}
                          />
                        </div>
                      </StaggerItem>
                      
                      <StaggerItem direction="up">
                        <div>
                          <label htmlFor="message" className="block text-sm font-medium text-nazir-charcoal mb-2">
                            Message *
                          </label>
                          <motion.textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            rows={6}
                            className="w-full px-4 py-3 rounded-lg border border-nazir-emerald/20 focus:ring-2 focus:ring-nazir-emerald focus:border-transparent outline-none transition-all duration-200 resize-none"
                            placeholder="Tell us more about your inquiry..."
                            whileFocus={{ scale: 1.02, borderColor: '#10b981' }}
                            transition={{ duration: 0.2 }}
                          />
                        </div>
                      </StaggerItem>
                      
                      <StaggerItem direction="up">
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <button
                            type="submit"
                            className="w-full bg-nazir-emerald text-white font-medium py-3 px-6 rounded-lg hover:bg-nazir-emerald/90 transition-colors duration-200"
                          >
                            Send Message
                          </button>
                        </motion.div>
                      </StaggerItem>
                    </StaggerContainer>
                  </form>
                </div>
              </ScrollAnimation>
              
              {/* Contact Information */}
              <ScrollAnimation direction="left" delay={0.7}>
                <div>
                  <h2 className="text-2xl md:text-3xl font-display font-bold text-nazir-charcoal mb-6">
                    Get in Touch
                  </h2>
                  
                  <StaggerContainer staggerDelay={0.15}>
                    <div className="space-y-6">
                      <StaggerItem direction="up">
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-nazir-emerald rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold">✉</span>
                          </div>
                          <div>
                            <h3 className="font-display font-bold text-nazir-charcoal mb-2">Email</h3>
                            <p className="text-nazir-charcoal/80">support@nazir.com</p>
                            <p className="text-nazir-charcoal/80">orders@nazir.com</p>
                          </div>
                        </div>
                      </StaggerItem>
                      
                      <StaggerItem direction="up">
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-nazir-emerald rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold">📞</span>
                          </div>
                          <div>
                            <h3 className="font-display font-bold text-nazir-charcoal mb-2">Phone</h3>
                            <p className="text-nazir-charcoal/80">+1 (555) 123-4567</p>
                            <p className="text-nazir-charcoal/80">Mon-Fri 9AM-5PM EST</p>
                          </div>
                        </div>
                      </StaggerItem>
                      
                      <StaggerItem direction="up">
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-nazir-emerald rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold">📍</span>
                          </div>
                          <div>
                            <h3 className="font-display font-bold text-nazir-charcoal mb-2">Address</h3>
                            <p className="text-nazir-charcoal/80">123 Wellness Street</p>
                            <p className="text-nazir-charcoal/80">Natural City, NC 12345</p>
                          </div>
                        </div>
                      </StaggerItem>
                    </div>
                  </StaggerContainer>
                  
                  <div className="mt-8 p-6 bg-nazir-offwhite rounded-xl">
                    <h3 className="font-display font-bold text-nazir-charcoal mb-3">Response Time</h3>
                    <p className="text-nazir-charcoal/80 mb-4">
                      We typically respond to inquiries within 24-48 hours during business days.
                    </p>
                    <div className="space-y-2 text-sm text-nazir-charcoal/80">
                      <div className="flex items-center space-x-2">
                        <span className="text-nazir-emerald">•</span>
                        <span>Email: 24-48 hours</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-nazir-emerald">•</span>
                        <span>Phone: Immediate during business hours</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-nazir-emerald">•</span>
                        <span>Social: 2-4 hours</span>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </section>
      </ScrollAnimation>

      {/* FAQ Section */}
      <ScrollAnimation direction="fade" delay={0.6}>
        <section className="py-16 md:py-24 bg-nazir-offwhite">
          <div className="container mx-auto px-4">
            <ScrollAnimation direction="up" delay={0.2}>
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-nazir-charcoal mb-4">
                  Frequently Asked Questions
                </h2>
                <p className="text-lg text-nazir-charcoal/70 max-w-2xl mx-auto">
                  Quick answers to common questions about Nazir products and services
                </p>
              </div>
            </ScrollAnimation>
            
            <StaggerContainer staggerDelay={0.1}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {[
                  {
                    q: "Are your products really 100% natural?",
                    a: "Yes! All our products are formulated with natural ingredients, free from harsh chemicals, sulfates, and parabens."
                  },
                  {
                    q: "How long until I see results?",
                    a: "Most customers notice improvements within 4-6 weeks of consistent use. Individual results may vary."
                  },
                  {
                    q: "Do you ship internationally?",
                    a: "Currently we ship within the United States. We're working on expanding to international markets soon."
                  },
                  {
                    q: "What's your return policy?",
                    a: "We offer a 30-day money-back guarantee on all products if you're not completely satisfied."
                  }
                ].map((faq, index) => (
                  <StaggerItem key={index} direction="up">
                    <div className="bg-white p-6 rounded-xl">
                      <h3 className="font-display font-bold text-nazir-charcoal mb-3">{faq.q}</h3>
                      <p className="text-nazir-charcoal/80">{faq.a}</p>
                    </div>
                  </StaggerItem>
                ))}
              </div>
            </StaggerContainer>
            
            <ScrollAnimation direction="up" delay={0.8}>
              <div className="text-center mt-12">
                <Link 
                  to="/learn"
                  className="inline-flex items-center text-nazir-emerald font-medium hover:text-nazir-emerald/80 transition-colors"
                >
                  View All FAQs
                  <span className="ml-2">→</span>
                </Link>
              </div>
            </ScrollAnimation>
          </div>
        </section>
      </ScrollAnimation>

      <Footer />
    </div>
  );
};

export default Contact;
