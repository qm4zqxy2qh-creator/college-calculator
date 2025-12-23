import React, { useState } from 'react';
import { Award, ExternalLink } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { matchScholarships } from '../mock';

const Scholarships = () => {
  const [formData, setFormData] = useState({
    gpa: '',
    satScore: '',
    major: 'any',
    state: '',
    income: '',
    demographic: 'any'
  });

  const [matches, setMatches] = useState([]);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const results = matchScholarships(
      Number(formData.gpa),
      Number(formData.satScore),
      formData.major,
      formData.state,
      Number(formData.income),
      formData.demographic
    );
    setMatches(results);
    setSearched(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-emerald-500/10 rounded-xl flex items-center justify-center mx-auto mb-6">
              <Award className="w-8 h-8 text-emerald-400" />
            </div>
            <h1 className="text-5xl font-bold text-white mb-4">
              Scholarship Matcher
            </h1>
            <p className="text-xl text-slate-300">
              Find real, verified scholarships that match your profile
            </p>
          </div>

          {/* Search Form */}
          <Card className="bg-slate-900/50 border-slate-800 p-8 mb-8">
            <form onSubmit={handleSearch} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="gpa" className="text-slate-300">GPA (4.0 scale)</Label>
                  <Input
                    id="gpa"
                    type="number"
                    step="0.01"
                    min="0"
                    max="4.0"
                    placeholder="3.5"
                    value={formData.gpa}
                    onChange={(e) => setFormData({...formData, gpa: e.target.value})}
                    className="bg-slate-800 border-slate-700 text-white"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="income" className="text-slate-300">Annual Family Income ($)</Label>
                  <Input
                    id="income"
                    type="number"
                    placeholder="75000"
                    value={formData.income}
                    onChange={(e) => setFormData({...formData, income: e.target.value})}
                    className="bg-slate-800 border-slate-700 text-white"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="major" className="text-slate-300">Intended Major</Label>
                  <Select value={formData.major} onValueChange={(value) => setFormData({...formData, major: value})}>
                    <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                      <SelectValue placeholder="Any major" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-slate-700">
                      <SelectItem value="any" className="text-white">Any major</SelectItem>
                      <SelectItem value="Economics" className="text-white">Economics</SelectItem>
                      <SelectItem value="Finance" className="text-white">Finance</SelectItem>
                      <SelectItem value="Engineering" className="text-white">Engineering</SelectItem>
                      <SelectItem value="Business" className="text-white">Business</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="demographic" className="text-slate-300">Demographic Category</Label>
                  <Select value={formData.demographic} onValueChange={(value) => setFormData({...formData, demographic: value})}>
                    <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-slate-700">
                      <SelectItem value="any" className="text-white">Any</SelectItem>
                      <SelectItem value="urm" className="text-white">Underrepresented Minority</SelectItem>
                      <SelectItem value="low" className="text-white">Low Income</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-6 text-lg"
              >
                Find Matching Scholarships
              </Button>
            </form>
          </Card>

          {/* Results */}
          {searched && (
            <div>
              {matches.length > 0 ? (
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold text-white mb-6">
                    {matches.length} Scholarship{matches.length !== 1 ? 's' : ''} Found
                  </h2>
                  {matches.map((scholarship, index) => (
                    <Card key={index} className="bg-slate-900/50 border-slate-800 p-6">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-white mb-2">{scholarship.name}</h3>
                          <div className="space-y-1 text-sm text-slate-400 mb-4">
                            <p>Award Amount: <span className="text-emerald-400 font-semibold">${scholarship.a.toLocaleString()}</span></p>
                            <p>Minimum GPA: <span className="text-white">{scholarship.g}</span></p>
                            {scholarship.maxIncome && (
                              <p>Max Family Income: <span className="text-white">${scholarship.maxIncome.toLocaleString()}</span></p>
                            )}
                          </div>
                          <a 
                            href={scholarship.u} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
                          >
                            <span>Apply Now</span>
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="bg-slate-900/50 border-slate-800 p-12 text-center">
                  <p className="text-xl text-slate-400">
                    No scholarships match your current criteria. Try adjusting your filters or check back later.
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

export default Scholarships;