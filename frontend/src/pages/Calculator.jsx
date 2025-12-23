import React, { useState } from 'react';
import { Calculator as CalcIcon, AlertTriangle, CheckCircle, AlertCircle, Shield, TrendingDown } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { mockColleges, calculateNetCost, calculateHealthScore, findAlternatives } from '../mock';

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

  const [results, setResults] = useState(null);
  const [alternatives, setAlternatives] = useState([]);

  const selectedCollege = mockColleges[formData.college];
  const availableMajors = selectedCollege ? selectedCollege.majors : [];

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
                <div className="space-y-3">
                  <Label htmlFor="college" className="text-slate-200 text-base font-medium">Select College</Label>
                  <Select value={formData.college} onValueChange={(value) => setFormData({...formData, college: value, major: ''})}>
                    <SelectTrigger className="bg-slate-800/80 border-slate-700 text-white h-12 hover:border-emerald-500/50 transition-colors">
                      <SelectValue placeholder="Choose a college" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-slate-700">
                      {Object.keys(mockColleges).map((college) => (
                        <SelectItem key={college} value={college} className="text-white">
                          {college}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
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
            <div className="space-y-6">
              {/* Cost Breakdown */}
              <Card className="bg-slate-900/50 border-slate-800 p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Cost Analysis</h2>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <p className="text-slate-400 mb-2">Sticker Price (Annual)</p>
                    <p className="text-4xl font-bold text-white">
                      ${results.stickerPrice.toLocaleString()}
                    </p>
                    <div className="mt-4 space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Tuition</span>
                        <span className="text-slate-300">${results.breakdown.tuition.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Housing</span>
                        <span className="text-slate-300">${results.breakdown.housing.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Meals</span>
                        <span className="text-slate-300">${results.breakdown.meals.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Fees</span>
                        <span className="text-slate-300">${results.breakdown.fees.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-slate-400 mb-2">Your Net Cost (Annual)</p>
                    <p className="text-4xl font-bold text-emerald-400">
                      ${results.annualNetCost.toLocaleString()}
                    </p>
                    <div className="mt-6 space-y-3">
                      <div>
                        <p className="text-slate-400 mb-2">4-Year Total</p>
                        <p className="text-2xl font-semibold text-white">
                          ${results.fourYearCost.toLocaleString()}
                        </p>
                      </div>
                      {results.savings > 0 && (
                        <div className="pt-3 border-t border-slate-700">
                          <p className="text-slate-400 mb-2">After College Savings</p>
                          <p className="text-2xl font-semibold text-emerald-400">
                            ${results.fourYearCostAfterSavings.toLocaleString()}
                          </p>
                          <p className="text-sm text-slate-500 mt-1">
                            (Savings applied: ${results.savings.toLocaleString()})
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Card>

              {/* Health Score */}
              <Card className="bg-slate-900/50 border-slate-800 p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Financial Health Score</h2>
                <div className="flex items-center justify-between mb-4">
                  {getHealthBadge(results.health.status)}
                  <div className="text-right">
                    <p className="text-3xl font-bold text-white">{results.health.percentage}%</p>
                    <p className="text-sm text-slate-400">of annual income</p>
                  </div>
                </div>
                <p className="text-slate-300">{results.health.message}</p>
              </Card>

              {/* Alternative Colleges */}
              {alternatives.length > 0 && (
                <Card className="bg-slate-900/50 border-slate-800 p-8">
                  <h2 className="text-2xl font-bold text-white mb-6">Financially Healthier Alternatives</h2>
                  <p className="text-slate-400 mb-6">
                    These colleges have comparable academic profiles but lower costs:
                  </p>
                  <div className="space-y-4">
                    {alternatives.map((alt) => (
                      <div key={alt.name} className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="text-xl font-semibold text-white">{alt.name}</h3>
                            <p className="text-sm text-slate-400">{alt.ranking} • {alt.acceptanceRate}% acceptance rate</p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-emerald-400">${alt.cost.toLocaleString()}</p>
                            <p className="text-sm text-slate-400">annual sticker price</p>
                          </div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-slate-700">
                          <p className="text-emerald-400 font-semibold">
                            Saves ${alt.savings.toLocaleString()} per year
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {alternatives.length === 0 && results.health.status !== "Healthy" && (
                <Card className="bg-slate-900/50 border-slate-800 p-8">
                  <p className="text-slate-400 text-center">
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