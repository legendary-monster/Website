
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  SearchIcon, 
  FilterIcon, 
  XIcon,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import ProductCard, { Product } from "@/components/ProductCard";

// Mock data for products
const allProducts: Product[] = [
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
  },
  {
    id: 5,
    name: "Portable Bluetooth Speaker",
    description: "Take your music anywhere with this waterproof portable speaker.",
    price: 59.99,
    imageUrl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1",
    category: "Electronics",
    rating: 4.2,
    stock: 20
  },
  {
    id: 6,
    name: "Non-Stick Cookware Set",
    description: "Complete set of non-stick cookware for your kitchen.",
    price: 79.99,
    imageUrl: "https://images.unsplash.com/photo-1584213626693-34dac844fc18",
    category: "Kitchen",
    rating: 4.4,
    stock: 7
  },
  {
    id: 7,
    name: "Digital SLR Camera",
    description: "Capture professional quality photos with this digital camera.",
    price: 599.99,
    imageUrl: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
    category: "Electronics",
    rating: 4.9,
    stock: 3
  },
  {
    id: 8,
    name: "Memory Foam Mattress",
    description: "Sleep better with this comfortable memory foam mattress.",
    price: 349.99,
    imageUrl: "https://images.unsplash.com/photo-1631050527843-44e0b3de8152",
    category: "Furniture",
    rating: 4.6,
    stock: 10
  }
];

// Categories list
const allCategories = ["All", "Electronics", "Kitchen", "Furniture", "Fashion", "Sports", "Beauty", "Books"];

const ProductsPage = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [products, setProducts] = useState<Product[]>(allProducts);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(allProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 600]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(["All"]);
  const [stockAvailability, setStockAvailability] = useState(false);
  const [sortBy, setSortBy] = useState("relevance");
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6;
  
  useEffect(() => {
    // Filter products based on search term, categories, price range, and stock availability
    let result = [...allProducts];
    
    // Apply search filter
    if (searchTerm) {
      result = result.filter(product => 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Apply category filter (if "All" is not selected)
    if (!selectedCategories.includes("All")) {
      result = result.filter(product => selectedCategories.includes(product.category));
    }
    
    // Apply price range filter
    result = result.filter(product => 
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );
    
    // Apply stock availability filter
    if (stockAvailability) {
      result = result.filter(product => product.stock > 0);
    }
    
    // Apply sorting
    switch (sortBy) {
      case "priceLowToHigh":
        result.sort((a, b) => a.price - b.price);
        break;
      case "priceHighToLow":
        result.sort((a, b) => b.price - a.price);
        break;
      case "nameAZ":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "nameZA":
        result.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "bestRated":
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // "relevance" - no specific sorting
        break;
    }
    
    setFilteredProducts(result);
    // Reset to first page when filters change
    setCurrentPage(1);
  }, [searchTerm, selectedCategories, priceRange, stockAvailability, sortBy]);
  
  const handleAddToCart = (product: Product) => {
    setCartItems([...cartItems, product]);
  };
  
  const handleCategoryToggle = (category: string) => {
    if (category === "All") {
      setSelectedCategories(["All"]);
      return;
    }
    
    // Remove "All" when selecting a specific category
    let updatedCategories = selectedCategories.filter(cat => cat !== "All");
    
    if (updatedCategories.includes(category)) {
      // Remove the category if it's already selected
      updatedCategories = updatedCategories.filter(cat => cat !== category);
      
      // If no categories are selected, default to "All"
      if (updatedCategories.length === 0) {
        updatedCategories = ["All"];
      }
    } else {
      // Add the category
      updatedCategories.push(category);
    }
    
    setSelectedCategories(updatedCategories);
  };
  
  const resetFilters = () => {
    setSearchTerm("");
    setPriceRange([0, 600]);
    setSelectedCategories(["All"]);
    setStockAvailability(false);
    setSortBy("relevance");
  };
  
  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">All Products</h1>
        <div className="flex flex-wrap gap-3 items-center">
          <div className="relative flex-grow max-w-sm">
            <Input
              type="search"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pr-10"
            />
            <SearchIcon className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          </div>
          
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="whitespace-nowrap"
            >
              <FilterIcon className="h-4 w-4 mr-2" />
              {isFilterOpen ? "Hide Filters" : "Show Filters"}
            </Button>
            
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="relevance">Relevance</SelectItem>
                <SelectItem value="priceLowToHigh">Price: Low to High</SelectItem>
                <SelectItem value="priceHighToLow">Price: High to Low</SelectItem>
                <SelectItem value="nameAZ">Name: A to Z</SelectItem>
                <SelectItem value="nameZA">Name: Z to A</SelectItem>
                <SelectItem value="bestRated">Best Rated</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        {isFilterOpen && (
          <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Filters</h2>
              <Button variant="ghost" size="sm" onClick={resetFilters}>
                Reset All
              </Button>
            </div>
            
            {/* Price Range Filter */}
            <div className="mb-6">
              <h3 className="font-medium mb-3">Price Range</h3>
              <Slider
                defaultValue={priceRange}
                max={600}
                step={1}
                value={priceRange}
                onValueChange={setPriceRange}
                className="mb-2"
              />
              <div className="flex justify-between text-sm text-gray-500">
                <span>${priceRange[0]}</span>
                <span>${priceRange[1]}</span>
              </div>
            </div>
            
            {/* Categories Filter */}
            <div className="mb-6">
              <h3 className="font-medium mb-3">Categories</h3>
              <div className="space-y-2">
                {allCategories.map((category) => (
                  <div key={category} className="flex items-center">
                    <Checkbox
                      id={`category-${category}`}
                      checked={selectedCategories.includes(category)}
                      onCheckedChange={() => handleCategoryToggle(category)}
                    />
                    <Label
                      htmlFor={`category-${category}`}
                      className="ml-2 cursor-pointer"
                    >
                      {category}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Availability Filter */}
            <div>
              <h3 className="font-medium mb-3">Availability</h3>
              <div className="flex items-center">
                <Checkbox
                  id="in-stock"
                  checked={stockAvailability}
                  onCheckedChange={() => setStockAvailability(!stockAvailability)}
                />
                <Label htmlFor="in-stock" className="ml-2 cursor-pointer">
                  In Stock Only
                </Label>
              </div>
            </div>
          </div>
        )}
        
        {/* Products Grid */}
        <div className={`${isFilterOpen ? 'lg:col-span-3' : 'lg:col-span-4'}`}>
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <h3 className="text-lg font-medium mb-2">No products found</h3>
              <p className="text-gray-500 mb-4">Try adjusting your filters or search term</p>
              <Button variant="outline" onClick={resetFilters}>
                Reset Filters
              </Button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
              
              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center mt-8">
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="icon"
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage(currentPage - 1)}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    
                    <div className="flex items-center space-x-1">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <Button
                          key={page}
                          variant={page === currentPage ? "default" : "outline"}
                          size="sm"
                          onClick={() => setCurrentPage(page)}
                          className={page === currentPage ? "pointer-events-none" : ""}
                        >
                          {page}
                        </Button>
                      ))}
                    </div>
                    
                    <Button
                      variant="outline"
                      size="icon"
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage(currentPage + 1)}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
