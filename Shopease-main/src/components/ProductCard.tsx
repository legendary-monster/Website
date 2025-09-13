
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Heart } from "lucide-react";
import { toast } from "sonner";

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  image?: string; // Add support for image property
  category: string;
  rating: number;
  stock: number;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  id?: number;
  name?: string;
  price?: number;
  discountedPrice?: number; 
  image?: string;
  rating?: number;
  category?: string;
}

const ProductCard = ({ product, onAddToCart, id, name, price, discountedPrice, image, rating, category }: ProductCardProps) => {
  const [isWishListed, setIsWishListed] = useState(false);
  const navigate = useNavigate();

  // Handle both direct props and product object formats
  const productData = product || {
    id: id,
    name: name || "",
    description: "",
    price: price || 0,
    imageUrl: image || "",
    category: category || "",
    rating: rating || 0,
    stock: 10 // Default value
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (productData.stock > 0) {
      onAddToCart(productData);
      toast.success(`${productData.name} added to cart!`);
    } else {
      toast.error("This product is out of stock");
    }
  };

  const toggleWishList = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsWishListed(!isWishListed);
    
    if (!isWishListed) {
      toast.success(`${productData.name} added to wishlist!`);
    } else {
      toast.info(`${productData.name} removed from wishlist`);
    }
  };

  const goToProductDetail = () => {
    navigate(`/product/${productData.id}`);
  };

  // Get the image URL from either format
  const imageUrl = productData.imageUrl || productData.image || image;

  return (
    <div 
      className="product-card bg-white rounded-lg overflow-hidden shadow-md hover:cursor-pointer"
      onClick={goToProductDetail}
    >
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <img 
          src={imageUrl} 
          alt={productData.name}
          className="w-full h-full object-cover object-center"
          loading="lazy"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.onerror = null;
            target.src = "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800&q=60";
          }}
        />
        <Button 
          variant="ghost" 
          size="icon" 
          className={`absolute top-2 right-2 rounded-full bg-white/80 hover:bg-white ${
            isWishListed ? 'text-red-500' : 'text-gray-500'
          }`}
          onClick={toggleWishList}
        >
          <Heart fill={isWishListed ? "currentColor" : "none"} size={18} />
        </Button>
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-medium text-gray-900 truncate">{productData.name}</h3>
          <span className="font-semibold text-shop-blue">
            {discountedPrice ? (
              <>
                <span className="line-through text-gray-500 text-xs mr-1">${productData.price.toFixed(2)}</span>
                ${discountedPrice.toFixed(2)}
              </>
            ) : (
              `$${productData.price.toFixed(2)}`
            )}
          </span>
        </div>
        
        <p className="text-gray-500 text-sm line-clamp-2 mb-4">{productData.description}</p>
        
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-500">
            {productData.stock > 0 ? `${productData.stock} in stock` : "Out of stock"}
          </span>
          
          <Button 
            variant="default" 
            size="sm"
            className="text-xs"
            disabled={productData.stock === 0}
            onClick={handleAddToCart}
          >
            <ShoppingCart size={14} className="mr-1" />
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
