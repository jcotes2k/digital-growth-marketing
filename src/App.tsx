import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import { I18nProvider } from "./i18n/I18nProvider";

const Register = lazy(() => import("./pages/Register"));
const Auth = lazy(() => import("./pages/Auth"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const Checkout = lazy(() => import("./pages/Checkout"));
const PaymentResponse = lazy(() => import("./pages/PaymentResponse"));
const Affiliate = lazy(() => import("./pages/Affiliate"));
const Admin = lazy(() => import("./pages/Admin"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Tools = lazy(() => import("./pages/Tools"));
const ToolPage = lazy(() => import("./pages/ToolPage"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const About = lazy(() => import("./pages/About"));
const LegalPage = lazy(() => import("./pages/LegalPage"));
const TeamInvite = lazy(() => import("./pages/TeamInvite"));
const SharedTeamsPage = lazy(() => import("./pages/SharedTeamsPage"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <I18nProvider>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/register" element={<Register />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/payment/response" element={<PaymentResponse />} />
          <Route path="/affiliate" element={<Affiliate />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/herramientas" element={<Tools />} />
          <Route path="/herramientas/:slug" element={<ToolPage />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/nosotros" element={<About />} />
          <Route path="/privacidad" element={<LegalPage doc="privacidad" />} />
          <Route path="/terminos" element={<LegalPage doc="terminos" />} />
          <Route path="/invitacion/:token" element={<TeamInvite />} />
          <Route path="/equipos" element={<SharedTeamsPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
    </I18nProvider>
  </QueryClientProvider>
);

export default App;
