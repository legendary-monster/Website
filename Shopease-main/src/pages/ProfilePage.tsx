
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "sonner";
import {
  User,
  Package,
  Heart,
  CreditCard,
  MapPin,
  ShieldCheck,
  LogOut,
  Edit,
  Check,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

// Mock user data
const userData = {
  id: 1,
  name: "John Doe",
  email: "john.doe@example.com",
  phone: "+1 (555) 123-4567",
  avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80",
  addresses: [
    {
      id: 1,
      type: "Home",
      street: "123 Main Street",
      city: "Anytown",
      state: "CA",
      zipCode: "12345",
      country: "United States",
      default: true
    },
    {
      id: 2,
      type: "Office",
      street: "456 Business Ave",
      city: "Corporate City",
      state: "NY",
      zipCode: "67890",
      country: "United States",
      default: false
    }
  ],
  paymentMethods: [
    {
      id: 1,
      type: "Credit Card",
      cardType: "Visa",
      last4: "4242",
      expiryMonth: 12,
      expiryYear: 2024,
      default: true
    },
    {
      id: 2,
      type: "Credit Card",
      cardType: "Mastercard",
      last4: "5555",
      expiryMonth: 4,
      expiryYear: 2025,
      default: false
    }
  ]
};

// Mock order history
const orderHistory = [
  {
    id: "ORD-1234",
    date: "April 10, 2023",
    total: 279.97,
    status: "Delivered",
    items: [
      {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        quantity: 1,
        price: 129.99,
        imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
      },
      {
        id: 3,
        name: "Premium Coffee Maker",
        quantity: 1,
        price: 149.98,
        imageUrl: "https://images.unsplash.com/photo-1520232644116-c88afb18060b"
      }
    ]
  },
  {
    id: "ORD-1201",
    date: "March 15, 2023",
    total: 89.99,
    status: "Delivered",
    items: [
      {
        id: 2,
        name: "Smart Fitness Watch",
        quantity: 1,
        price: 89.99,
        imageUrl: "https://images.unsplash.com/photo-1546868871-7041f2a55e12"
      }
    ]
  }
];

// Mock wishlist items
const wishlistItems = [
  {
    id: 5,
    name: "Portable Bluetooth Speaker",
    price: 59.99,
    imageUrl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1",
    inStock: true
  },
  {
    id: 7,
    name: "Digital SLR Camera",
    price: 599.99,
    imageUrl: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
    inStock: true
  },
  {
    id: 8,
    name: "Memory Foam Mattress",
    price: 349.99,
    imageUrl: "https://images.unsplash.com/photo-1631050527843-44e0b3de8152",
    inStock: false
  }
];

const ProfilePage = () => {
  const navigate = useNavigate();
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState({
    name: userData.name,
    email: userData.email,
    phone: userData.phone
  });
  
  const handleProfileUpdate = () => {
    toast.success("Profile updated successfully!");
    setEditingProfile(false);
  };
  
  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };
  
  const handleAddressDelete = (id: number) => {
    toast.success("Address removed successfully!");
    // In a real app, this would update the address list
  };
  
  const handlePaymentDelete = (id: number) => {
    toast.success("Payment method removed successfully!");
    // In a real app, this would update the payment methods list
  };
  
  const handleLogout = () => {
    // In a real app, this would clear authentication state
    localStorage.removeItem("isLoggedIn");
    toast.success("Logged out successfully");
    navigate("/");
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">My Account</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Left Sidebar */}
        <div className="md:col-span-1">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center mb-6">
                <div className="h-24 w-24 rounded-full overflow-hidden mb-4">
                  <img 
                    src={userData.avatar} 
                    alt={userData.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <h2 className="text-xl font-semibold">{userData.name}</h2>
                <p className="text-gray-500 text-sm">{userData.email}</p>
              </div>
              
              <Tabs defaultValue="account" className="w-full">
                <TabsList className="grid w-full grid-cols-1">
                  <TabsTrigger value="account" className="justify-start">
                    <User className="h-4 w-4 mr-2" />
                    Account Details
                  </TabsTrigger>
                  <TabsTrigger value="orders" className="justify-start">
                    <Package className="h-4 w-4 mr-2" />
                    Orders
                  </TabsTrigger>
                  <TabsTrigger value="wishlist" className="justify-start">
                    <Heart className="h-4 w-4 mr-2" />
                    Wishlist
                  </TabsTrigger>
                  <TabsTrigger value="addresses" className="justify-start">
                    <MapPin className="h-4 w-4 mr-2" />
                    Addresses
                  </TabsTrigger>
                  <TabsTrigger value="payment" className="justify-start">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Payment Methods
                  </TabsTrigger>
                </TabsList>
              </Tabs>
              
              <Button 
                variant="destructive" 
                className="w-full mt-6"
                onClick={handleLogout}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </CardContent>
          </Card>
        </div>
        
        {/* Main Content */}
        <div className="md:col-span-3">
          <Tabs defaultValue="account">
            {/* Account Details */}
            <TabsContent value="account">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Account Details</CardTitle>
                      <CardDescription>
                        Manage your account information
                      </CardDescription>
                    </div>
                    {!editingProfile && (
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setEditingProfile(true)}
                      >
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  {editingProfile ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name</Label>
                          <Input 
                            id="name" 
                            name="name"
                            value={profileData.name} 
                            onChange={handleProfileChange}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email</Label>
                          <Input 
                            id="email" 
                            name="email"
                            type="email" 
                            value={profileData.email} 
                            onChange={handleProfileChange}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input 
                          id="phone" 
                          name="phone"
                          value={profileData.phone} 
                          onChange={handleProfileChange}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <div className="text-sm font-medium text-gray-500 mb-1">Name</div>
                          <div>{profileData.name}</div>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-500 mb-1">Email</div>
                          <div>{profileData.email}</div>
                        </div>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-500 mb-1">Phone</div>
                        <div>{profileData.phone}</div>
                      </div>
                    </div>
                  )}
                </CardContent>
                {editingProfile && (
                  <CardFooter className="flex justify-end space-x-2">
                    <Button 
                      variant="outline" 
                      onClick={() => setEditingProfile(false)}
                    >
                      Cancel
                    </Button>
                    <Button onClick={handleProfileUpdate}>
                      Save Changes
                    </Button>
                  </CardFooter>
                )}
              </Card>
              
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Security</CardTitle>
                  <CardDescription>
                    Manage your password and security settings
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full md:w-auto">
                    <ShieldCheck className="h-4 w-4 mr-2" />
                    Change Password
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
            
            {/* Orders */}
            <TabsContent value="orders">
              <Card>
                <CardHeader>
                  <CardTitle>Order History</CardTitle>
                  <CardDescription>
                    View and track your orders
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {orderHistory.length === 0 ? (
                    <div className="text-center py-6">
                      <Package className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                      <h3 className="text-lg font-medium">No orders yet</h3>
                      <p className="text-gray-500">You haven't placed any orders yet.</p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {orderHistory.map((order) => (
                        <Card key={order.id}>
                          <CardHeader className="pb-2">
                            <div className="flex flex-col md:flex-row md:justify-between md:items-center">
                              <div>
                                <CardTitle className="text-lg">Order #{order.id}</CardTitle>
                                <CardDescription>{order.date}</CardDescription>
                              </div>
                              <div className="mt-2 md:mt-0 flex items-center">
                                <div className={`px-3 py-1 rounded-full text-xs ${
                                  order.status === "Delivered" 
                                    ? "bg-green-100 text-green-800" 
                                    : order.status === "Processing" 
                                      ? "bg-blue-100 text-blue-800"
                                      : order.status === "Shipped" 
                                        ? "bg-purple-100 text-purple-800"
                                        : "bg-gray-100 text-gray-800"
                                }`}>
                                  {order.status}
                                </div>
                                <span className="ml-3 font-semibold">${order.total.toFixed(2)}</span>
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-3">
                              {order.items.map((item) => (
                                <div key={item.id} className="flex items-center">
                                  <div className="h-16 w-16 bg-gray-50 rounded-md overflow-hidden mr-4 flex-shrink-0">
                                    <img 
                                      src={item.imageUrl} 
                                      alt={item.name}
                                      className="h-full w-full object-cover"
                                    />
                                  </div>
                                  <div className="flex-grow">
                                    <h4 className="font-medium text-gray-900">{item.name}</h4>
                                    <div className="text-sm text-gray-500">
                                      Qty: {item.quantity} × ${item.price.toFixed(2)}
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                          <CardFooter>
                            <Button variant="outline" className="w-full">
                              View Order Details
                            </Button>
                          </CardFooter>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
            
            {/* Wishlist */}
            <TabsContent value="wishlist">
              <Card>
                <CardHeader>
                  <CardTitle>My Wishlist</CardTitle>
                  <CardDescription>
                    Products you've saved for later
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {wishlistItems.length === 0 ? (
                    <div className="text-center py-6">
                      <Heart className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                      <h3 className="text-lg font-medium">Your wishlist is empty</h3>
                      <p className="text-gray-500">Save items you like for later.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {wishlistItems.map((item) => (
                        <Card key={item.id} className="overflow-hidden">
                          <div className="h-40 bg-gray-50">
                            <img 
                              src={item.imageUrl} 
                              alt={item.name}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <CardContent className="p-4">
                            <h4 className="font-medium text-gray-900 truncate">{item.name}</h4>
                            <div className="flex justify-between items-center mt-2">
                              <span className="font-semibold text-shop-blue">${item.price.toFixed(2)}</span>
                              <span className={`text-xs ${item.inStock ? 'text-green-600' : 'text-red-500'}`}>
                                {item.inStock ? 'In Stock' : 'Out of Stock'}
                              </span>
                            </div>
                          </CardContent>
                          <CardFooter className="p-4 pt-0 flex gap-2">
                            <Button 
                              variant="default" 
                              className="flex-1" 
                              size="sm"
                              disabled={!item.inStock}
                            >
                              Add to Cart
                            </Button>
                            <Button variant="outline" size="sm" className="flex-none">
                              <X className="h-4 w-4" />
                            </Button>
                          </CardFooter>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
            
            {/* Addresses */}
            <TabsContent value="addresses">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Shipping Addresses</CardTitle>
                      <CardDescription>
                        Manage your delivery addresses
                      </CardDescription>
                    </div>
                    <Button>
                      Add New Address
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {userData.addresses.map((address) => (
                      <Card key={address.id}>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center">
                              <h4 className="font-medium">{address.type}</h4>
                              {address.default && (
                                <span className="ml-2 px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded-full">
                                  Default
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="text-gray-700 mb-4">
                            <p>{address.street}</p>
                            <p>{address.city}, {address.state} {address.zipCode}</p>
                            <p>{address.country}</p>
                          </div>
                          <div className="flex space-x-2">
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="flex-1"
                            >
                              Edit
                            </Button>
                            {!address.default && (
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="flex-1 text-red-500 hover:text-red-700"
                                onClick={() => handleAddressDelete(address.id)}
                              >
                                Delete
                              </Button>
                            )}
                            {!address.default && (
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="flex-1"
                              >
                                Set as Default
                              </Button>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            {/* Payment Methods */}
            <TabsContent value="payment">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Payment Methods</CardTitle>
                      <CardDescription>
                        Manage your saved payment methods
                      </CardDescription>
                    </div>
                    <Button>
                      Add New Payment
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {userData.paymentMethods.map((payment) => (
                      <Card key={payment.id}>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center">
                              <div className="font-medium">{payment.cardType} ending in {payment.last4}</div>
                              {payment.default && (
                                <span className="ml-2 px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded-full">
                                  Default
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="text-gray-500 text-sm mb-4">
                            Expires {payment.expiryMonth}/{payment.expiryYear}
                          </div>
                          <div className="flex space-x-2">
                            {!payment.default && (
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="flex-1 text-red-500 hover:text-red-700"
                                onClick={() => handlePaymentDelete(payment.id)}
                              >
                                Delete
                              </Button>
                            )}
                            {!payment.default && (
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="flex-1"
                              >
                                Set as Default
                              </Button>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
