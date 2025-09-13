
import { Link } from "react-router-dom";
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  Mail,
  Phone,
  MapPin
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-100 pt-12 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-shop-blue">ShopEase</h3>
            <p className="text-gray-600 mb-4">
              Your one-stop destination for quality products at affordable prices.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-500 hover:text-shop-blue transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-500 hover:text-shop-blue transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-500 hover:text-shop-blue transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-500 hover:text-shop-blue transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Shop</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/products" className="text-gray-600 hover:text-shop-blue transition-colors">All Products</Link>
              </li>
              <li>
                <Link to="/categories" className="text-gray-600 hover:text-shop-blue transition-colors">Categories</Link>
              </li>
              <li>
                <Link to="/deals" className="text-gray-600 hover:text-shop-blue transition-colors">Deals & Discounts</Link>
              </li>
              <li>
                <Link to="/new-arrivals" className="text-gray-600 hover:text-shop-blue transition-colors">New Arrivals</Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/contact" className="text-gray-600 hover:text-shop-blue transition-colors">Contact Us</Link>
              </li>
              <li>
                <Link to="/help" className="text-gray-600 hover:text-shop-blue transition-colors">Help Center</Link>
              </li>
              <li>
                <Link to="/shipping" className="text-gray-600 hover:text-shop-blue transition-colors">Shipping Info</Link>
              </li>
              <li>
                <Link to="/returns" className="text-gray-600 hover:text-shop-blue transition-colors">Returns & Refunds</Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin size={18} className="mr-2 text-shop-blue flex-shrink-0 mt-0.5" />
                <span className="text-gray-600">123 Shopping Lane, Retail City, 12345</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-2 text-shop-blue flex-shrink-0" />
                <span className="text-gray-600">(123) 456-7890</span>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-2 text-shop-blue flex-shrink-0" />
                <span className="text-gray-600">support@shopease.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {currentYear} ShopEase. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
            <Link to="/privacy" className="hover:text-shop-blue transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-shop-blue transition-colors">Terms of Service</Link>
            <Link to="/accessibility" className="hover:text-shop-blue transition-colors">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
