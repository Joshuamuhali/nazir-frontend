import { Link } from 'react-router-dom';

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-nazir-charcoal text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-display font-bold mb-4">Nazir</h3>
            <p className="text-gray-400 mb-4">
              Blending nature and science to promote natural wellness and healthy, radiant hair.
            </p>
            <div className="flex space-x-4">
              {['facebook', 'instagram', 'twitter'].map((social) => (
                <a 
                  key={social} 
                  href={`#`} 
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label={social}
                >
                  <span className="sr-only">{social}</span>
                  <div className="w-8 h-8 rounded-full bg-nazir-charcoal-light flex items-center justify-center">
                    {social.charAt(0).toUpperCase()}
                  </div>
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-display font-bold mb-4">Shop</h4>
            <ul className="space-y-2">
              {['All Products', 'Hair Growth Oil', 'Hair Booster', 'Chebe Powder', 'Soursop Powder'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-display font-bold mb-4">Company</h4>
            <ul className="space-y-2">
              {['About Us', 'Our Story', 'Ingredients', 'Blog', 'Contact'].map((item) => (
                <li key={item}>
                  <Link 
                    to={item === 'About Us' ? '/about' : item === 'Blog' ? '/blog' : item === 'Contact' ? '/contact' : item === 'Ingredients' ? '/ingredients' : '#'}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-display font-bold mb-4">Support</h4>
            <ul className="space-y-2">
              {['FAQs', 'Shipping & Returns', 'Privacy Policy', 'Terms of Service', 'Contact Us'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-nazir-charcoal-light pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              &copy; {currentYear} Nazir Products. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <img src="/images/payment-methods.png" alt="Payment methods" className="h-8" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
