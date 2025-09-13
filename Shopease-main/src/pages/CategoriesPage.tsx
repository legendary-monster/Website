
import { Link } from "react-router-dom";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";

interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
  productCount: number;
}

const categories: Category[] = [
  {
    id: "1",
    name: "Electronics",
    slug: "electronics",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=800&q=60",
    description: "Explore our range of electronics including headphones, speakers, and cameras.",
    productCount: 15
  },
  {
    id: "2",
    name: "Fashion",
    slug: "fashion",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=800&q=60",
    description: "Discover stylish clothing, shoes, and accessories for all occasions.",
    productCount: 12
  },
  {
    id: "3",
    name: "Home & Kitchen",
    slug: "home-kitchen",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=60",
    description: "Enhance your living space with our home and kitchen products.",
    productCount: 9
  },
  {
    id: "4",
    name: "Beauty",
    slug: "beauty",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=60",
    description: "Find your perfect beauty and skincare products for a radiant look.",
    productCount: 8
  },
  {
    id: "5",
    name: "Sports",
    slug: "sports",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=60",
    description: "Get active with our sports equipment and fitness gear.",
    productCount: 7
  },
  {
    id: "6",
    name: "Books",
    slug: "books",
    image: "https://images.unsplash.com/photo-1524578271613-d550eacf6090?auto=format&fit=crop&w=800&q=60",
    description: "Expand your knowledge with our collection of books across various genres.",
    productCount: 10
  },
  {
    id: "7",
    name: "Furniture",
    slug: "furniture",
    image: "https://images.unsplash.com/photo-1505843490701-5c4b83644a10?auto=format&fit=crop&w=800&q=60",
    description: "Furnish your home with our stylish and comfortable furniture pieces.",
    productCount: 6
  }
];

const CategoriesPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Shop by Category</h1>
        <p className="text-lg text-gray-600 mb-4">
          Browse our product categories to find exactly what you're looking for
        </p>
        <Separator />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <Link 
            key={category.id} 
            to={`/category/${category.slug}`}
            className="group"
          >
            <Card className="overflow-hidden h-full transition-all hover:shadow-lg">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.onerror = null;
                    target.src = "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800&q=60";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                  <div className="p-4 text-white">
                    <h3 className="text-xl font-bold">{category.name}</h3>
                    <p className="text-sm text-white/80">{category.productCount} products</p>
                  </div>
                </div>
              </div>
              <CardContent className="p-4">
                <p className="text-gray-600 text-sm">{category.description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategoriesPage;
