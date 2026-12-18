import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Index from "./pages/Index";
import ZoomOut from "./zoom/ZoomOut";
import Diario from "./diario/Diario";
import NotFound from "./pages/NotFound";
import Preloader from "./components/Preloader";

const queryClient = new QueryClient();

const App = () => {
  // La intro de clic solo vive en la versión anterior (/v1)
  const [isLoading, setIsLoading] = useState(() => window.location.pathname.startsWith("/v1"));

  const handlePreloaderComplete = () => {
    setIsLoading(false);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AnimatePresence mode="wait">
            {isLoading ? (
              <Preloader key="preloader" onComplete={handlePreloaderComplete} />
            ) : (
              <Routes key="content">
                <Route path="/" element={<Diario />} />
                <Route path="/zoom" element={<ZoomOut />} />
                <Route path="/v1" element={<Index />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            )}
          </AnimatePresence>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
