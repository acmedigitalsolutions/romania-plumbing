import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import FloatingCTA from "./components/ui/FloatingCTA";

// Lazy load pages for performance
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const Residential = lazy(() => import("./pages/services/Residential"));
const Emergency = lazy(() => import("./pages/services/Emergency"));
const Commercial = lazy(() => import("./pages/services/Commercial"));

// Residential Details
const SewerRepair = lazy(() => import("./pages/services/residential/SewerRepair"));
const GasLines = lazy(() => import("./pages/services/residential/GasLines"));
const Repiping = lazy(() => import("./pages/services/residential/Repiping"));
const Inspections = lazy(() => import("./pages/services/residential/Inspections"));

// Emergency Details
const DrainCleaning = lazy(() => import("./pages/services/emergency/DrainCleaning"));
const LeakDetection = lazy(() => import("./pages/services/emergency/LeakDetection"));
const WaterHeaters = lazy(() => import("./pages/services/emergency/WaterHeaters"));

// Commercial Details
const SumpPumps = lazy(() => import("./pages/services/commercial/SumpPumps"));
const Fixtures = lazy(() => import("./pages/services/commercial/Fixtures"));
const Filtration = lazy(() => import("./pages/services/commercial/Filtration"));
const Backflow = lazy(() => import("./pages/services/commercial/Backflow"));

const Membership = lazy(() => import("./pages/Membership"));
const Financing = lazy(() => import("./pages/Financing"));
const Booking = lazy(() => import("./pages/Booking"));
const CustomerDashboard = lazy(() => import("./pages/dashboard/CustomerDashboard"));
const AdminDashboard = lazy(() => import("./pages/dashboard/AdminDashboard"));
const Contact = lazy(() => import("./pages/Contact"));
const Blog = lazy(() => import("./pages/Blog"));
const Reviews = lazy(() => import("./pages/Reviews"));
const Careers = lazy(() => import("./pages/Careers"));
const TechnicianApp = lazy(() => import("./pages/TechnicianApp"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const Accessibility = lazy(() => import("./pages/Accessibility"));

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      
      <Route path="/services/residential" element={<Residential />} />
      <Route path="/services/residential/sewer-repair" element={<SewerRepair />} />
      <Route path="/services/residential/gas-lines" element={<GasLines />} />
      <Route path="/services/residential/repiping" element={<Repiping />} />
      <Route path="/services/residential/inspections" element={<Inspections />} />

      <Route path="/services/emergency" element={<Emergency />} />
      <Route path="/services/emergency/drain-cleaning" element={<DrainCleaning />} />
      <Route path="/services/emergency/leak-detection" element={<LeakDetection />} />
      <Route path="/services/emergency/water-heaters" element={<WaterHeaters />} />

      <Route path="/services/commercial" element={<Commercial />} />
      <Route path="/services/commercial/sump-pumps" element={<SumpPumps />} />
      <Route path="/services/commercial/fixtures" element={<Fixtures />} />
      <Route path="/services/commercial/filtration" element={<Filtration />} />
      <Route path="/services/commercial/backflow" element={<Backflow />} />

      <Route path="/membership" element={<Membership />} />
      <Route path="/financing" element={<Financing />} />
      <Route path="/book" element={<Booking />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/reviews" element={<Reviews />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/tech" element={<TechnicianApp />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/accessibility" element={<Accessibility />} />
      <Route path="/dashboard" element={<CustomerDashboard />} />
      <Route path="/admin" element={<AdminDashboard />} />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Direct routes */}
        <Route path="/*" element={<AppLayout />} />
        {/* Business-specific routes */}
        <Route path=":businessId/*" element={<AppLayout />} />
      </Routes>
    </Router>
  );
}

function AppLayout() {
  return (
    <div className="flex flex-col min-h-screen font-sans selection:bg-brand-orange selection:text-white">
      <Navbar />
      <main className="flex-grow pt-16">
        <Suspense fallback={
          <div className="flex items-center justify-center h-[60vh]">
            <div className="w-12 h-12 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div>
          </div>
        }>
          <AppRoutes />
        </Suspense>
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
