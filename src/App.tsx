import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { StoreProvider } from "@/context/StoreContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { AdminAuthProvider } from "@/context/AdminAuthContext";
import { AnimatePresence, motion } from "framer-motion";
import Header from "@/components/Header";
import Index from "./pages/Index";
import CollectionDetail from "./pages/CollectionDetail";
import AboutPage from "./pages/AboutPage";
import NotFound from "./pages/NotFound";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminLayout from "./components/admin/AdminLayout";
import AdminHomeConfig from "./pages/admin/AdminHomeConfig";
import AdminFeaturedProducts from "./pages/admin/AdminFeaturedProducts";
import AdminCollections from "./pages/admin/AdminCollections";
import AdminCollectionEdit from "./pages/admin/AdminCollectionEdit";

const queryClient = new QueryClient();

const AnimatedRoutes = () => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Routes location={location}>
          {/* Public */}
          <Route path="/" element={<><Header /><Index /></>} />
          <Route path="/collection/:slug" element={<><Header /><CollectionDetail /></>} />
          <Route path="/about" element={<><Header /><AboutPage /></>} />

          {/* Admin */}
          <Route path="/admin" element={<AdminLogin />} />
          <Route element={<AdminLayout />}>
            <Route path="/admin/home" element={<AdminHomeConfig />} />
            <Route path="/admin/featured-products" element={<AdminFeaturedProducts />} />
            <Route path="/admin/collections" element={<AdminCollections />} />
            <Route path="/admin/collections/:id" element={<AdminCollectionEdit />} />
          </Route>

          <Route path="*" element={<><Header /><NotFound /></>} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <LanguageProvider>
        <StoreProvider>
          <AdminAuthProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <AnimatedRoutes />
            </BrowserRouter>
          </AdminAuthProvider>
        </StoreProvider>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
