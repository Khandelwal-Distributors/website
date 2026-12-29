import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { AuthProvider } from "@/hooks/useAuth";
import ScrollToTop from "@/components/ScrollToTop";
import PageTransition from "@/components/PageTransition";
import Index from "./pages/Index";
const Products = lazy(() => import("./pages/Products"));
const Projects = lazy(() => import("./pages/Projects"));
const Jobs = lazy(() => import("./pages/Jobs"));
const JobDetail = lazy(() => import("./pages/JobDetail"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Auth = lazy(() => import("./pages/Auth"));
const AuthCallback = lazy(() => import("./pages/AuthCallback"));
const Shop = lazy(() => import("./pages/Shop"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const Checkout = lazy(() => import("./pages/Checkout"));
const OrderSuccess = lazy(() => import("./pages/OrderSuccess"));
const PaymentSuccess = lazy(() => import("./pages/PaymentSuccess"));
const Orders = lazy(() => import("./pages/Orders"));
const GuestOrder = lazy(() => import("./pages/GuestOrder"));
const Admin = lazy(() => import("./pages/Admin"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsAndConditions = lazy(() => import("./pages/TermsAndConditions"));
const RefundPolicy = lazy(() => import("./pages/RefundPolicy"));
const Blogs = lazy(() => import("./pages/Blogs"));
const BlogDetail = lazy(() => import("./pages/BlogDetail"));

// Import individual product category pages
const SplitAC = lazy(() => import("./pages/products/SplitAC"));
const CassetteAC = lazy(() => import("./pages/products/CassetteAC"));
const FloorStandingAC = lazy(() => import("./pages/products/FloorStandingAC"));
const WindowAC = lazy(() => import("./pages/products/WindowAC"));
const PortableAC = lazy(() => import("./pages/products/PortableAC"));
const WaterCooler = lazy(() => import("./pages/products/WaterCooler"));
const IndustrialCooling = lazy(() => import("./pages/products/IndustrialCooling"));
const KitchenRefrigeration = lazy(() => import("./pages/products/KitchenRefrigeration"));
const AirCurtains = lazy(() => import("./pages/products/AirCurtains"));
const ExhaustFans = lazy(() => import("./pages/products/ExhaustFans"));
const AlkalineRO = lazy(() => import("./pages/products/AlkalineRO"));
const SolarWaterHeater = lazy(() => import("./pages/products/SolarWaterHeater"));
const VentilationHRV = lazy(() => import("./pages/products/VentilationHRV"));
const AirPurifier = lazy(() => import("./pages/products/AirPurifier"));
const VRVSystem = lazy(() => import("./pages/products/VRVSystem"));
const ChillerSystem = lazy(() => import("./pages/products/ChillerSystem"));
const HeatPump = lazy(() => import("./pages/products/HeatPump"));
const DuctableAC = lazy(() => import("./pages/products/DuctableAC"));
const ColdRoom = lazy(() => import("./pages/products/ColdRoom"));
const AHUSystem = lazy(() => import("./pages/products/AHUSystem"));
const DeepFreezers = lazy(() => import("./pages/products/DeepFreezers"));
const ModularOT = lazy(() => import("./pages/products/ModularOT"));
const Stabilizers = lazy(() => import("./pages/products/Stabilizers"));
const Pumps = lazy(() => import("./pages/products/Pumps"));
const CentralWater = lazy(() => import("./pages/products/CentralWater"));

// Import brand pages
const Voltas = lazy(() => import("./pages/brands/Voltas"));
const Carrier = lazy(() => import("./pages/brands/Carrier"));
const Daikin = lazy(() => import("./pages/brands/Daikin"));
const Areas = lazy(() => import("./pages/Areas"));
const AreaDetail = lazy(() => import("./pages/AreaDetail"));
const Midea = lazy(() => import("./pages/brands/Midea"));
const Amstrad = lazy(() => import("./pages/brands/Amstrad"));
const Godrej = lazy(() => import("./pages/brands/Godrej"));
const Cruise = lazy(() => import("./pages/brands/Cruise"));
const MitsubishiHeavy = lazy(() => import("./pages/brands/MitsubishiHeavy"));

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <HelmetProvider>
            <BrowserRouter>
              <ScrollToTop />
              <PageTransition>
                <Suspense fallback={<div className="min-h-screen bg-background" aria-busy="true" />}>
                  <Routes>
                    <Route path="/" element={<Index />} />
                    <Route path="/auth" element={<Auth />} />
                    <Route path="/auth/callback" element={<AuthCallback />} />
                    <Route path="/shop" element={<Shop />} />
                    <Route path="/product/:slug" element={<ProductDetail />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/order-success" element={<OrderSuccess />} />
                    <Route path="/payment-success" element={<PaymentSuccess />} />
                    <Route path="/orders" element={<Orders />} />
                    <Route path="/orders/guest" element={<GuestOrder />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/jobs" element={<Jobs />} />
                    <Route path="/jobs/:slug" element={<JobDetail />} />
                    <Route path="/careers" element={<Navigate to="/jobs" replace />} />
                    <Route path="/admin" element={<Admin />} />

                    {/* Individual product category routes */}
                    <Route path="/products/split-ac" element={<SplitAC />} />
                    <Route path="/products/inverter-split-ac" element={<Navigate to="/products/split-ac" replace />} />
                    <Route path="/products/non-inverter-split-ac" element={<Navigate to="/products/split-ac" replace />} />
                    <Route path="/products/cassette-ac" element={<CassetteAC />} />
                    <Route path="/products/floor-standing-ac" element={<FloorStandingAC />} />
                    <Route path="/products/window-ac" element={<WindowAC />} />
                    <Route path="/products/portable-ac" element={<PortableAC />} />
                    <Route path="/products/water-cooler" element={<WaterCooler />} />
                    <Route path="/products/industrial-cooling" element={<IndustrialCooling />} />
                    <Route path="/products/commercial-kitchen-refrigeration" element={<KitchenRefrigeration />} />
                    <Route path="/products/air-curtains" element={<AirCurtains />} />
                    <Route path="/products/exhaust-fans" element={<ExhaustFans />} />
                    <Route path="/products/alkaline-ro" element={<AlkalineRO />} />
                    <Route path="/products/solar-water-heater" element={<SolarWaterHeater />} />
                    <Route path="/products/ventilation-hrv" element={<VentilationHRV />} />
                    <Route path="/products/air-purifier" element={<AirPurifier />} />
                    <Route path="/products/vrv-system" element={<VRVSystem />} />
                    <Route path="/products/chiller-system" element={<ChillerSystem />} />
                    <Route path="/products/heat-pump" element={<HeatPump />} />
                    <Route path="/products/ductable-ac" element={<DuctableAC />} />
                    <Route path="/products/cold-room" element={<ColdRoom />} />
                    <Route path="/products/ahu-system" element={<AHUSystem />} />
                    <Route path="/products/deep-freezers" element={<DeepFreezers />} />
                    <Route path="/products/modular-ot" element={<ModularOT />} />
                    <Route path="/products/stabilizers" element={<Stabilizers />} />
                    <Route path="/products/pumps" element={<Pumps />} />
                    <Route path="/products/central-cold-water-ro" element={<CentralWater />} />

                    {/* Brand pages routes */}
                    <Route path="/brands/voltas" element={<Voltas />} />
                    <Route path="/brands/carrier" element={<Carrier />} />
                    <Route path="/brands/daikin" element={<Daikin />} />
                    <Route path="/brands/midea" element={<Midea />} />
                    <Route path="/brands/amstrad" element={<Amstrad />} />
                    <Route path="/brands/godrej" element={<Godrej />} />
                    <Route path="/brands/cruise" element={<Cruise />} />
                    <Route path="/brands/mitsubishi-heavy" element={<MitsubishiHeavy />} />

                    {/* Cities we serve */}
                    <Route path="/areas" element={<Areas />} />
                    <Route path="/areas/:slug" element={<AreaDetail />} />

                    {/* Blog routes */}
                    <Route path="/blogs" element={<Blogs />} />
                    <Route path="/blogs/:slug" element={<BlogDetail />} />

                    <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                    <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
                    <Route path="/refund-policy" element={<RefundPolicy />} />

                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </Suspense>
              </PageTransition>
            </BrowserRouter>
          </HelmetProvider>
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
};

export default App;
