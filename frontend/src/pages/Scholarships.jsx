import React, { useState } from 'react';
import { Award, ExternalLink } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Checkbox } from '../components/ui/checkbox';
import { matchScholarships } from '../mock';

const Scholarships = () => {
  const [formData, setFormData] = useState({
    gpa: '',
    satScore: '',
    state: '',
    income: '',
    testOptional: false
  });

  const [matches, setMatches] = useState([]);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const results = matchScholarships(
      Number(formData.gpa),
      Number(formData.satScore) || 0,
      formData.state,
      Number(formData.income),
      formData.testOptional
    );
    setMatches(results);
    setSearched(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Important Notice Banner */}
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-6 mb-8">
            <div className="flex items-start gap-4">
              <Award className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-amber-400 mb-2">Important: Verify All Scholarship Information</h3>
                <p className="text-slate-300 leading-relaxed">
                  This tool provides links to real scholarships, but eligibility requirements and amounts may change. <strong className="text-white">Always verify details on the official scholarship website</strong> before applying. Application deadlines, requirements, and award amounts are subject to change.
                </p>
              </div>
            </div>
          </div>

          {/* Header */}
          <div className="text-center mb-16">
            <div className="w-20 h-20 bg-gradient-to-br from-emerald-500/20 to-cyan-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/10">
              <Award className="w-10 h-10 text-emerald-400" />
            </div>
            <h1 className="text-6xl font-bold text-white mb-6 tracking-tight">
              Scholarship Matcher
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Find real, verified scholarships that match your profile
            </p>
          </div>

          {/* Search Form */}
          <Card className="bg-gradient-to-br from-slate-900/90 to-slate-900/50 backdrop-blur-sm border-slate-800/50 p-10 mb-10 shadow-2xl hover:shadow-emerald-500/5 transition-shadow duration-500">
            <form onSubmit={handleSearch} className="space-y-8">
              <div className="grid md:grid-cols-4 gap-8">
                <div className="space-y-3">
                  <Label htmlFor="gpa" className="text-slate-200 text-base font-medium">GPA (4.0 scale)</Label>
                  <Input
                    id="gpa"
                    type="number"
                    step="0.01"
                    min="0"
                    max="4.0"
                    placeholder="3.5"
                    value={formData.gpa}
                    onChange={(e) => setFormData({...formData, gpa: e.target.value})}
                    className="bg-slate-800/80 border-slate-700 text-white h-12 hover:border-emerald-500/50 transition-colors"
                    required
                  />
                </div>

                <div className="space-y-3">
                  <Label htmlFor="satScore" className="text-slate-200 text-base font-medium">SAT Score</Label>
                  <Input
                    id="satScore"
                    type="number"
                    min="400"
                    max="1600"
                    placeholder={formData.testOptional ? "Not required" : "1200"}
                    value={formData.satScore}
                    onChange={(e) => setFormData({...formData, satScore: e.target.value})}
                    className="bg-slate-800/80 border-slate-700 text-white h-12 hover:border-emerald-500/50 transition-colors"
                    disabled={formData.testOptional}
                    required={!formData.testOptional}
                  />
                  <div className="flex items-center space-x-2 mt-2">
                    <Checkbox
                      id="testOptional"
                      checked={formData.testOptional}
                      onCheckedChange={(checked) => setFormData({...formData, testOptional: checked, satScore: ''})}
                      className="border-slate-700"
                    />
                    <label
                      htmlFor="testOptional"
                      className="text-sm text-slate-400 cursor-pointer"
                    >
                      Test Optional (No SAT)
                    </label>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="state" className="text-slate-200 text-base font-medium">State</Label>
                  <Select value={formData.state} onValueChange={(value) => setFormData({...formData, state: value})}>
                    <SelectTrigger className="bg-slate-800/80 border-slate-700 text-white h-12 hover:border-emerald-500/50 transition-colors">
                      <SelectValue placeholder="Select your state" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-slate-700 max-h-[300px]">
                      <SelectItem value="Alabama" className="text-white">Alabama</SelectItem>
                      <SelectItem value="Alaska" className="text-white">Alaska</SelectItem>
                      <SelectItem value="Arizona" className="text-white">Arizona</SelectItem>
                      <SelectItem value="Arkansas" className="text-white">Arkansas</SelectItem>
                      <SelectItem value="California" className="text-white">California</SelectItem>
                      <SelectItem value="Colorado" className="text-white">Colorado</SelectItem>
                      <SelectItem value="Connecticut" className="text-white">Connecticut</SelectItem>
                      <SelectItem value="Delaware" className="text-white">Delaware</SelectItem>
                      <SelectItem value="Florida" className="text-white">Florida</SelectItem>
                      <SelectItem value="Georgia" className="text-white">Georgia</SelectItem>
                      <SelectItem value="Hawaii" className="text-white">Hawaii</SelectItem>
                      <SelectItem value="Idaho" className="text-white">Idaho</SelectItem>
                      <SelectItem value="Illinois" className="text-white">Illinois</SelectItem>
                      <SelectItem value="Indiana" className="text-white">Indiana</SelectItem>
                      <SelectItem value="Iowa" className="text-white">Iowa</SelectItem>
                      <SelectItem value="Kansas" className="text-white">Kansas</SelectItem>
                      <SelectItem value="Kentucky" className="text-white">Kentucky</SelectItem>
                      <SelectItem value="Louisiana" className="text-white">Louisiana</SelectItem>
                      <SelectItem value="Maine" className="text-white">Maine</SelectItem>
                      <SelectItem value="Maryland" className="text-white">Maryland</SelectItem>
                      <SelectItem value="Massachusetts" className="text-white">Massachusetts</SelectItem>
                      <SelectItem value="Michigan" className="text-white">Michigan</SelectItem>
                      <SelectItem value="Minnesota" className="text-white">Minnesota</SelectItem>
                      <SelectItem value="Mississippi" className="text-white">Mississippi</SelectItem>
                      <SelectItem value="Missouri" className="text-white">Missouri</SelectItem>
                      <SelectItem value="Montana" className="text-white">Montana</SelectItem>
                      <SelectItem value="Nebraska" className="text-white">Nebraska</SelectItem>
                      <SelectItem value="Nevada" className="text-white">Nevada</SelectItem>
                      <SelectItem value="New Hampshire" className="text-white">New Hampshire</SelectItem>
                      <SelectItem value="New Jersey" className="text-white">New Jersey</SelectItem>
                      <SelectItem value="New Mexico" className="text-white">New Mexico</SelectItem>
                      <SelectItem value="New York" className="text-white">New York</SelectItem>
                      <SelectItem value="North Carolina" className="text-white">North Carolina</SelectItem>
                      <SelectItem value="North Dakota" className="text-white">North Dakota</SelectItem>
                      <SelectItem value="Ohio" className="text-white">Ohio</SelectItem>
                      <SelectItem value="Oklahoma" className="text-white">Oklahoma</SelectItem>
                      <SelectItem value="Oregon" className="text-white">Oregon</SelectItem>
                      <SelectItem value="Pennsylvania" className="text-white">Pennsylvania</SelectItem>
                      <SelectItem value="Rhode Island" className="text-white">Rhode Island</SelectItem>
                      <SelectItem value="South Carolina" className="text-white">South Carolina</SelectItem>
                      <SelectItem value="South Dakota" className="text-white">South Dakota</SelectItem>
                      <SelectItem value="Tennessee" className="text-white">Tennessee</SelectItem>
                      <SelectItem value="Texas" className="text-white">Texas</SelectItem>
                      <SelectItem value="Utah" className="text-white">Utah</SelectItem>
                      <SelectItem value="Vermont" className="text-white">Vermont</SelectItem>
                      <SelectItem value="Virginia" className="text-white">Virginia</SelectItem>
                      <SelectItem value="Washington" className="text-white">Washington</SelectItem>
                      <SelectItem value="West Virginia" className="text-white">West Virginia</SelectItem>
                      <SelectItem value="Wisconsin" className="text-white">Wisconsin</SelectItem>
                      <SelectItem value="Wyoming" className="text-white">Wyoming</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="income" className="text-slate-200 text-base font-medium">Annual Family Income ($)</Label>
                  <Input
                    id="income"
                    type="number"
                    placeholder="75000"
                    value={formData.income}
                    onChange={(e) => setFormData({...formData, income: e.target.value})}
                    className="bg-slate-800/80 border-slate-700 text-white h-12 hover:border-emerald-500/50 transition-colors"
                    required
                  />
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white py-7 text-lg shadow-lg shadow-emerald-500/20 hover:shadow-xl hover:shadow-emerald-500/30 transition-all duration-300 hover:scale-[1.02]"
              >
                Find Matching Scholarships
              </Button>
            </form>
          </Card>

          {/* Results */}
          {searched && (
            <div>
              {matches.length > 0 ? (
                <div className="space-y-6">
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-bold text-white">
                      {matches.length} Scholarship{matches.length !== 1 ? 's' : ''} Found
                    </h2>
                    <div className="text-slate-400 text-sm">
                      Sorted by award amount
                    </div>
                  </div>
                  {matches.map((scholarship, index) => (
                    <Card key={index} className="bg-gradient-to-br from-slate-900/90 to-slate-900/50 backdrop-blur-sm border-slate-800/50 p-8 shadow-xl hover:shadow-emerald-500/10 hover:border-emerald-500/30 transition-all duration-300 hover:-translate-y-1">
                      <div className="flex justify-between items-start flex-wrap gap-6">
                        <div className="flex-1 min-w-[250px]">
                          <h3 className="text-2xl font-semibold text-white mb-3">{scholarship.name}</h3>
                          <div className="grid grid-cols-2 gap-4 mb-4">
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                                <p className="text-sm text-slate-400">Award: <span className="text-emerald-400 font-semibold text-lg">${scholarship.a.toLocaleString()}</span></p>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                                <p className="text-sm text-slate-400">Min GPA: <span className="text-white font-medium">{scholarship.g}</span></p>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                                <p className="text-sm text-slate-400">Min SAT: <span className="text-white font-medium">{scholarship.sat}</span></p>
                              </div>
                            </div>
                            <div className="space-y-2">
                              {scholarship.state !== "any" && (
                                <div className="flex items-center gap-2">
                                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                                  <p className="text-sm text-slate-400">State: <span className="text-purple-400 font-medium">{scholarship.state}</span></p>
                                </div>
                              )}
                              {scholarship.maxIncome && (
                                <div className="flex items-center gap-2">
                                  <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                                  <p className="text-sm text-slate-400">Max Income: <span className="text-white font-medium">${scholarship.maxIncome.toLocaleString()}</span></p>
                                </div>
                              )}
                              {scholarship.state === "any" && (
                                <div className="flex items-center gap-2">
                                  <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                                  <p className="text-sm text-emerald-400 font-medium">National Scholarship</p>
                                </div>
                              )}
                            </div>
                          </div>
                          <a 
                            href={scholarship.u} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-emerald-500/20"
                          >
                            <span className="font-medium">Apply Now</span>
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="bg-gradient-to-br from-slate-900/90 to-slate-900/50 backdrop-blur-sm border-slate-800/50 p-16 text-center shadow-2xl">
                  <div className="max-w-md mx-auto">
                    <div className="w-20 h-20 bg-slate-800/50 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Award className="w-10 h-10 text-slate-600" />
                    </div>
                    <h3 className="text-2xl font-semibold text-white mb-4">No Scholarships Found</h3>
                    <p className="text-lg text-slate-400 mb-6">
                      No scholarships match your current criteria. Try adjusting your filters or check back later as we add more scholarships.
                    </p>
                    <div className="bg-slate-800/30 rounded-lg p-4 text-left">
                      <p className="text-sm text-slate-400 mb-2 font-semibold">Tips:</p>
                      <ul className="text-sm text-slate-500 space-y-1 list-disc list-inside">
                        <li>Lower your GPA or SAT score requirements</li>
                        <li>Select "Any" for major or demographic</li>
                        <li>Check if your state has specific programs</li>
                      </ul>
                    </div>
                  </div>
                </Card>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Scholarships;