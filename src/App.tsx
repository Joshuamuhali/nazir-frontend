import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { PageTransition } from "@/components/page-transition";
import { AuthProvider } from "@/context/AuthProvider";
import { CartProvider } from "@/context/CartContext";
import Index from "./pages/Index";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart.tsx";
import Profile from "./pages/Profile";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";
import NotFound from "./pages/NotFound";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Ritual from "./pages/Ritual";
import RitualPhilosophy from "./pages/RitualPhilosophy";
import RitualProcess from "./pages/RitualProcess";
import Ingredients from "./pages/Ingredients";
import Learn from "./pages/Learn";
import Blog from "./pages/Blog";
import Tutorials from "./pages/Tutorials";
import IngredientGlossary from "./pages/IngredientGlossary";

const queryClient = new QueryClient();

const AppRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={
          <PageTransition>
            <Index />
          </PageTransition>
        } />
        <Route path="/home" element={
          <PageTransition>
            <Home />
          </PageTransition>
        } />
        <Route path="/login" element={
          <PageTransition>
            <Login />
          </PageTransition>
        } />
        <Route path="/signup" element={
          <PageTransition>
            <Signup />
          </PageTransition>
        } />
        <Route path="/products" element={
          <PageTransition>
            <Products />
          </PageTransition>
        } />
        <Route path="/cart" element={
          <PageTransition>
            <Cart />
          </PageTransition>
        } />
        <Route path="/profile" element={
          <PageTransition>
            <Profile />
          </PageTransition>
        } />
        <Route path="/checkout" element={
          <PageTransition>
            <Checkout />
          </PageTransition>
        } />
        <Route path="/success" element={
          <PageTransition>
            <Success />
          </PageTransition>
        } />
        <Route path="/about" element={
          <PageTransition>
            <About />
          </PageTransition>
        } />
        <Route path="/contact" element={
          <PageTransition>
            <Contact />
          </PageTransition>
        } />
        <Route path="/ritual" element={
          <PageTransition>
            <Ritual />
          </PageTransition>
        } />
        <Route path="/ritual/philosophy" element={
          <PageTransition>
            <RitualPhilosophy />
          </PageTransition>
        } />
        <Route path="/ritual/process" element={
          <PageTransition>
            <RitualProcess />
          </PageTransition>
        } />
        <Route path="/ingredients" element={
          <PageTransition>
            <Ingredients />
          </PageTransition>
        } />
        <Route path="/learn" element={
          <PageTransition>
            <Learn />
          </PageTransition>
        } />
        <Route path="/blog" element={
          <PageTransition>
            <Blog />
          </PageTransition>
        } />
        <Route path="/tutorials" element={
          <PageTransition>
            <Tutorials />
          </PageTransition>
        } />
        <Route path="/ingredients/glossary" element={
          <PageTransition>
            <IngredientGlossary />
          </PageTransition>
        } />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={
          <PageTransition>
            <NotFound />
          </PageTransition>
        } />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <CartProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </TooltipProvider>
      </CartProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
