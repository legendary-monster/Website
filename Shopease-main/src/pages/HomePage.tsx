
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowRight, 
  ShoppingBag, 
  TruckIcon, 
  ShieldCheck, 
  RotateCcw 
} from "lucide-react";
import ProductCard, { Product } from "@/components/ProductCard";

// Mock data for featured products
const featuredProducts: Product[] = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    description: "Experience premium sound quality with these comfortable wireless headphones.",
    price: 129.99,
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    category: "Electronics",
    rating: 4.5,
    stock: 15
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    description: "Track your health and fitness goals with this advanced smartwatch.",
    price: 89.99,
    imageUrl: "https://images.unsplash.com/photo-1546868871-7041f2a55e12",
    category: "Electronics",
    rating: 4.3,
    stock: 8
  },
  {
    id: 3,
    name: "Premium Coffee Maker",
    description: "Brew delicious coffee at home with this programmable coffee machine.",
    price: 149.99,
    imageUrl: "https://images.unsplash.com/photo-1520232644116-c88afb18060b",
    category: "Kitchen",
    rating: 4.7,
    stock: 12
  },
  {
    id: 4,
    name: "Ergonomic Office Chair",
    description: "Work in comfort with this adjustable ergonomic office chair.",
    price: 199.99,
    imageUrl: "https://images.unsplash.com/photo-1505843490701-5c4b83644a10",
    category: "Furniture",
    rating: 4.8,
    stock: 5
  }
];

// Featured categories data
const categories = [
  { name: "Electronics", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661", count: 128 },
  { name: "Fashion", image: "https://images.unsplash.com/photo-1445205170230-053b83016050", count: 240 },
  { name: "Home & Kitchen", image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f", count: 195 },
  { name: "Beauty", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9", count: 87 },
  { name: "Sports", image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438", count: 112 },
  { name: "Books", image: "https://images.unsplash.com/photo-1524578271613-d550eacf6090", count: 76 }
];

const HomePage = () => {
  const [cartItems, setCartItems] = useState<Product[]>([]);

  const handleAddToCart = (product: Product) => {
    setCartItems([...cartItems, product]);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-shop-blue to-blue-800 text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <Badge className="mb-4 bg-white text-shop-blue hover:bg-gray-100">New Collection</Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                Shop the Latest Trends
              </h1>
              <p className="text-lg md:text-xl mb-8 text-blue-100">
                Discover quality products at unbeatable prices. Free shipping on orders over $50.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/products">
                  <Button size="lg" className="bg-white text-shop-blue hover:bg-gray-100">
                    Shop Now
                    <ArrowRight size={16} className="ml-2" />
                  </Button>
                </Link>
                <Link to="/deals">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                    View Deals
                  </Button>
                </Link>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <img 
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b" 
                alt="Shopping" 
                className="w-full max-w-md rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm flex items-start">
              <ShoppingBag className="mr-4 text-shop-blue" size={24} />
              <div>
                <h3 className="font-semibold mb-2">100K+ Products</h3>
                <p className="text-gray-600 text-sm">Explore our vast collection of products</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm flex items-start">
              <TruckIcon className="mr-4 text-shop-blue" size={24} />
              <div>
                <h3 className="font-semibold mb-2">Fast Delivery</h3>
                <p className="text-gray-600 text-sm">Get your order delivered in 2-3 business days</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm flex items-start">
              <ShieldCheck className="mr-4 text-shop-blue" size={24} />
              <div>
                <h3 className="font-semibold mb-2">Secure Payment</h3>
                <p className="text-gray-600 text-sm">Multiple secure payment options available</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm flex items-start">
              <RotateCcw className="mr-4 text-shop-blue" size={24} />
              <div>
                <h3 className="font-semibold mb-2">Easy Returns</h3>
                <p className="text-gray-600 text-sm">30-day easy return policy on all items</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
            <Link to="/products">
              <Button variant="outline">
                View All
                <ArrowRight size={16} className="ml-2" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={handleAddToCart} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <Link 
                key={index} 
                to={`/category/${category.name.toLowerCase()}`}
                className="group"
              >
                <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-40 overflow-hidden">
                    <img 
                      src={category.image} 
                      alt={category.name} 
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-medium text-gray-900">{category.name}</h3>
                    <p className="text-gray-500 text-sm">{category.count} products</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-shop-blue text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Subscribe to our Newsletter</h2>
          <p className="text-blue-100 mb-8 max-w-xl mx-auto">
            Get updates on new products, exclusive offers, and discounts delivered straight to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="px-4 py-3 rounded-lg flex-grow focus:outline-none focus:ring-2 focus:ring-blue-300 text-gray-900"
              required
            />
            <Button type="submit" className="bg-white text-shop-blue hover:bg-gray-100">
              Subscribe
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
