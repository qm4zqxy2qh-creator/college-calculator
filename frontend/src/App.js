import { useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { GraduationCap, Calculator, Award, Info } from "lucide-react";
import { Toaster } from "./components/ui/sonner";
import Home from "./pages/Home";
import CalculatorPage from "./pages/Calculator";
import Scholarships from "./pages/Scholarships";
import About from "./pages/About";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import Contact from "./pages/Contact";

const Navigation = () => {
  return (
    <nav className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 text-white hover:text-emerald-400 transition-colors">
            <GraduationCap className="w-6 h-6" />
            <span className="font-bold text-lg">CollegeTrue</span>
          </Link>
          <div className="flex items-center gap-6">
            <Link to="/calculator" className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors">
              <Calculator className="w-4 h-4" />
              <span>Calculator</span>
            </Link>
            <Link to="/scholarships" className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors">
              <Award className="w-4 h-4" />
              <span>Scholarships</span>
            </Link>
            <Link to="/about" className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors">
              <Info className="w-4 h-4" />
              <span>About</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="w-5 h-5 text-emerald-400" />
                <span className="font-bold text-white">CollegeTrue</span>
              </div>
              <p className="text-slate-400 text-sm">
                Making college affordability transparent through data-driven insights.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-white mb-3">Tools</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/calculator" className="text-slate-400 hover:text-emerald-400 transition-colors">Cost Calculator</Link></li>
                <li><Link to="/scholarships" className="text-slate-400 hover:text-emerald-400 transition-colors">Scholarship Matcher</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-white mb-3">About</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/about" className="text-slate-400 hover:text-emerald-400 transition-colors">Our Mission</Link></li>
                <li><Link to="/contact" className="text-slate-400 hover:text-emerald-400 transition-colors">Contact Us</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-white mb-3">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/terms" className="text-slate-400 hover:text-emerald-400 transition-colors">Terms of Service</Link></li>
                <li><Link to="/privacy" className="text-slate-400 hover:text-emerald-400 transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 text-center">
            <p className="text-slate-500 text-xs mb-2">
              © {new Date().getFullYear()} CollegeTrue. All rights reserved.
            </p>
            <p className="text-slate-500 text-xs max-w-3xl mx-auto">
              <strong className="text-amber-400">Important Disclaimer:</strong> This tool provides estimates and should not be considered financial advice. Always verify information with official college financial aid offices before making decisions.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/calculator" element={<CalculatorPage />} />
          <Route path="/scholarships" element={<Scholarships />} />
          <Route path="/about" element={<About />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;