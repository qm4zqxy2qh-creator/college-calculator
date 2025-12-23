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
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <GraduationCap className="w-5 h-5 text-emerald-400" />
            <span className="font-bold text-white">CollegeTrue</span>
          </div>
          <p className="text-slate-400 text-sm mb-4">
            Making college affordability transparent through data-driven insights.
          </p>
          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} CollegeTrue. All rights reserved.
          </p>
          <p className="text-slate-500 text-xs mt-2">
            This tool provides estimates and should not be considered financial advice. Always verify information with official college financial aid offices.
          </p>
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
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;