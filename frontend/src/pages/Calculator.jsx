import React, { useState, useRef, useEffect } from 'react';
import { Calculator as CalcIcon, AlertTriangle, CheckCircle, AlertCircle, Shield, TrendingDown, Search, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { mockColleges, majorCategories, calculateNetCost, calculateHealthScore, findAlternatives } from '../mock';

const Calculator = () => {
  const [formData, setFormData] = useState({
    college: '',
    familyIncome: '',
    scholarships: '',
    grants: '',
    loans: '',
    major: '',
    savings: ''
  });

  const [collegeSearch, setCollegeSearch] = useState('');
  const [showCollegeDropdown, setShowCollegeDropdown] = useState(false);
  const [results, setResults] = useState(null);
  const [alternatives, setAlternatives] = useState([]);

  const selectedCollege = mockColleges[formData.college];
  const availableMajors = selectedCollege ? selectedCollege.majors : [];

  // Filter colleges based on search
  const filteredColleges = Object.keys(mockColleges).filter(college =>
    college.toLowerCase().includes(collegeSearch.toLowerCase())
  );

  const handleCollegeSelect = (college) => {
    setFormData({...formData, college: college, major: ''});
    setCollegeSearch(college);
    setShowCollegeDropdown(false);
  };

  const handleCalculate = (e) => {
    e.preventDefault();
    
    const costData = calculateNetCost(
      formData.college,
      Number(formData.scholarships) || 0,
      Number(formData.grants) || 0,
      Number(formData.loans) || 0,
      Number(formData.savings) || 0
    );

    if (!costData) return;

    const healthScore = calculateHealthScore(
      costData.annualNetCost,
      Number(formData.familyIncome)
    );

    setResults({ ...costData, health: healthScore });

    // Find alternatives only if not healthy
    if (healthScore.status !== "Healthy") {
      const alts = findAlternatives(
        formData.college,
        formData.major,
        healthScore.status
      );
      setAlternatives(alts);
    } else {
      setAlternatives([]);
    }
  };

  const getHealthBadge = (status) => {
    if (status === "Healthy") {
      return (
        <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-lg px-4 py-2">
          <CheckCircle className="w-5 h-5 text-emerald-400" />
          <span className="text-emerald-400 font-semibold">Healthy</span>
        </div>
      );
    } else if (status === "Moderate Risk") {
      return (
        <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-lg px-4 py-2">
          <AlertCircle className="w-5 h-5 text-amber-400" />
          <span className="text-amber-400 font-semibold">Moderate Risk</span>
        </div>
      );
    } else {
      return (
        <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-2">
          <AlertTriangle className="w-5 h-5 text-red-400" />
          <span className="text-red-400 font-semibold">High Risk</span>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1.5s'}}></div>
      </div>

      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Important Notice Banner */}
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-6 mb-8">
            <div className="flex items-start gap-4">
              <AlertTriangle className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-amber-400 mb-2">Important: This Tool Uses Mock Data</h3>
                <p className="text-slate-300 leading-relaxed">
                  Currently, this calculator uses sample college cost data for demonstration purposes. <strong className="text-white">Do not rely on these estimates for actual financial decisions.</strong> Always contact college financial aid offices directly for official cost information and verify all data before making any commitments.
                </p>
              </div>
            </div>
          </div>

          {/* Header */}
          <div className="text-center mb-16">
            <div className="w-20 h-20 bg-gradient-to-br from-emerald-500/20 to-cyan-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/10">
              <CalcIcon className="w-10 h-10 text-emerald-400" />
            </div>
            <h1 className="text-6xl font-bold text-white mb-6 tracking-tight">
              College Cost Calculator
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Calculate your true net cost and discover if a college is financially sustainable
            </p>
          </div>

          {/* Calculator Form */}
          <Card className="bg-gradient-to-br from-slate-900/90 to-slate-900/50 backdrop-blur-sm border-slate-800/50 p-10 mb-10 shadow-2xl hover:shadow-emerald-500/5 transition-shadow duration-500">
            <form onSubmit={handleCalculate} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3 relative">
                  <Label htmlFor="college" className="text-slate-200 text-base font-medium">Select or Search College</Label>
                  <div className="relative">
                    <Input
                      id="college"
                      type="text"
                      placeholder="Type to search colleges..."
                      value={collegeSearch}
                      onChange={(e) => {
                        setCollegeSearch(e.target.value);
                        setShowCollegeDropdown(true);
                      }}
                      onFocus={() => setShowCollegeDropdown(true)}
                      className="bg-slate-800/80 border-slate-700 text-white h-12 hover:border-emerald-500/50 transition-colors"
                      required
                    />
                    {showCollegeDropdown && filteredColleges.length > 0 && (
                      <div className="absolute z-50 w-full mt-1 max-h-60 overflow-auto bg-slate-800 border border-slate-700 rounded-lg shadow-xl">
                        {filteredColleges.slice(0, 10).map((college) => (
                          <button
                            key={college}
                            type="button"
                            onClick={() => handleCollegeSelect(college)}
                            className="w-full text-left px-4 py-3 text-white hover:bg-slate-700 transition-colors border-b border-slate-700/50 last:border-b-0"
                          >
                            {college}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="familyIncome" className="text-slate-200 text-base font-medium">Annual Family Income ($)</Label>
                  <Input
                    id="familyIncome"
                    type="number"
                    placeholder="75000"
                    value={formData.familyIncome}
                    onChange={(e) => setFormData({...formData, familyIncome: e.target.value})}
                    className="bg-slate-800/80 border-slate-700 text-white h-12 hover:border-emerald-500/50 transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="major" className="text-slate-200 text-base font-medium">Intended Major</Label>
                <Select 
                  value={formData.major} 
                  onValueChange={(value) => setFormData({...formData, major: value})}
                  disabled={!formData.college}
                >
                  <SelectTrigger className="bg-slate-800/80 border-slate-700 text-white h-12 hover:border-emerald-500/50 transition-colors">
                    <SelectValue placeholder={formData.college ? "Choose your major" : "Select a college first"} />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-700">
                    {availableMajors.map((major) => (
                      <SelectItem key={major} value={major} className="text-white">
                        {major}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid md:grid-cols-4 gap-6">
                <div className="space-y-3">
                  <Label htmlFor="scholarships" className="text-slate-200 text-sm font-medium">Annual Scholarships ($)</Label>
                  <Input
                    id="scholarships"
                    type="number"
                    placeholder="10000"
                    value={formData.scholarships}
                    onChange={(e) => setFormData({...formData, scholarships: e.target.value})}
                    className="bg-slate-800/80 border-slate-700 text-white h-12 hover:border-emerald-500/50 transition-colors"
                  />
                </div>

                <div className="space-y-3">
                  <Label htmlFor="grants" className="text-slate-200 text-sm font-medium">Annual Grants ($)</Label>
                  <Input
                    id="grants"
                    type="number"
                    placeholder="5000"
                    value={formData.grants}
                    onChange={(e) => setFormData({...formData, grants: e.target.value})}
                    className="bg-slate-800/80 border-slate-700 text-white h-12 hover:border-emerald-500/50 transition-colors"
                  />
                </div>

                <div className="space-y-3">
                  <Label htmlFor="savings" className="text-slate-200 text-sm font-medium">College Savings ($)</Label>
                  <Input
                    id="savings"
                    type="number"
                    placeholder="20000"
                    value={formData.savings}
                    onChange={(e) => setFormData({...formData, savings: e.target.value})}
                    className="bg-slate-800/80 border-slate-700 text-white h-12 hover:border-emerald-500/50 transition-colors"
                  />
                </div>

                <div className="space-y-3">
                  <Label htmlFor="loans" className="text-slate-200 text-sm font-medium">Annual Loans ($)</Label>
                  <Input
                    id="loans"
                    type="number"
                    placeholder="3000"
                    value={formData.loans}
                    onChange={(e) => setFormData({...formData, loans: e.target.value})}
                    className="bg-slate-800/80 border-slate-700 text-white h-12 hover:border-emerald-500/50 transition-colors"
                  />
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white py-7 text-lg shadow-lg shadow-emerald-500/20 hover:shadow-xl hover:shadow-emerald-500/30 transition-all duration-300 hover:scale-[1.02]"
                disabled={!formData.college || !formData.familyIncome || !formData.major}
              >
                Calculate True Cost
              </Button>
            </form>
          </Card>

          {/* Results */}
          {results && (
            <div className="space-y-8 animate-in fade-in duration-700">
              {/* Cost Breakdown */}
              <Card className="bg-gradient-to-br from-slate-900/90 to-slate-900/50 backdrop-blur-sm border-slate-800/50 p-10 shadow-2xl hover:shadow-emerald-500/5 transition-shadow duration-500">
                <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-500/10 rounded-lg flex items-center justify-center">
                    <CalcIcon className="w-5 h-5 text-emerald-400" />
                  </div>
                  Cost Analysis
                </h2>
                <div className="grid md:grid-cols-2 gap-10">
                  <div className="space-y-6">
                    <div>
                      <p className="text-slate-400 mb-3 text-sm uppercase tracking-wide">Sticker Price (Annual)</p>
                      <p className="text-5xl font-bold text-white mb-2">
                        ${results.stickerPrice.toLocaleString()}
                      </p>
                      <p className="text-sm text-slate-500">Total annual cost before aid</p>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg">
                        <span className="text-slate-400">Tuition</span>
                        <span className="text-slate-200 font-semibold">${results.breakdown.tuition.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg">
                        <span className="text-slate-400">Housing</span>
                        <span className="text-slate-200 font-semibold">${results.breakdown.housing.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg">
                        <span className="text-slate-400">Meals</span>
                        <span className="text-slate-200 font-semibold">${results.breakdown.meals.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg">
                        <span className="text-slate-400">Fees</span>
                        <span className="text-slate-200 font-semibold">${results.breakdown.fees.toLocaleString()}</span>
                      </div>
                      {results.totalScholarshipsGrants > 0 && (
                        <div className="flex justify-between items-center p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
                          <span className="text-emerald-400 font-medium">- Scholarships & Grants</span>
                          <span className="text-emerald-400 font-semibold">-${results.totalScholarshipsGrants.toLocaleString()}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="p-6 bg-gradient-to-br from-emerald-500/10 to-cyan-500/5 border border-emerald-500/20 rounded-xl">
                      <p className="text-slate-300 mb-3 text-sm uppercase tracking-wide">Your Net Cost (Annual)</p>
                      <p className="text-5xl font-bold text-emerald-400 mb-2">
                        ${results.annualNetCost.toLocaleString()}
                      </p>
                      <p className="text-sm text-slate-400">What you'll actually pay per year</p>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-slate-900/50 rounded-lg">
                        <p className="text-slate-400 mb-2 text-sm">4-Year Total (Before Savings)</p>
                        <p className="text-3xl font-semibold text-white">
                          ${results.fourYearCost.toLocaleString()}
                        </p>
                      </div>
                      {results.savings > 0 && (
                        <div className="p-4 bg-slate-900/50 rounded-lg border-t-2 border-emerald-500/30">
                          <p className="text-slate-400 mb-2 text-sm">After College Savings</p>
                          <p className="text-3xl font-semibold text-emerald-400 mb-2">
                            ${results.fourYearCostAfterSavings.toLocaleString()}
                          </p>
                          <p className="text-sm text-slate-500">
                            (One-time savings applied: ${results.savings.toLocaleString()})
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Card>

              {/* Health Score */}
              <Card className="bg-gradient-to-br from-slate-900/90 to-slate-900/50 backdrop-blur-sm border-slate-800/50 p-10 shadow-2xl hover:shadow-emerald-500/5 transition-shadow duration-500">
                <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
                  <div className="w-10 h-10 bg-cyan-500/10 rounded-lg flex items-center justify-center">
                    <Shield className="w-5 h-5 text-cyan-400" />
                  </div>
                  Financial Health Score
                </h2>
                <div className="flex items-center justify-between mb-6 flex-wrap gap-6">
                  {getHealthBadge(results.health.status)}
                  <div className="text-right">
                    <p className="text-5xl font-bold text-white mb-2">{results.health.percentage}%</p>
                    <p className="text-sm text-slate-400 uppercase tracking-wide">of annual income</p>
                  </div>
                </div>
                <p className="text-lg text-slate-300 p-4 bg-slate-800/30 rounded-lg">{results.health.message}</p>
              </Card>

              {/* Alternative Colleges */}
              {alternatives.length > 0 && (
                <Card className="bg-gradient-to-br from-slate-900/90 to-slate-900/50 backdrop-blur-sm border-slate-800/50 p-10 shadow-2xl hover:shadow-emerald-500/5 transition-shadow duration-500">
                  <h2 className="text-3xl font-bold text-white mb-4 flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-500/10 rounded-lg flex items-center justify-center">
                      <TrendingDown className="w-5 h-5 text-emerald-400" />
                    </div>
                    Financially Healthier Alternatives
                  </h2>
                  <p className="text-slate-400 mb-8 text-lg">
                    These colleges have comparable academic profiles but lower costs:
                  </p>
                  <div className="space-y-4">
                    {alternatives.map((alt, index) => (
                      <div key={alt.name} className="bg-gradient-to-br from-slate-800/80 to-slate-800/40 border border-slate-700/50 rounded-xl p-8 hover:border-emerald-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10 hover:-translate-y-1">
                        <div className="flex justify-between items-start mb-4 flex-wrap gap-4">
                          <div>
                            <h3 className="text-2xl font-semibold text-white mb-2">{alt.name}</h3>
                            <p className="text-sm text-slate-400">{alt.ranking} • {alt.acceptanceRate}% acceptance rate</p>
                          </div>
                          <div className="text-right">
                            <p className="text-3xl font-bold text-emerald-400">${alt.cost.toLocaleString()}</p>
                            <p className="text-sm text-slate-400">annual sticker price</p>
                          </div>
                        </div>
                        <div className="mt-6 pt-6 border-t border-slate-700/50">
                          <p className="text-emerald-400 font-semibold text-lg flex items-center gap-2">
                            <CheckCircle className="w-5 h-5" />
                            Saves ${alt.savings.toLocaleString()} per year
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {alternatives.length === 0 && results.health.status !== "Healthy" && (
                <Card className="bg-gradient-to-br from-slate-900/90 to-slate-900/50 backdrop-blur-sm border-slate-800/50 p-10 text-center shadow-2xl">
                  <p className="text-slate-400 text-lg">
                    No financially healthier alternatives with comparable academics were found.
                  </p>
                </Card>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Calculator;