import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navigation, Footer } from '@/components';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Switch } from '@/components/ui/switch';
import { 
  ShoppingCart, 
  Plus, 
  Minus, 
  Trash2, 
  Heart, 
  Share2, 
  Shield, 
  Truck,
  CreditCard,
  ArrowLeft,
  AlertTriangle,
  CheckCircle,
  Gift,
  Tag
} from 'lucide-react';
import { toast } from 'sonner';
import { useCartContext } from '@/context/CartContext';
import { useAuthContext } from '@/context/AuthProvider';
import { CartItem } from '@/hooks/useCart';
import { Product } from '@/hooks/useProducts';

interface RecommendedItem {
  id: string;
  name: string;
  price: number;
  image_url?: string;
  rating?: number;
}

export default function Cart() {
  const { 
    cart, 
    cartTotal, 
    cartCount, 
    removeFromCart, 
    updateQuantity,
    clearCart,
    addToCart
  } = useCartContext();
  
  const { user } = useAuthContext();
  const navigate = useNavigate();

  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [estimatedTax, setEstimatedTax] = useState(0);
  const [estimatedShipping, setEstimatedShipping] = useState(0);
  const [isSavingForLater, setIsSavingForLater] = useState(false);
  const [savedItems, setSavedItems] = useState<CartItem[]>([]);
  const [recommendedItems, setRecommendedItems] = useState<RecommendedItem[]>([]);
  const [loadingRecommendations, setLoadingRecommendations] = useState(false);

  // Calculate shipping estimate (basic logic)
  useEffect(() => {
    if (cartTotal > 0) {
      // Free shipping for orders over $100
      if (cartTotal >= 100) {
        setEstimatedShipping(0);
      } else {
        setEstimatedShipping(10); // Flat rate
      }
    } else {
      setEstimatedShipping(0);
    }
  }, [cartTotal]);

  // Calculate tax estimate (10% for example)
  useEffect(() => {
    setEstimatedTax(cartTotal * 0.1);
  }, [cartTotal]);

  // Load recommended products
  useEffect(() => {
    loadRecommendedItems();
  }, []);

  const loadRecommendedItems = async () => {
    setLoadingRecommendations(true);
    try {
      // Mock recommended items - in real app, this would come from an API
      const mockRecommendations: RecommendedItem[] = [
        {
          id: 'rec1',
          name: 'Hair Growth Oil',
          price: 29.99,
          image_url: 'https://images.unsplash.com/photo-1556627933-54844a9ece98?w=100&h=100&fit=crop&crop=center',
          rating: 4.5
        },
        {
          id: 'rec2', 
          name: 'Chebe Powder',
          price: 19.99,
          image_url: 'https://images.unsplash.com/photo-1526947438812-847ceb69ffc4?w=100&h=100&fit=crop&crop=center',
          rating: 4.8
        },
        {
          id: 'rec3',
          name: 'Soursop Powder',
          price: 24.99,
          image_url: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=100&h=100&fit=crop&crop=center',
          rating: 4.6
        }
      ];
      setRecommendedItems(mockRecommendations);
    } catch (error) {
      console.error('Failed to load recommendations:', error);
    } finally {
      setLoadingRecommendations(false);
    }
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  const handleQuantityUpdate = (itemId: string, newQuantity: number, item: CartItem) => {
    if (newQuantity < 1) {
      removeFromCart(itemId);
      toast.success('Item removed from cart');
    } else if (item.stock && newQuantity > item.stock) {
      toast.error(`Only ${item.stock} items available in stock`);
    } else {
      updateQuantity(itemId, newQuantity);
      toast.success('Quantity updated');
    }
  };

  const handleRemoveItem = (itemId: string) => {
    removeFromCart(itemId);
    toast.success('Item removed from cart');
  };

  const handleSaveForLater = (item: CartItem) => {
    setSavedItems(prev => [...prev, item]);
    removeFromCart(item.id);
    toast.success('Item saved for later');
  };

  const handleMoveToCart = (item: CartItem) => {
    addToCart({ 
      id: item.id,
      name: item.name,
      price: item.price,
      image_url: item.image_url || '',
      stock: item.stock || 10
    } as Product);
    setSavedItems(prev => prev.filter(i => i.id !== item.id));
    toast.success('Item moved to cart');
  };

  const handleApplyPromoCode = () => {
    if (!promoCode.trim()) {
      toast.error('Please enter a promo code');
      return;
    }

    // Mock promo code logic
    if (promoCode.toUpperCase() === 'SAVE10') {
      setDiscount(cartTotal * 0.1);
      toast.success('Promo code applied! 10% discount');
    } else if (promoCode.toUpperCase() === 'FREESHIP') {
      setEstimatedShipping(0);
      toast.success('Free shipping applied!');
    } else {
      toast.error('Invalid promo code');
    }
    setPromoCode('');
  };

  const handleShareCart = () => {
    const cartUrl = `${window.location.origin}/cart`;
    navigator.clipboard.writeText(cartUrl);
    toast.success('Cart link copied to clipboard!');
  };

  const subtotal = cartTotal;
  const total = subtotal + estimatedTax + estimatedShipping - discount;

  if (cartCount === 0 && savedItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        
        <div className="pt-20">
          <div className="container mx-auto px-4 py-12">
            <div className="max-w-2xl mx-auto text-center">
              <div className="bg-white rounded-lg shadow-sm p-8">
                <ShoppingCart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
                <p className="text-gray-600 mb-6">Looks like you haven't added any items to your cart yet.</p>
                
                <div className="space-y-4">
                  <Button 
                    onClick={() => navigate('/')}
                    className="w-full"
                    size="lg"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Continue Shopping
                  </Button>
                  
                  <div className="text-sm text-gray-500">
                    <p>Looking for inspiration?</p>
                    <Button 
                      variant="link" 
                      onClick={() => navigate('/products')}
                      className="text-blue-600 hover:text-blue-700"
                    >
                      Browse our products
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="pt-20">
        <div className="container mx-auto px-4 py-8 max-w-7xl">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-sm">
                  {cartCount} {cartCount === 1 ? 'item' : 'items'}
                </Badge>
                {cartCount > 0 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleShareCart}
                  >
                    <Share2 className="h-4 w-4 mr-2" />
                    Share Cart
                  </Button>
                )}
              </div>
            </div>
            <p className="text-gray-600">Review your items and proceed to checkout</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              {/* Active Cart Items */}
              {cartCount > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>Cart Items ({cartCount})</span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => clearCart()}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Clear Cart
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {cart.map((item: CartItem) => (
                      <div key={item.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex gap-4">
                          {/* Product Image */}
                          <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                            {item.image_url ? (
                              <img
                                src={item.image_url}
                                alt={item.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <ShoppingCart className="h-8 w-8 text-gray-400" />
                              </div>
                            )}
                          </div>

                          {/* Product Details */}
                          <div className="flex-1">
                            <div className="flex justify-between items-start">
                              <div>
                                <h3 className="font-semibold text-gray-900">{item.name}</h3>
                                {item.stock && (
                                  <div className="flex items-center gap-1 mt-1">
                                    <CheckCircle className="h-3 w-3 text-green-500" />
                                    <span className="text-xs text-green-600">
                                      {item.stock > 10 ? 'In Stock' : `Only ${item.stock} left`}
                                    </span>
                                  </div>
                                )}
                              </div>
                              <div className="text-right">
                                <p className="font-semibold text-lg">${item.price.toFixed(2)}</p>
                                <p className="text-sm text-gray-500">
                                  ${(item.price * item.quantity).toFixed(2)} total
                                </p>
                              </div>
                            </div>

                            {/* Quantity Controls */}
                            <div className="flex items-center justify-between mt-4">
                              <div className="flex items-center gap-2">
                                <Label className="text-sm font-medium">Qty:</Label>
                                <div className="flex items-center border rounded-md">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleQuantityUpdate(item.id, item.quantity - 1, item)}
                                    disabled={item.quantity <= 1}
                                    className="h-8 w-8 p-0"
                                  >
                                    <Minus className="h-4 w-4" />
                                  </Button>
                                  <span className="w-12 text-center font-medium">{item.quantity}</span>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleQuantityUpdate(item.id, item.quantity + 1, item)}
                                    className="h-8 w-8 p-0"
                                  >
                                    <Plus className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>

                              <div className="flex items-center gap-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleSaveForLater(item)}
                                  className="text-gray-600 hover:text-blue-600"
                                >
                                  <Heart className="h-4 w-4 mr-1" />
                                  Save
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleRemoveItem(item.id)}
                                  className="text-red-600 hover:text-red-700"
                                >
                                  <Trash2 className="h-4 w-4 mr-1" />
                                  Remove
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}

              {/* Saved for Later */}
              {savedItems.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Heart className="h-5 w-5 text-red-500" />
                      Saved for Later ({savedItems.length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {savedItems.map((item) => (
                      <div key={item.id} className="flex items-center gap-4 p-3 border rounded-lg">
                        <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden">
                          {item.image_url ? (
                            <img
                              src={item.image_url}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <ShoppingCart className="h-6 w-6 text-gray-400" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium">{item.name}</h4>
                          <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleMoveToCart(item)}
                        >
                          Move to Cart
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}

              {/* Recommendations */}
              {recommendedItems.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Tag className="h-5 w-5 text-blue-500" />
                      Frequently Bought Together
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {loadingRecommendations ? (
                      <div className="flex justify-center py-8">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {recommendedItems.map((item) => (
                          <div key={item.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                            <div className="w-full h-24 bg-gray-100 rounded-lg overflow-hidden mb-3">
                              {item.image_url ? (
                                <img
                                  src={item.image_url}
                                  alt={item.name}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                  <ShoppingCart className="h-8 w-8 text-gray-400" />
                                </div>
                              )}
                            </div>
                            <h4 className="font-medium text-sm mb-1">{item.name}</h4>
                            <div className="flex items-center justify-between">
                              <span className="font-semibold">${item.price.toFixed(2)}</span>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => addToCart({ 
                                  id: item.id,
                                  name: item.name,
                                  price: item.price,
                                  image_url: item.image_url || '',
                                  stock: 10,
                                  quantity: 1 
                                } as Product)}
                              >
                                Add
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Summary Card */}
                <Card>
                  <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Subtotal ({cartCount} items)</span>
                        <span className="font-medium">${subtotal.toFixed(2)}</span>
                      </div>
                      
                      {estimatedShipping > 0 && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Estimated Shipping</span>
                          <span className="font-medium">${estimatedShipping.toFixed(2)}</span>
                        </div>
                      )}
                      
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Estimated Tax</span>
                        <span className="font-medium">${estimatedTax.toFixed(2)}</span>
                      </div>
                      
                      {discount > 0 && (
                        <div className="flex justify-between text-sm">
                          <span className="text-green-600">Discount</span>
                          <span className="font-medium text-green-600">-${discount.toFixed(2)}</span>
                        </div>
                      )}
                      
                      <Separator />
                      
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total</span>
                        <span className="text-blue-600">${total.toFixed(2)}</span>
                      </div>
                    </div>

                    {/* Promo Code */}
                    <div className="space-y-2">
                      <Label htmlFor="promo" className="text-sm font-medium">Promo Code</Label>
                      <div className="flex gap-2">
                        <Input
                          id="promo"
                          placeholder="Enter code"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          className="flex-1"
                        />
                        <Button
                          variant="outline"
                          onClick={handleApplyPromoCode}
                          disabled={!promoCode.trim()}
                        >
                          Apply
                        </Button>
                      </div>
                    </div>

                    {/* Free Shipping Banner */}
                    {cartTotal < 100 && cartTotal > 0 && (
                      <Alert>
                        <Truck className="h-4 w-4" />
                        <AlertDescription className="text-sm">
                          Add ${(100 - cartTotal).toFixed(2)} more for free shipping!
                        </AlertDescription>
                      </Alert>
                    )}

                    {/* Checkout Button */}
                    <Button
                      onClick={handleCheckout}
                      disabled={cartCount === 0}
                      className="w-full"
                      size="lg"
                    >
                      <CreditCard className="h-4 w-4 mr-2" />
                      Proceed to Checkout
                    </Button>

                    {/* Continue Shopping */}
                    <Button
                      variant="outline"
                      onClick={() => navigate('/')}
                      className="w-full"
                    >
                      <ArrowLeft className="h-4 w-4 mr-2" />
                      Continue Shopping
                    </Button>

                    {/* Security Badge */}
                    <div className="flex items-center justify-center text-sm text-gray-500">
                      <Shield className="h-4 w-4 mr-1" />
                      <span>100% Secure Checkout</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Trust Signals */}
                <Card>
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <Truck className="h-5 w-5 text-blue-500" />
                        <div>
                          <p className="font-medium text-sm">Free Shipping</p>
                          <p className="text-xs text-gray-500">On orders over $100</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Shield className="h-5 w-5 text-green-500" />
                        <div>
                          <p className="font-medium text-sm">Secure Payment</p>
                          <p className="text-xs text-gray-500">SSL encrypted</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Gift className="h-5 w-5 text-purple-500" />
                        <div>
                          <p className="font-medium text-sm">Gift Wrapping</p>
                          <p className="text-xs text-gray-500">Available at checkout</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
