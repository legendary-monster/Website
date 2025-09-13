
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ChevronRight } from "lucide-react";
import ProductCard, { Product } from "@/components/ProductCard";

// Mock data based on categories
const categoryProducts: Record<string, Product[]> = {
  electronics: [
    {
      id: 1,
      name: "Wireless Bluetooth Headphones",
      description: "Experience premium sound quality with these comfortable wireless headphones.",
      price: 129.99,
      imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=60",
      category: "Electronics",
      rating: 4.5,
      stock: 15
    },
    {
      id: 5,
      name: "Portable Bluetooth Speaker",
      description: "Take your music anywhere with this waterproof portable speaker.",
      price: 59.99,
      imageUrl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=60",
      category: "Electronics",
      rating: 4.2,
      stock: 20
    },
    {
      id: 7,
      name: "Digital SLR Camera",
      description: "Capture professional quality photos with this digital camera.",
      price: 599.99,
      imageUrl: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=60",
      category: "Electronics",
      rating: 4.9,
      stock: 3
    }
  ],
  fashion: [
    {
      id: 11,
      name: "Leather Handbag",
      description: "Elegant leather handbag with multiple compartments and adjustable strap.",
      price: 149.99,
      imageUrl: "https://images.unsplash.com/photo-1584917865442-de89df41a097?auto=format&fit=crop&w=800&q=60",
      category: "Fashion",
      rating: 4.6,
      stock: 12
    },
    {
      id: 12,
      name: "Classic Wristwatch",
      description: "Timeless design with stainless steel band and quartz movement.",
      price: 89.99,
      imageUrl: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=60",
      category: "Fashion",
      rating: 4.4,
      stock: 8
    }
  ],
  "home & kitchen": [
    {
      id: 3,
      name: "Premium Coffee Maker",
      description: "Brew delicious coffee at home with this programmable coffee machine.",
      price: 149.99,
      imageUrl: "https://images.unsplash.com/photo-1520232644116-c88afb18060b?auto=format&fit=crop&w=800&q=60",
      category: "Kitchen",
      rating: 4.7,
      stock: 12
    },
    {
      id: 6,
      name: "Non-Stick Cookware Set",
      description: "Complete set of non-stick cookware for your kitchen.",
      price: 79.99,
      imageUrl: "https://images.unsplash.com/photo-1584213626693-34dac844fc18?auto=format&fit=crop&w=800&q=60",
      category: "Kitchen",
      rating: 4.4,
      stock: 7
    }
  ],
  beauty: [
    {
      id: 15,
      name: "Skincare Gift Set",
      description: "Complete skincare routine with cleansers, moisturizers, and serums.",
      price: 69.99,
      imageUrl: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=800&q=60",
      category: "Beauty",
      rating: 4.7,
      stock: 15
    },
    {
      id: 16,
      name: "Professional Hair Dryer",
      description: "Salon-quality hair dryer with multiple heat and speed settings.",
      price: 49.99,
      imageUrl: "https://images.unsplash.com/photo-1522338140262-f46f5913618a?auto=format&fit=crop&w=800&q=60",
      category: "Beauty",
      rating: 4.5,
      stock: 10
    }
  ],
  sports: [
    {
      id: 21,
      name: "Yoga Mat",
      description: "Non-slip, eco-friendly yoga mat with carrying strap.",
      price: 39.99,
      imageUrl: "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?auto=format&fit=crop&w=800&q=60",
      category: "Sports",
      rating: 4.6,
      stock: 25
    },
    {
      id: 22,
      name: "Adjustable Dumbbell Set",
      description: "Space-saving adjustable dumbbell set for home workouts.",
      price: 199.99,
      imageUrl: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=60",
      category: "Sports",
      rating: 4.8,
      stock: 5
    }
  ],
  books: [
    {
      id: 31,
      name: "Bestselling Fiction Novel",
      description: "Award-winning fiction novel from a critically acclaimed author.",
      price: 19.99,
      imageUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=60",
      category: "Books",
      rating: 4.9,
      stock: 30
    },
    {
      id: 32,
      name: "Cookbook Collection",
      description: "Collection of international recipes from renowned chefs.",
      price: 34.99,
      imageUrl: "https://images.unsplash.com/photo-1589998059171-988d887df646?auto=format&fit=crop&w=800&q=60",
      category: "Books",
      rating: 4.7,
      stock: 18
    }
  ],
  furniture: [
    {
      id: 4,
      name: "Ergonomic Office Chair",
      description: "Work in comfort with this adjustable ergonomic office chair.",
      price: 199.99,
      imageUrl: "https://images.unsplash.com/photo-1505843490701-5c4b83644a10?auto=format&fit=crop&w=800&q=60",
      category: "Furniture",
      rating: 4.8,
      stock: 5
    },
    {
      id: 8,
      name: "Memory Foam Mattress",
      description: "Sleep better with this comfortable memory foam mattress.",
      price: 349.99,
      imageUrl: "https://images.unsplash.com/photo-1631050527843-44e0b3de8152?auto=format&fit=crop&w=800&q=60",
      category: "Furniture",
      rating: 4.6,
      stock: 10
    }
  ]
};

// Banner images for each category
const categoryBanners: Record<string, string> = {
  electronics: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=800&q=60",
  fashion: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=800&q=60",
  "home & kitchen": "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=60",
  beauty: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=60",
  sports: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=60",
  books: "https://images.unsplash.com/photo-1524578271613-d550eacf6090?auto=format&fit=crop&w=800&q=60",
  furniture: "https://images.unsplash.com/photo-1505843490701-5c4b83644a10?auto=format&fit=crop&w=800&q=60"
};

const CategoryPage = () => {
  const { categoryName } = useParams<{ categoryName: string }>();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const normalizedCategoryName = categoryName?.toLowerCase() || "";
  
  useEffect(() => {
    const fetchCategoryProducts = async () => {
      setIsLoading(true);
      try {
        // In a real app, this would be an API call
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Get products for the specified category from our mock data
        const categoryProductList = categoryProducts[normalizedCategoryName] || [];
        setProducts(categoryProductList);
      } catch (error) {
        console.error("Error fetching category products:", error);
      } finally {
        setIsLoading(false);
      }
    };

    if (normalizedCategoryName) {
      fetchCategoryProducts();
    }
  }, [normalizedCategoryName]);

  const handleAddToCart = (product: Product) => {
    console.log("Added to cart:", product);
  };

  // Format category name for display
  const formatCategoryName = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const displayName = formatCategoryName(categoryName || "");
  const bannerImage = categoryBanners[normalizedCategoryName];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-4">
        <div className="flex items-center text-sm text-gray-500 mb-2">
          <Link to="/" className="hover:text-shop-blue">Home</Link>
          <ChevronRight size={14} className="mx-1" />
          <Link to="/products" className="hover:text-shop-blue">Products</Link>
          <ChevronRight size={14} className="mx-1" />
          <span className="text-gray-700 font-medium">{displayName}</span>
        </div>
        <h1 className="text-3xl font-bold mb-2">{displayName}</h1>
        <Separator className="my-4" />
      </div>

      {/* Category Banner */}
      {bannerImage && (
        <div className="relative h-48 md:h-64 rounded-lg overflow-hidden mb-8">
          <img 
            src={bannerImage} 
            alt={displayName} 
            className="w-full h-full object-cover" 
            loading="lazy"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.onerror = null;
              target.src = "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800&q=60";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center">
            <div className="p-6 text-white">
              <h2 className="text-2xl md:text-3xl font-bold mb-2">{displayName}</h2>
              <p className="text-sm md:text-base max-w-md">
                Explore our collection of {displayName.toLowerCase()} products
              </p>
            </div>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : products.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <h3 className="text-xl font-medium mb-2">No products found</h3>
          <p className="text-gray-500 mb-4">We couldn't find any products in this category</p>
          <Button asChild>
            <Link to="/products">Browse All Products</Link>
          </Button>
        </div>
      )}

      <div className="mt-12 text-center">
        <Button asChild variant="outline" className="mx-auto">
          <Link to="/products">Back to All Products</Link>
        </Button>
      </div>
    </div>
  );
};

export default CategoryPage;
