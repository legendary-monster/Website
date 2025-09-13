
import { useState, useEffect } from "react";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tag, Clock, TrendingUp } from "lucide-react";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  discountedPrice?: number;
  image: string;
  category: string;
  rating: number;
  inStock: boolean;
  dealEnds?: string;
  discountPercentage?: number;
}

const DealsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDeals = async () => {
      setIsLoading(true);
      try {
        // In a real app, this would be an API call to the Spring Boot backend
        // For now, we'll simulate with a timeout and mock data
        await new Promise(resolve => setTimeout(resolve, 800));
        
        const mockDeals = [
          {
            id: 1,
            name: "Wireless Headphones",
            description: "Premium noise-cancelling wireless headphones with 30h battery life",
            price: 299.99,
            discountedPrice: 249.99,
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=60",
            category: "Electronics",
            rating: 4.8,
            inStock: true,
            dealEnds: "2025-04-20",
            discountPercentage: 17
          },
          {
            id: 2,
            name: "Smart Watch",
            description: "Fitness tracker with heart rate monitor and sleep analysis",
            price: 199.99,
            discountedPrice: 159.99,
            image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=60",
            category: "Electronics",
            rating: 4.5,
            inStock: true,
            dealEnds: "2025-04-22",
            discountPercentage: 20
          },
          {
            id: 3,
            name: "Bluetooth Speaker",
            description: "Waterproof portable speaker with 360° sound",
            price: 129.99,
            discountedPrice: 89.99,
            image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=60",
            category: "Electronics",
            rating: 4.3,
            inStock: true,
            dealEnds: "2025-04-18",
            discountPercentage: 31
          },
          {
            id: 4,
            name: "Laptop Backpack",
            description: "Water-resistant backpack with USB charging port",
            price: 79.99,
            discountedPrice: 59.99,
            image: "https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=800&q=60",
            category: "Accessories",
            rating: 4.6,
            inStock: true,
            dealEnds: "2025-04-25",
            discountPercentage: 25
          },
          {
            id: 5,
            name: "Coffee Maker",
            description: "Programmable coffee maker with thermal carafe",
            price: 149.99,
            discountedPrice: 119.99,
            image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=800&q=60",
            category: "Home",
            rating: 4.2,
            inStock: true,
            dealEnds: "2025-04-19",
            discountPercentage: 20
          },
          {
            id: 6,
            name: "Digital Camera",
            description: "DSLR camera with 24MP sensor and 4K video recording",
            price: 699.99,
            discountedPrice: 599.99,
            image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=800&q=60",
            category: "Electronics",
            rating: 4.7,
            inStock: true,
            dealEnds: "2025-04-21",
            discountPercentage: 14
          }
        ];
        
        setProducts(mockDeals);
      } catch (error) {
        console.error("Error fetching deals:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDeals();
  }, []);

  // Dummy function for handling add to cart
  const handleAddToCart = (product: any) => {
    console.log("Added to cart:", product);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold mb-2">Special Deals</h1>
            <p className="text-lg text-gray-600 mb-4">
              Limited time offers on our most popular products
            </p>
          </div>
          <Card className="bg-shop-blue/10 p-4 hidden md:block">
            <CardContent className="p-0 flex items-center gap-2">
              <Clock size={18} className="text-shop-blue" />
              <span className="text-sm font-medium">Special offers end soon!</span>
            </CardContent>
          </Card>
        </div>
        <Separator />
      </div>

      <div className="mb-8 bg-gradient-to-r from-shop-blue/10 to-blue-100/30 rounded-lg p-6">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="flex-1 mb-4 md:mb-0">
            <Badge className="mb-3 bg-shop-blue text-white">Hot Deal</Badge>
            <h2 className="text-2xl font-bold mb-2">Flash Sale - Up to 30% Off</h2>
            <p className="text-gray-700 mb-4">Don't miss these amazing deals on top products!</p>
            <TrendingUp className="w-6 h-6 text-shop-blue mb-2" />
            <p className="text-sm text-gray-600">Trending products with limited stock availability</p>
          </div>
          <div className="flex-1">
            <img 
              src="https://images.unsplash.com/photo-1607082350899-7e105aa886ae?auto=format&fit=crop&w=800&q=60" 
              alt="Special Deals" 
              className="rounded-lg shadow-md object-cover h-48 w-full"
              loading="lazy"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.onerror = null;
                target.src = "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800&q=60";
              }}
            />
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="relative">
              <div className="absolute top-0 right-0 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-bl-lg rounded-tr-lg">
                -{product.discountPercentage}%
              </div>
              <ProductCard
                key={product.id}
                product={{
                  id: product.id,
                  name: product.name,
                  description: product.description || "",
                  price: product.price,
                  imageUrl: product.image,
                  category: product.category,
                  rating: product.rating,
                  stock: product.inStock ? 10 : 0
                }}
                onAddToCart={handleAddToCart}
                discountedPrice={product.discountedPrice}
              />
              <div className="mt-2 flex items-center text-sm text-gray-500">
                <Clock size={14} className="mr-1" />
                <span>Deal ends: {new Date(product.dealEnds || "").toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-12 text-center">
        <Button asChild variant="outline" className="mx-auto">
          <a href="/products">View All Products</a>
        </Button>
      </div>
    </div>
  );
};

export default DealsPage;
