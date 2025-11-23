import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Navigation, Footer } from "@/components";

export default function Success() {
  const [orderRef, setOrderRef] = useState("");

  useEffect(() => {
    const ref = localStorage.getItem("nazir-order-ref") || "";
    setOrderRef(ref);
    localStorage.removeItem("nazir-cart");
    localStorage.removeItem("nazir-order-ref");
    localStorage.removeItem("nazir-customer-info");
    window.dispatchEvent(new Event("cart-updated"));
  }, []);

  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-24 pb-12 bg-gradient-to-br from-background via-secondary/20 to-background flex items-center justify-center px-4">
        <Card className="max-w-md w-full text-center">
          <CardContent className="pt-12 pb-12 space-y-6">
            <div className="mx-auto w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
              <CheckCircle2 className="h-12 w-12 text-primary" />
            </div>
            <h1 className="text-2xl font-bold">Payment Successful!</h1>
            <p className="text-muted-foreground mb-6">
              Thank you for choosing Nazir. Your hair growth journey starts now! We'll process your order shortly and send you a confirmation email.
            </p>
            <div className="space-y-3">
              <Link to="/">
                <Button className="w-full">Back to Store</Button>
              </Link>
              <p className="text-xs text-muted-foreground">
                For inquiries, contact us at +260976818817
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
}
