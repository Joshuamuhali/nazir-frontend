import { Link } from 'react-router-dom';
import { Navigation, Footer } from '@/components';
import { ScrollAnimation, StaggerContainer, StaggerItem } from '@/components/scroll-animation';

const About = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <ScrollAnimation direction="fade" delay={0.2}>
        <section className="pt-24 pb-16 bg-gradient-to-b from-nazir-offwhite to-white">
          <div className="container mx-auto px-4">
            <ScrollAnimation direction="up" delay={0.3}>
              <div className="text-center max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-nazir-charcoal mb-6">
                  About Nazir
                </h1>
                <p className="text-xl text-nazir-charcoal/80 leading-relaxed">
                  Blending ancient herbal wisdom with modern science to create natural wellness solutions that transform hair from root to tip.
                </p>
              </div>
            </ScrollAnimation>
          </div>
        </section>
      </ScrollAnimation>

      {/* Our Story */}
      <ScrollAnimation direction="fade" delay={0.4}>
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <ScrollAnimation direction="right" delay={0.5}>
                <div>
                  <h2 className="text-3xl md:text-4xl font-display font-bold text-nazir-charcoal mb-6">
                    Our Story
                  </h2>
                  <p className="text-lg text-nazir-charcoal/80 mb-6 leading-relaxed">
                    Founded with a vision to revolutionize natural hair care, Nazir began as a journey to rediscover the power of traditional herbal remedies. Our founder, inspired by generations of herbal knowledge, set out to create formulations that honor nature while delivering visible results.
                  </p>
                  <p className="text-lg text-nazir-charcoal/80 mb-6 leading-relaxed">
                    Today, we continue this legacy by sourcing the finest herbs from around the world and combining them with scientific innovation to create products that nurture, strengthen, and beautify naturally.
                  </p>
                </div>
              </ScrollAnimation>
              
              <ScrollAnimation direction="left" delay={0.7}>
                <div className="relative rounded-xl overflow-hidden aspect-square">
                  <div className="absolute inset-0 bg-nazir-emerald/10" />
                  <img 
                    src="/images/about-story.jpg" 
                    alt="Our Story" 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "data:image/svg+xml,%3Csvg width='400' height='400' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='400' height='400' fill='%23f0f4f0'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial' font-size='20' fill='%23666' text-anchor='middle' dy='.3em'%3EOur Story%3C/text%3E%3C/svg%3E";
                    }}
                  />
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </section>
      </ScrollAnimation>

      {/* Our Values */}
      <ScrollAnimation direction="fade" delay={0.6}>
        <section className="py-16 md:py-24 bg-nazir-offwhite">
          <div className="container mx-auto px-4">
            <ScrollAnimation direction="up" delay={0.2}>
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-nazir-charcoal mb-4">
                  Our Values
                </h2>
                <p className="text-lg text-nazir-charcoal/70 max-w-2xl mx-auto">
                  The principles that guide everything we do
                </p>
              </div>
            </ScrollAnimation>
            
            <StaggerContainer staggerDelay={0.15}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    name: "Natural First",
                    description: "We believe in the power of nature. Every ingredient is carefully selected for its natural healing properties.",
                    icon: "N"
                  },
                  {
                    name: "Quality Assurance",
                    description: "Every batch is tested for purity and potency to ensure you receive only the finest herbal formulations.",
                    icon: "Q"
                  },
                  {
                    name: "Ethical Sourcing",
                    description: "We work directly with sustainable farms and communities to source our ingredients responsibly.",
                    icon: "E"
                  }
                ].map((value, index) => (
                  <StaggerItem key={index} direction="up">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-nazir-emerald rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-white text-2xl font-bold">{value.icon}</span>
                      </div>
                      <h3 className="text-xl font-display font-bold text-nazir-charcoal mb-3">{value.name}</h3>
                      <p className="text-nazir-charcoal/80">{value.description}</p>
                    </div>
                  </StaggerItem>
                ))}
              </div>
            </StaggerContainer>
          </div>
        </section>
      </ScrollAnimation>

      {/* Team Section */}
      <ScrollAnimation direction="fade" delay={0.8}>
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4">
            <ScrollAnimation direction="up" delay={0.2}>
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-nazir-charcoal mb-4">
                  Meet Our Team
                </h2>
                <p className="text-lg text-nazir-charcoal/70 max-w-2xl mx-auto">
                  The experts behind your natural hair care journey
                </p>
              </div>
            </ScrollAnimation>
            
            <StaggerContainer staggerDelay={0.2}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    name: "Dr. Sarah Chen",
                    role: "Chief Formulator",
                    bio: "PhD in Botanical Sciences with 15+ years in herbal research"
                  },
                  {
                    name: "Michael Roberts",
                    role: "Head of Product Development", 
                    bio: "Expert in natural cosmetics and sustainable formulations"
                  },
                  {
                    name: "Amina Johnson",
                    role: "Customer Wellness Director",
                    bio: "Specialized in holistic wellness and natural beauty consulting"
                  }
                ].map((member, index) => (
                  <StaggerItem key={index} direction="up">
                    <div className="text-center">
                      <div className="w-32 h-32 bg-nazir-emerald/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                        <span className="text-nazir-emerald text-4xl font-display font-bold">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <h3 className="text-xl font-display font-bold text-nazir-charcoal mb-2">{member.name}</h3>
                      <p className="text-nazir-emerald font-medium mb-2">{member.role}</p>
                      <p className="text-nazir-charcoal/80 text-sm">{member.bio}</p>
                    </div>
                  </StaggerItem>
                ))}
              </div>
            </StaggerContainer>
          </div>
        </section>
      </ScrollAnimation>

      <Footer />
    </div>
  );
};

export default About;
