
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Card, 
  CardContent
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ShoppingCart,
  Heart,
  Star,
  Truck,
  RotateCcw,
  ShieldCheck,
  Minus,
  Plus
} from "lucide-react";
import { toast } from "sonner";
import { Product } from "@/components/ProductCard";

// Mock data for a single product
const mockProducts: Product[] = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    description: "Experience premium sound quality with these comfortable wireless headphones. Featuring noise-cancellation technology and long battery life. Perfect for commuting, working, or just enjoying your favorite music and podcasts.",
    price: 129.99,
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    category: "Electronics",
    rating: 4.5,
    stock: 15
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    description: "Track your health and fitness goals with this advanced smartwatch. Monitor your heart rate, count steps, analyze sleep patterns, and more. Water-resistant and with a long-lasting battery.",
    price: 89.99,
    imageUrl: "https://images.unsplash.com/photo-1546868871-7041f2a55e12",
    category: "Electronics",
    rating: 4.3,
    stock: 8
  }
];

// Mock related products
const relatedProducts = [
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
    id: 3,
    name: "Premium Coffee Maker",
    description: "Brew delicious coffee at home with this programmable coffee machine.",
    price: 149.99,
    imageUrl: "https://images.unsplash.com/photo-1520232644116-c88afb18060b",
    category: "Kitchen",
    rating: 4.7,
    stock: 12
  }
];

// Mock reviews
const reviews = [
  {
    id: 1,
    name: "John Smith",
    rating: 5,
    date: "March 15, 2023",
    comment: "These headphones are amazing! The sound quality is outstanding and the noise cancellation works incredibly well. Battery life is as advertised. Highly recommend."
  },
  {
    id: 2,
    name: "Sarah Johnson",
    rating: 4,
    date: "February 28, 2023",
    comment: "Great headphones for the price. Comfortable to wear for long periods and good sound quality. The only downside is they're a bit bulky for travel."
  },
  {
    id: 3,
    name: "Mike Anderson",
    rating: 5,
    date: "January 10, 2023",
    comment: "Perfect for my daily commute. The noise cancellation helps block out the train noise and the battery lasts all week for me."
  }
];

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const [quantity, setQuantity] = useState(1);
  const [isWishListed, setIsWishListed] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  
  // Find the product based on the ID from the URL params
  const product = mockProducts.find(p => p.id === Number(id)) || mockProducts[0];
  
  // Mock multiple product images
  const productImages = [
    product.imageUrl,
    "https://images.unsplash.com/photo-1606923829579-0cb981a83e2e",
    "https://images.unsplash.com/photo-1484704849700-f032a568e944"
  ];
  
  const increaseQuantity = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    } else {
      toast.error("Cannot exceed available stock");
    }
  };
  
  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };
  
  const addToCart = () => {
    // In a real app, this would add to cart state/context
    toast.success(`${quantity} × ${product.name} added to cart!`);
  };
  
  const toggleWishList = () => {
    setIsWishListed(!isWishListed);
    
    if (!isWishListed) {
      toast.success(`${product.name} added to wishlist!`);
    } else {
      toast.info(`${product.name} removed from wishlist`);
    }
  };
  
  const renderStars = (rating: number) => {
    return Array(5).fill(0).map((_, i) => (
      <Star 
        key={i} 
        className={`h-4 w-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
      />
    ));
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link to="/products" className="text-shop-blue hover:underline mb-4 inline-block">
          &larr; Back to Products
        </Link>
      </div>
      
      {/* Product Detail */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {/* Product Images */}
        <div>
          <div className="mb-4 bg-gray-50 rounded-lg overflow-hidden">
            <img 
              src={productImages[activeImageIndex]} 
              alt={product.name}
              className="w-full h-96 object-contain"
            />
          </div>
          
          <div className="flex gap-4">
            {productImages.map((img, index) => (
              <div 
                key={index}
                className={`cursor-pointer border rounded-md overflow-hidden h-20 w-20 ${
                  activeImageIndex === index ? 'border-shop-blue' : 'border-gray-200'
                }`}
                onClick={() => setActiveImageIndex(index)}
              >
                <img 
                  src={img} 
                  alt={`${product.name} view ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
        
        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
          
          <div className="flex items-center mb-4">
            <div className="flex mr-2">
              {renderStars(product.rating)}
            </div>
            <span className="text-gray-600 text-sm">
              {product.rating} ({reviews.length} reviews)
            </span>
          </div>
          
          <p className="text-2xl font-semibold text-shop-blue mb-6">
            ${product.price.toFixed(2)}
          </p>
          
          <p className="text-gray-700 mb-8">
            {product.description}
          </p>
          
          <div className="mb-6">
            <div className="flex items-center mb-2">
              <div className={`mr-2 h-3 w-3 rounded-full ${
                product.stock > 5 ? 'bg-green-500' : product.stock > 0 ? 'bg-yellow-500' : 'bg-red-500'
              }`}></div>
              <span className="text-sm">
                {product.stock > 5 
                  ? 'In Stock' 
                  : product.stock > 0 
                    ? `Low Stock (${product.stock} left)` 
                    : 'Out of Stock'
                }
              </span>
            </div>
          </div>
          
          <div className="mb-8">
            <div className="flex items-center space-x-4 mb-6">
              <div className="flex items-center border rounded-md">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  disabled={quantity <= 1}
                  onClick={decreaseQuantity}
                  className="h-10 w-10 rounded-none"
                >
                  <Minus size={16} />
                </Button>
                <span className="w-10 text-center">{quantity}</span>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  disabled={quantity >= product.stock}
                  onClick={increaseQuantity}
                  className="h-10 w-10 rounded-none"
                >
                  <Plus size={16} />
                </Button>
              </div>
              
              <Button 
                className="flex-1"
                disabled={product.stock === 0}
                onClick={addToCart}
              >
                <ShoppingCart className="mr-2 h-4 w-4" />
                Add to Cart
              </Button>
              
              <Button 
                variant="outline" 
                size="icon"
                onClick={toggleWishList}
                className={isWishListed ? 'text-red-500' : ''}
              >
                <Heart fill={isWishListed ? "currentColor" : "none"} />
              </Button>
            </div>
          </div>
          
          {/* Shipping Information */}
          <div className="border-t border-gray-200 pt-6 space-y-4">
            <div className="flex items-start">
              <Truck className="h-5 w-5 text-shop-blue mr-2 flex-shrink-0" />
              <div>
                <p className="font-medium">Free Shipping</p>
                <p className="text-sm text-gray-500">Free standard shipping on orders over $50</p>
              </div>
            </div>
            <div className="flex items-start">
              <RotateCcw className="h-5 w-5 text-shop-blue mr-2 flex-shrink-0" />
              <div>
                <p className="font-medium">30-Day Returns</p>
                <p className="text-sm text-gray-500">Return or exchange within 30 days</p>
              </div>
            </div>
            <div className="flex items-start">
              <ShieldCheck className="h-5 w-5 text-shop-blue mr-2 flex-shrink-0" />
              <div>
                <p className="font-medium">Secure Checkout</p>
                <p className="text-sm text-gray-500">Payment data is encrypted for your security</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Product Details Tabs */}
      <div className="mb-16">
        <Tabs defaultValue="description">
          <TabsList className="w-full justify-start">
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="specifications">Specifications</TabsTrigger>
            <TabsTrigger value="reviews">Reviews ({reviews.length})</TabsTrigger>
          </TabsList>
          
          <TabsContent value="description" className="mt-6">
            <div className="prose max-w-none">
              <p>
                {product.description}
              </p>
              <p className="mt-4">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. 
                Praesent euismod, nisl eget aliquam ultricies, nunc nisl aliquet nunc, 
                vitae aliquam nisl nunc eu nisl. Nullam euismod, nisl eget aliquam ultricies,
                nunc nisl aliquet nunc, vitae aliquam nisl nunc eu nisl.
              </p>
              <ul className="mt-4">
                <li>Premium quality materials for durability</li>
                <li>Ergonomic design for maximum comfort</li>
                <li>Compatible with all major devices</li>
                <li>Energy efficient for longer battery life</li>
                <li>Backed by our 1-year manufacturer warranty</li>
              </ul>
            </div>
          </TabsContent>
          
          <TabsContent value="specifications" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold mb-4">Technical Specifications</h3>
                <table className="w-full text-sm">
                  <tbody>
                    <tr className="border-b">
                      <td className="py-2 font-medium">Brand</td>
                      <td className="py-2">ShopEase Audio</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2 font-medium">Model</td>
                      <td className="py-2">SH-100</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2 font-medium">Connection</td>
                      <td className="py-2">Bluetooth 5.0</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2 font-medium">Battery Life</td>
                      <td className="py-2">Up to 30 hours</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2 font-medium">Charging Time</td>
                      <td className="py-2">2.5 hours</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2 font-medium">Weight</td>
                      <td className="py-2">250g</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              
              <div>
                <h3 className="font-semibold mb-4">Package Contents</h3>
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li>1 × Wireless Headphones</li>
                  <li>1 × USB-C Charging Cable</li>
                  <li>1 × 3.5mm Audio Cable</li>
                  <li>1 × Carrying Case</li>
                  <li>1 × User Manual</li>
                  <li>1 × Warranty Card</li>
                </ul>
                
                <h3 className="font-semibold mt-6 mb-4">Warranty Information</h3>
                <p className="text-sm text-gray-700">
                  This product comes with a 1-year limited manufacturer warranty 
                  covering defects in materials and workmanship.
                </p>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="reviews" className="mt-6">
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold">Customer Reviews</h3>
                <Button>Write a Review</Button>
              </div>
              
              <div className="flex items-center mb-8">
                <div className="text-4xl font-bold mr-4">{product.rating}</div>
                <div>
                  <div className="flex mb-1">
                    {renderStars(product.rating)}
                  </div>
                  <p className="text-sm text-gray-500">Based on {reviews.length} reviews</p>
                </div>
              </div>
              
              <div className="space-y-6">
                {reviews.map((review) => (
                  <Card key={review.id}>
                    <CardContent className="pt-6">
                      <div className="flex justify-between mb-2">
                        <h4 className="font-semibold">{review.name}</h4>
                        <span className="text-sm text-gray-500">{review.date}</span>
                      </div>
                      <div className="flex mb-3">
                        {renderStars(review.rating)}
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
      
      {/* Related Products */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Related Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedProducts.map((relatedProduct) => (
            <Link key={relatedProduct.id} to={`/product/${relatedProduct.id}`}>
              <div className="product-card bg-white rounded-lg overflow-hidden shadow-md">
                <div className="h-48 overflow-hidden bg-gray-100">
                  <img 
                    src={relatedProduct.imageUrl} 
                    alt={relatedProduct.name}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium text-gray-900 truncate">{relatedProduct.name}</h3>
                    <span className="font-semibold text-shop-blue">${relatedProduct.price.toFixed(2)}</span>
                  </div>
                  <p className="text-gray-500 text-sm line-clamp-2">{relatedProduct.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
