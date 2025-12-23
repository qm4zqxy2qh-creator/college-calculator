import React from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Award, TrendingDown, Shield, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

const Home = () => {
  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      {/* Hero Section */}
      <div className="container mx-auto px-6 py-24 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 space-y-8">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-6 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span className="text-emerald-400 text-sm font-medium">Smart College Financial Planning</span>
            </div>
            
            <h1 className="text-7xl font-bold text-white mb-8 leading-tight tracking-tight">
              Know the True Cost
              <br />
              <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent animate-gradient">
                Before You Commit
              </span>
            </h1>
            
            <p className="text-xl text-slate-300 mb-12 leading-relaxed max-w-3xl mx-auto">
              Stop relying on sticker prices. Calculate your real college costs, discover financially healthier alternatives, and find verified scholarships that actually match your profile.
            </p>
            
            <div className="flex gap-4 justify-center flex-wrap">
              <Link to="/calculator">
                <Button size="lg" className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white px-10 py-7 text-lg shadow-lg shadow-emerald-500/20 hover:shadow-xl hover:shadow-emerald-500/30 transition-all duration-300 hover:scale-105 group">
                  Calculate Your True Cost
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/scholarships">
                <Button size="lg" variant="outline" className="border-2 border-slate-700 bg-slate-900/50 backdrop-blur-sm text-white hover:bg-slate-800/80 hover:border-emerald-500/50 px-10 py-7 text-lg transition-all duration-300 hover:scale-105">
                  Find Scholarships
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          <Card className="bg-gradient-to-br from-slate-900/90 to-slate-900/50 backdrop-blur-sm border-slate-800/50 p-8 hover:border-emerald-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-2 group">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <Calculator className="w-8 h-8 text-emerald-400" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-4 group-hover:text-emerald-400 transition-colors">True Cost Calculator</h3>
            <p className="text-slate-400 leading-relaxed">
              Move beyond sticker prices. Calculate your actual net cost based on family income, scholarships, grants, and loans. See your 4-year projection instantly.
            </p>
          </Card>

          <Card className="bg-gradient-to-br from-slate-900/90 to-slate-900/50 backdrop-blur-sm border-slate-800/50 p-8 hover:border-cyan-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/10 hover:-translate-y-2 group">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-500/20 to-cyan-500/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <Shield className="w-8 h-8 text-cyan-400" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-4 group-hover:text-cyan-400 transition-colors">Financial Health Score</h3>
            <p className="text-slate-400 leading-relaxed">
              Understand if a college is financially sustainable for your family. Our algorithm evaluates cost as a percentage of annual income to flag potential risks.
            </p>
          </Card>

          <Card className="bg-gradient-to-br from-slate-900/90 to-slate-900/50 backdrop-blur-sm border-slate-800/50 p-8 hover:border-emerald-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-2 group">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500/20 to-cyan-500/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <TrendingDown className="w-8 h-8 text-emerald-400" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-4 group-hover:text-emerald-400 transition-colors">Cheaper Alternatives</h3>
            <p className="text-slate-400 leading-relaxed">
              Discover colleges with similar academic profiles but lower costs. Our AI-assisted matching considers acceptance rates, rankings, and major offerings.
            </p>
          </Card>
        </div>
      </div>

      {/* Why This Matters Section */}
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-5xl font-bold text-white mb-12 text-center">
            Why True Cost Matters
          </h2>
          <div className="bg-gradient-to-br from-slate-900/80 to-slate-900/40 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-12 space-y-8 shadow-2xl">
            <div className="flex gap-6 items-start group hover:translate-x-2 transition-transform duration-300">
              <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <CheckCircle2 className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-emerald-400 mb-2">Sticker price isn't reality</h3>
                <p className="text-lg text-slate-300 leading-relaxed">
                  Most families make college decisions based on published tuition rates without understanding their actual out-of-pocket costs after aid, scholarships, and grants.
                </p>
              </div>
            </div>
            
            <div className="flex gap-6 items-start group hover:translate-x-2 transition-transform duration-300">
              <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <CheckCircle2 className="w-6 h-6 text-cyan-400" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-cyan-400 mb-2">Financial health matters more than prestige</h3>
                <p className="text-lg text-slate-300 leading-relaxed">
                  A college that consumes 40% of your family's annual income isn't sustainable, regardless of its ranking. We help you identify when a choice poses real financial risk.
                </p>
              </div>
            </div>
            
            <div className="flex gap-6 items-start group hover:translate-x-2 transition-transform duration-300">
              <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <CheckCircle2 className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-emerald-400 mb-2">Better options exist</h3>
                <p className="text-lg text-slate-300 leading-relaxed">
                  Many students overlook colleges with comparable academics but significantly lower costs. Our platform surfaces these alternatives using data-driven matching.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="relative overflow-hidden bg-gradient-to-br from-emerald-500/10 via-cyan-500/10 to-emerald-500/10 border border-emerald-500/20 rounded-3xl p-16 text-center shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 backdrop-blur-sm"></div>
            <div className="relative z-10">
              <div className="w-20 h-20 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center mx-auto mb-8">
                <Award className="w-10 h-10 text-emerald-400" />
              </div>
              <h2 className="text-5xl font-bold text-white mb-6">
                Find Real Scholarships That Match You
              </h2>
              <p className="text-xl text-slate-300 mb-10 max-w-3xl mx-auto">
                Our scholarship matcher uses verified, real scholarships and filters based on your GPA, major, state, income, and demographic profile.
              </p>
              <Link to="/scholarships">
                <Button size="lg" className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white px-10 py-7 text-lg shadow-lg shadow-emerald-500/20 hover:shadow-xl hover:shadow-emerald-500/30 transition-all duration-300 hover:scale-105 group">
                  Explore Scholarships
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;