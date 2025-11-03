import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import Index from "./pages/Index";
import Medicines from "./pages/Medicines";
import Cart from "./pages/Cart";
import Dashboard from "./pages/Dashboard/Dashboard";
import Explore from "./pages/Dashboard/Explore";
import Manage_Category from "./pages/Dashboard/Manage_Category";
import Manage_Items from "./pages/Dashboard/Manage_Items";
import Mange_user from "./pages/Dashboard/Mange_user";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AppProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/medicines" element={<Medicines />} />
            <Route path="/cart" element={<Cart />} />
            
            {/* Dashboard Routes */}
            <Route path="/dashboard" element={<Dashboard />}>
              <Route index element={<Explore />} />
              <Route path="explore" element={<Explore />} />
              <Route path="manage-category" element={<Manage_Category />} />
              <Route path="manage-items" element={<Manage_Items />} />
              <Route path="manage-user" element={<Mange_user />} />
            </Route>
            
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AppProvider>
  </QueryClientProvider>
);

export default App;
