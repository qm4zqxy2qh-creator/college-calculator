import React from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Award, TrendingDown, Shield } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Hero Section */}
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl font-bold text-white mb-6 leading-tight">
            Know the True Cost
            <br />
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Before You Commit
            </span>
          </h1>
          <p className="text-xl text-slate-300 mb-12 leading-relaxed">
            Stop relying on sticker prices. Calculate your real college costs, discover financially healthier alternatives, and find verified scholarships that actually match your profile.
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/calculator">
              <Button size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-6 text-lg">
                Calculate Your True Cost
              </Button>
            </Link>
            <Link to="/scholarships">
              <Button size="lg" variant="outline" className="border-slate-700 text-white hover:bg-slate-800 px-8 py-6 text-lg">
                Find Scholarships
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Card className="bg-slate-900/50 border-slate-800 p-8 hover:bg-slate-900/70 transition-all">
            <div className="w-14 h-14 bg-emerald-500/10 rounded-lg flex items-center justify-center mb-6">
              <Calculator className="w-7 h-7 text-emerald-400" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-4">True Cost Calculator</h3>
            <p className="text-slate-400 leading-relaxed">
              Move beyond sticker prices. Calculate your actual net cost based on family income, scholarships, grants, and loans. See your 4-year projection instantly.
            </p>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800 p-8 hover:bg-slate-900/70 transition-all">
            <div className="w-14 h-14 bg-cyan-500/10 rounded-lg flex items-center justify-center mb-6">
              <Shield className="w-7 h-7 text-cyan-400" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-4">Financial Health Score</h3>
            <p className="text-slate-400 leading-relaxed">
              Understand if a college is financially sustainable for your family. Our algorithm evaluates cost as a percentage of annual income to flag potential risks.
            </p>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800 p-8 hover:bg-slate-900/70 transition-all">
            <div className="w-14 h-14 bg-purple-500/10 rounded-lg flex items-center justify-center mb-6">
              <TrendingDown className="w-7 h-7 text-purple-400" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-4">Cheaper Alternatives</h3>
            <p className="text-slate-400 leading-relaxed">
              Discover colleges with similar academic profiles but lower costs. Our AI-assisted matching considers acceptance rates, rankings, and major offerings.
            </p>
          </Card>
        </div>
      </div>

      {/* Why This Matters Section */}
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-8 text-center">
            Why True Cost Matters
          </h2>
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-10 space-y-6">
            <p className="text-lg text-slate-300 leading-relaxed">
              <span className="text-emerald-400 font-semibold">Sticker price isn't reality.</span> Most families make college decisions based on published tuition rates without understanding their actual out-of-pocket costs after aid, scholarships, and grants.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed">
              <span className="text-cyan-400 font-semibold">Financial health matters more than prestige.</span> A college that consumes 40% of your family's annual income isn't sustainable, regardless of its ranking. We help you identify when a choice poses real financial risk.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed">
              <span className="text-purple-400 font-semibold">Better options exist.</span> Many students overlook colleges with comparable academics but significantly lower costs. Our platform surfaces these alternatives using data-driven matching.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 rounded-2xl p-12">
          <Award className="w-16 h-16 text-emerald-400 mx-auto mb-6" />
          <h2 className="text-4xl font-bold text-white mb-6">
            Find Real Scholarships That Match You
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Our scholarship matcher uses verified, real scholarships and filters based on your GPA, major, state, income, and demographic profile.
          </p>
          <Link to="/scholarships">
            <Button size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-6 text-lg">
              Explore Scholarships
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;