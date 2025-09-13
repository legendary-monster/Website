
import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  ShoppingCart, 
  User, 
  Search, 
  Menu, 
  X 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useIsMobile } from "@/hooks/use-mobile";
import { Badge } from "@/components/ui/badge";

interface NavbarProps {
  cartItemCount: number;
  isLoggedIn: boolean;
}

const Navbar = ({ cartItemCount, isLoggedIn }: NavbarProps) => {
  const isMobile = useIsMobile();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Searching for:", searchQuery);
    // In a real app, this would redirect to search results
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-bold text-shop-blue">ShopEase</span>
          </Link>

          {/* Mobile Menu Toggle */}
          {isMobile && (
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleMenu}
              className="md:hidden"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          )}

          {/* Desktop Navigation */}
          {!isMobile && (
            <>
              <div className="hidden md:flex items-center space-x-8">
                <Link to="/products" className="text-gray-600 hover:text-shop-blue transition-colors">
                  All Products
                </Link>
                <Link to="/categories" className="text-gray-600 hover:text-shop-blue transition-colors">
                  Categories
                </Link>
                <Link to="/deals" className="text-gray-600 hover:text-shop-blue transition-colors">
                  Deals
                </Link>
              </div>

              <div className="hidden md:flex items-center space-x-4">
                <form onSubmit={handleSearch} className="relative">
                  <Input
                    type="search"
                    placeholder="Search products..."
                    className="w-[200px] lg:w-[300px]"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <Button 
                    type="submit" 
                    variant="ghost" 
                    size="icon" 
                    className="absolute right-0 top-0"
                  >
                    <Search size={18} />
                  </Button>
                </form>

                <Link to="/cart">
                  <Button variant="ghost" size="icon" className="relative">
                    <ShoppingCart />
                    {cartItemCount > 0 && (
                      <Badge className="absolute -top-2 -right-2 px-[0.35rem] py-[0.15rem] min-w-[1.2rem] h-[1.2rem] flex items-center justify-center">
                        {cartItemCount}
                      </Badge>
                    )}
                  </Button>
                </Link>

                {isLoggedIn ? (
                  <Link to="/profile">
                    <Button variant="ghost" size="icon">
                      <User />
                    </Button>
                  </Link>
                ) : (
                  <Link to="/login">
                    <Button variant="default" size="sm">
                      Login
                    </Button>
                  </Link>
                )}
              </div>
            </>
          )}
        </div>

        {/* Mobile Menu */}
        {isMobile && isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 animate-fade-in">
            <div className="flex flex-col space-y-4">
              <Link to="/products" className="text-gray-600 hover:text-shop-blue transition-colors py-2">
                All Products
              </Link>
              <Link to="/categories" className="text-gray-600 hover:text-shop-blue transition-colors py-2">
                Categories
              </Link>
              <Link to="/deals" className="text-gray-600 hover:text-shop-blue transition-colors py-2">
                Deals
              </Link>
              <form onSubmit={handleSearch} className="relative">
                <Input
                  type="search"
                  placeholder="Search products..."
                  className="w-full"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Button 
                  type="submit" 
                  variant="ghost" 
                  size="icon" 
                  className="absolute right-0 top-0"
                >
                  <Search size={18} />
                </Button>
              </form>
              <div className="flex justify-between pt-2">
                <Link to="/cart">
                  <Button variant="outline" size="sm" className="relative">
                    <ShoppingCart size={16} className="mr-2" />
                    Cart
                    {cartItemCount > 0 && (
                      <Badge className="ml-2">{cartItemCount}</Badge>
                    )}
                  </Button>
                </Link>
                {isLoggedIn ? (
                  <Link to="/profile">
                    <Button variant="outline" size="sm">
                      <User size={16} className="mr-2" />
                      Profile
                    </Button>
                  </Link>
                ) : (
                  <Link to="/login">
                    <Button variant="default" size="sm">
                      Login
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
