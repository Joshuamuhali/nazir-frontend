import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Navigation, Footer } from "@/components";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-24 pb-12 flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-nazir-charcoal mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-nazir-charcoal mb-4">Page Not Found</h2>
          <p className="text-nazir-charcoal/80 mb-8 max-w-md">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div className="space-y-4">
            <Link to="/">
              <Button className="bg-nazir-emerald hover:bg-nazir-emerald/90">
                Go Home
              </Button>
            </Link>
            <div>
              <Link to="/contact" className="text-nazir-emerald hover:text-nazir-emerald/80">
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default NotFound;
