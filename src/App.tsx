import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Auth from "./pages/Auth";
import AuthConfirmation from "./pages/AuthConfirmation";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import PrivateBanking from "./pages/PrivateBanking";
import TransferVerification from "./pages/TransferVerification";
import Withdraw from "./pages/Withdraw";
import AdminDashboard from "./pages/AdminDashboard";
import TrackTransaction from "./pages/TrackTransaction";
import DocumentUpload from "./pages/DocumentUpload";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/auth/confirmation" element={<AuthConfirmation />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/private-banking" element={<PrivateBanking />} />
          <Route path="/transfer/verify" element={<TransferVerification />} />
          <Route path="/withdraw" element={<Withdraw />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/track" element={<TrackTransaction />} />
          <Route path="/upload-documents" element={<DocumentUpload />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
