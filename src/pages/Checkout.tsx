import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navigation } from "@/components";
import { Footer } from "@/components";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Loader2, Trash2, AlertTriangle, CreditCard } from "lucide-react";
import { toast } from "sonner";
import { useShipping } from "@/hooks/useShipping";
import { useCartContext } from "@/context/CartContext";
import { useOrders } from "@/hooks/useOrders";
import { processPayment } from "@/services/zynlepayService";
import { CartItem } from "@/hooks/useCart";

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, clearCart } = useCartContext();
  const { regions, calculateShippingCost } = useShipping();
  const { createOrder, updateOrderStatus } = useOrders();

  const [loading, setLoading] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState("");
  const [shippingCost, setShippingCost] = useState(0);

  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
  });

  const cartItems = cart;

  // Totals
  const subtotal = cartItems.reduce(
    (sum, item) => sum + (item.price || 0) * (item.quantity || 1),
    0
  );

  const totalWeight = cartItems.reduce(
    (sum, item) => sum + ((item.weight || 0) * (item.quantity || 1)),
    0
  );

  const total = subtotal + shippingCost;

  // Remove item
  const handleRemoveItem = (productId: string) => {
    removeFromCart(productId);
    toast.success("Item removed from cart");
  };

  // Update quantity
  const handleUpdateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      toast.success("Item removed");
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  // Shipping selection
  const handleRegionSelect = async (region: string) => {
    setSelectedRegion(region);

    try {
      const shipping = await calculateShippingCost(totalWeight, region);
      setShippingCost(shipping.cost);

      if (shipping.warning) {
        toast.warning("High-Risk Region", {
          description: shipping.warning,
        });
      }
    } catch (error) {
      setShippingCost(0);
      toast.error("Shipping not available for your weight or region.");
    }
  };

  // Payment Handler
  const handlePayment = async () => {
    if (!customerInfo.name || !customerInfo.phone || !customerInfo.email || !customerInfo.address) {
      toast.error("Please fill in all customer information");
      return;
    }

    if (!selectedRegion) {
      toast.error("Please select a shipping region");
      return;
    }

    setLoading(true);

    try {
      // Create order in Supabase first
      const { order } = await createOrder(
        customerInfo,
        cartItems,
        shippingCost,
        selectedRegion
      );

      // Process payment with order reference
      const paymentData = {
        amount: total,
        email: customerInfo.email,
        first_name: customerInfo.name.split(" ")[0],
        last_name: customerInfo.name.split(" ").slice(1).join(" ") || "Customer",
        phone: customerInfo.phone,
        order_ref: order.order_reference,
        items: cartItems.map(item => ({
          name: item.name,
          quantity: item.quantity,
          price: item.price,
        })),
        shipping_region: selectedRegion,
        shipping_fee: shippingCost,
        callback_url: `${window.location.origin}/payment/callback`,
        success_url: `${window.location.origin}/payment/success`,
        cancel_url: `${window.location.origin}/cart`,
      };

      const result = await processPayment(paymentData);

      if (result.data?.payment_url) {
        window.location.href = result.data.payment_url;
      } else if (result.data?.redirect_url) {
        window.location.href = result.data.redirect_url;
      } else {
        throw new Error("No payment URL returned");
      }
    } catch (error: any) {
      console.error('Checkout error:', error);
      
      // If order creation fails, still try to process payment with a fallback order reference
      if (error.message?.includes('orders') || error.message?.includes('400')) {
        toast.error("Order system temporarily unavailable, trying alternative checkout...");
        
        // Fallback: process payment without database order
        const fallbackOrderRef = `NAZIR-${Date.now()}`;
        const paymentData = {
          amount: total,
          email: customerInfo.email,
          first_name: customerInfo.name.split(" ")[0],
          last_name: customerInfo.name.split(" ").slice(1).join(" ") || "Customer",
          phone: customerInfo.phone,
          order_ref: fallbackOrderRef,
          items: cartItems.map(item => ({
            name: item.name,
            quantity: item.quantity,
            price: item.price,
          })),
          shipping_region: selectedRegion,
          shipping_fee: shippingCost,
          callback_url: `${window.location.origin}/payment/callback`,
          success_url: `${window.location.origin}/payment/success`,
          cancel_url: `${window.location.origin}/cart`,
        };

        try {
          const result = await processPayment(paymentData);
          if (result.data?.payment_url) {
            window.location.href = result.data.payment_url;
          } else if (result.data?.redirect_url) {
            window.location.href = result.data.redirect_url;
          } else {
            throw new Error("No payment URL returned");
          }
        } catch (paymentError) {
          console.error('Payment processing failed:', paymentError);
          toast.error("Payment processing failed. Please try again.");
        }
      } else {
        toast.error(error.message || "Payment initiation failed. Try again.");
      }
      setLoading(false);
    }
  };

  const isWarningRegion = selectedRegion && regions.includes(selectedRegion);

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center">
            <p className="text-muted-foreground mb-4">Your cart is empty</p>
            <Button onClick={() => navigate("/")}>Continue Shopping</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="pt-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <h1 className="text-4xl font-serif font-bold text-center mb-8">Checkout</h1>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* CART */}
            <Card>
              <CardHeader>
                <CardTitle>
                  Your Cart ({cart.length} {cart.length === 1 ? "item" : "items"})
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4 pb-4 border-b last:border-none">
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="w-20 h-20 rounded-md object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">{item.size}</p>

                      <div className="flex items-center gap-2 mt-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          -
                        </Button>

                        <span className="w-8 text-center">{item.quantity}</span>

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </Button>

                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleRemoveItem(item.id)}
                        >
                          <Trash2 className="h-5 w-5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}

                <p className="text-sm text-muted-foreground">
                  Total Weight: {totalWeight}g ({(totalWeight / 1000).toFixed(2)} kg)
                </p>
              </CardContent>
            </Card>

            {/* CUSTOMER INFO */}
            <Card>
              <CardHeader>
                <CardTitle>Customer Information</CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <div>
                  <Label>Full Name *</Label>
                  <Input
                    value={customerInfo.name}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <Label>Phone Number *</Label>
                  <Input
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                    placeholder="+260 97 000 0000"
                  />
                </div>

                <div>
                  <Label>Email Address *</Label>
                  <Input
                    type="email"
                    value={customerInfo.email}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <Label>Delivery Address *</Label>
                  <Input
                    value={customerInfo.address}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                    placeholder="123 Main Street, City"
                  />
                </div>
              </CardContent>
            </Card>

            {/* SHIPPING */}
            <Card className="border-2 border-primary/20">
              <CardHeader className="bg-primary/5">
                <CardTitle className="text-primary">Select Shipping Region</CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <Select value={selectedRegion} onValueChange={handleRegionSelect}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose your region" />
                  </SelectTrigger>
                  <SelectContent>
                    {regions.map((r) => (
                      <SelectItem key={r} value={r}>
                        {r}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {selectedRegion === "War-Affected Areas" && (
                  <div className="flex items-start gap-2 p-3 bg-destructive/10 border border-destructive/30 rounded-lg">
                    <AlertTriangle className="h-5 w-5 text-destructive mt-0.5" />
                    <p className="text-sm text-destructive">
                      This region may incur additional fees.
                    </p>
                  </div>
                )}

                <p className="text-xs text-muted-foreground">
                  Shipping fees may vary due to external conditions.
                </p>
              </CardContent>
            </Card>

            {/* ORDER SUMMARY */}
            <Card className="border-2 border-primary/20">
              <CardHeader className="bg-primary/5">
                <CardTitle className="text-primary">Order Summary</CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>£{subtotal}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>{shippingCost > 0 ? `£${shippingCost}` : "Select region"}</span>
                </div>

                <Separator />

                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-accent">£{total}</span>
                </div>

                <Button
                  onClick={handlePayment}
                  disabled={loading || !selectedRegion}
                  className="w-full h-12"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 animate-spin" />
                      Redirecting...
                    </>
                  ) : (
                    <>
                      <CreditCard className="mr-2" />
                      Pay with Card
                    </>
                  )}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  Payments securely processed by ZynlePay.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Checkout;
