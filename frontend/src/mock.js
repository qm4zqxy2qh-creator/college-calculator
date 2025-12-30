// Mock data for frontend development
// Will be replaced with actual API calls later

// Major Categories for easier selection
export const majorCategories = {
  "Business & Economics": ["Economics", "Finance", "Business Administration", "Accounting", "Marketing", "Management", "Business Analytics", "International Business"],
  "STEM": ["Engineering", "Computer Science", "Mathematics", "Physics", "Chemistry", "Biology", "Data Science", "Statistics", "Applied Math"],
  "Health Sciences": ["Nursing", "Pre-Med", "Public Health", "Health Administration", "Pharmacy", "Neuroscience"],
  "Humanities": ["English", "History", "Philosophy", "Languages", "Classics", "Comparative Literature"],
  "Social Sciences": ["Political Science", "Psychology", "Sociology", "Anthropology", "Government", "International Relations"],
  "Arts & Media": ["Film", "Theatre", "Studio Art", "Music", "Media Studies", "Communications", "Journalism"],
  "Agriculture & Environment": ["Environmental Science", "Environmental Studies", "Agriculture", "Forestry", "Marine Biology", "Marine Science"],
  "Education": ["Education", "Teaching", "Early Childhood Education", "Special Education"],
  "Public Policy & Law": ["Public Policy", "Public Administration", "Pre-Law", "Criminal Justice", "Diplomacy"]
};

export const mockColleges = {
  // Ivy League & Elite Private
  "Harvard University": {
    t: 59000, h: 20000, m: 7500, f: 3000,
    a: 4,
    r: "Top 10",
    majors: ["Business & Economics", "Social Sciences", "STEM", "Humanities"]
  },
  "Stanford University": {
    t: 61000, h: 19500, m: 7600, f: 2900,
    a: 4,
    r: "Top 10",
    majors: ["Business & Economics", "STEM", "Social Sciences", "Arts & Media"]
  },
  "MIT": {
    t: 60000, h: 18500, m: 7300, f: 2800,
    a: 4,
    r: "Top 10",
    majors: ["STEM", "Business & Economics", "Social Sciences"]
  },
  "Yale University": {
    t: 60000, h: 19000, m: 7400, f: 2900,
    a: 5,
    r: "Top 10",
    majors: ["Economics", "Global Affairs", "Statistics"]
  },
  "Princeton University": {
    t: 58000, h: 18000, m: 7200, f: 2800,
    a: 4,
    r: "Top 10",
    majors: ["Economics", "Operations Research", "Public Policy"]
  },
  "Columbia University": {
    t: 65000, h: 21000, m: 7800, f: 3200,
    a: 4,
    r: "Top 10",
    majors: ["Economics", "Financial Economics", "Political Science"]
  },
  "University of Chicago": {
    t: 64000, h: 19000, m: 7600, f: 3000,
    a: 6,
    r: "Top 10",
    majors: ["Economics", "Business Economics", "Statistics"]
  },
  "Duke University": {
    t: 63000, h: 18500, m: 7500, f: 2900,
    a: 6,
    r: "Top 10",
    majors: ["Economics", "Finance", "Public Policy"]
  },
  "Northwestern University": {
    t: 62000, h: 18500, m: 7400, f: 2900,
    a: 7,
    r: "Top 10",
    majors: ["Economics", "Business Institutions", "Data Analytics"]
  },
  "UPenn": {
    t: 63000, h: 19500, m: 7600, f: 3000,
    a: 6,
    r: "Top 10",
    majors: ["Finance", "Economics", "Business Analytics"]
  },
  "Caltech": {
    t: 61000, h: 19000, m: 7400, f: 2900,
    a: 3,
    r: "Top 10",
    majors: ["Engineering", "Economics", "Applied Math", "Data Science"]
  },
  "Dartmouth College": {
    t: 62000, h: 18500, m: 7300, f: 2800,
    a: 6,
    r: "Top 10",
    majors: ["Economics", "Government", "Engineering"]
  },
  "Brown University": {
    t: 64000, h: 19500, m: 7500, f: 3000,
    a: 5,
    r: "Top 10",
    majors: ["Economics", "Applied Math", "Computer Science"]
  },
  "Cornell University": {
    t: 63000, h: 19000, m: 7400, f: 2900,
    a: 8,
    r: "Top 20",
    majors: ["Economics", "Business", "Engineering"]
  },

  // Top Private Universities
  "Rice University": {
    t: 56000, h: 17500, m: 7100, f: 2700,
    a: 9,
    r: "Top 20",
    majors: ["Economics", "Engineering", "Business"]
  },
  "Vanderbilt University": {
    t: 60000, h: 18500, m: 7300, f: 2900,
    a: 7,
    r: "Top 20",
    majors: ["Economics", "Finance", "Business"]
  },
  "Notre Dame": {
    t: 61000, h: 18000, m: 7200, f: 2800,
    a: 13,
    r: "Top 20",
    majors: ["Finance", "Economics", "Business"]
  },
  "Washington University St Louis": {
    t: 61000, h: 18500, m: 7300, f: 2900,
    a: 11,
    r: "Top 20",
    majors: ["Economics", "Business", "Finance"]
  },
  "Georgetown University": {
    t: 62000, h: 19500, m: 7500, f: 3000,
    a: 12,
    r: "Top 30",
    majors: ["Economics", "Finance", "Business"]
  },
  "NYU": {
    t: 60000, h: 22000, m: 8000, f: 3000,
    a: 13,
    r: "Top 30",
    majors: ["Finance", "Business", "Economics"]
  },
  "USC": {
    t: 64000, h: 21000, m: 7800, f: 3000,
    a: 12,
    r: "Top 30",
    majors: ["Finance", "Business Administration", "Economics"]
  },
  "Carnegie Mellon": {
    t: 62000, h: 19000, m: 7500, f: 2800,
    a: 11,
    r: "Top 30",
    majors: ["Economics", "Business Administration", "Statistics"]
  },
  "Emory University": {
    t: 58000, h: 17500, m: 7100, f: 2700,
    a: 11,
    r: "Top 30",
    majors: ["Economics", "Business", "Finance"]
  },
  "Wake Forest University": {
    t: 61000, h: 18500, m: 7300, f: 2900,
    a: 22,
    r: "Top 30",
    majors: ["Business", "Economics", "Finance"]
  },
  "University of Rochester": {
    t: 60000, h: 18000, m: 7200, f: 2800,
    a: 35,
    r: "Top 40",
    majors: ["Economics", "Business", "Finance"]
  },
  "Boston College": {
    t: 63000, h: 19000, m: 7400, f: 2900,
    a: 17,
    r: "Top 40",
    majors: ["Finance", "Economics", "Business"]
  },
  "Boston University": {
    t: 61000, h: 19000, m: 7400, f: 2900,
    a: 14,
    r: "Top 40",
    majors: ["Economics", "Business Administration", "Finance"]
  },
  "Tulane University": {
    t: 61000, h: 18500, m: 7300, f: 2900,
    a: 11,
    r: "Top 40",
    majors: ["Finance", "Economics", "Business"]
  },
  "University of Miami": {
    t: 56000, h: 17500, m: 7100, f: 2700,
    a: 19,
    r: "Top 40",
    majors: ["Finance", "Business", "Economics"]
  },
  "Case Western Reserve": {
    t: 58000, h: 17500, m: 7100, f: 2700,
    a: 27,
    r: "Top 40",
    majors: ["Engineering", "Business", "Economics"]
  },
  "Lehigh University": {
    t: 59000, h: 17500, m: 7100, f: 2700,
    a: 37,
    r: "Top 40",
    majors: ["Engineering", "Business", "Economics"]
  },
  "Northeastern University": {
    t: 58000, h: 18500, m: 7300, f: 2900,
    a: 18,
    r: "Top 40",
    majors: ["Business", "Engineering", "Economics"]
  },
  "Rensselaer Polytechnic": {
    t: 58000, h: 17500, m: 7100, f: 2700,
    a: 53,
    r: "Top 40",
    majors: ["Engineering", "Business", "Economics"]
  },
  "Syracuse University": {
    t: 56000, h: 17500, m: 7100, f: 2700,
    a: 52,
    r: "Top 40",
    majors: ["Business", "Economics", "Finance"]
  },
  "Fordham University": {
    t: 57000, h: 19000, m: 7400, f: 2900,
    a: 54,
    r: "Top 40",
    majors: ["Finance", "Business", "Economics"]
  },

  // UC System
  "UCLA": {
    t: 46000, h: 18000, m: 7200, f: 2500,
    a: 9,
    r: "Top 20",
    majors: ["Economics", "Business Economics", "Statistics"]
  },
  "UC Berkeley": {
    t: 47000, h: 18000, m: 7200, f: 2500,
    a: 11,
    r: "Top 20",
    majors: ["Economics", "Business Administration", "Data Science"]
  },
  "UC San Diego": {
    t: 46000, h: 17500, m: 7100, f: 2500,
    a: 24,
    r: "Top 40",
    majors: ["Economics", "Business", "Data Science"]
  },
  "UC Irvine": {
    t: 44000, h: 17000, m: 6900, f: 2400,
    a: 21,
    r: "Top 40",
    majors: ["Economics", "Business Administration", "Finance"]
  },
  "UC Davis": {
    t: 45000, h: 17500, m: 7000, f: 2500,
    a: 37,
    r: "Top 40",
    majors: ["Economics", "Business", "Finance"]
  },
  "UC Santa Barbara": {
    t: 45000, h: 17500, m: 7000, f: 2400,
    a: 26,
    r: "Top 40",
    majors: ["Economics", "Statistics", "Business"]
  },
  "UC Riverside": {
    t: 43000, h: 16500, m: 6800, f: 2300,
    a: 66,
    r: "Top 40",
    majors: ["Economics", "Business", "Finance"]
  },
  "UC Santa Cruz": {
    t: 44000, h: 17000, m: 6900, f: 2400,
    a: 47,
    r: "Top 40",
    majors: ["Economics", "Business", "Data Science"]
  },
  "UC Merced": {
    t: 43000, h: 16000, m: 6700, f: 2200,
    a: 89,
    r: "Top 40",
    majors: ["Economics", "Engineering", "Business"]
  },

  // Major State Flagships
  "University of Michigan": {
    t: 55000, h: 18000, m: 7000, f: 2500,
    a: 18,
    r: "Top 30",
    majors: ["Finance", "Business", "Economics"]
  },
  "University of Virginia": {
    t: 55000, h: 17000, m: 6900, f: 2500,
    a: 17,
    r: "Top 30",
    majors: ["Commerce", "Economics", "Finance"]
  },
  "UNC Chapel Hill": {
    t: 45000, h: 16000, m: 6800, f: 2300,
    a: 19,
    r: "Top 30",
    majors: ["Business Administration", "Economics", "Finance"]
  },
  "University of Florida": {
    t: 28000, h: 12000, m: 6000, f: 2000,
    a: 23,
    r: "Top 30",
    majors: ["Finance", "Business Administration", "Economics"]
  },
  "Georgia Tech": {
    t: 42000, h: 15000, m: 6600, f: 2200,
    a: 17,
    r: "Top 40",
    majors: ["Industrial Engineering", "Economics", "Analytics"]
  },
  "University of Texas Austin": {
    t: 42000, h: 14500, m: 6500, f: 2300,
    a: 29,
    r: "Top 40",
    majors: ["Economics", "Finance", "Business"]
  },
  "University of Wisconsin": {
    t: 43000, h: 15500, m: 6700, f: 2400,
    a: 49,
    r: "Top 40",
    majors: ["Economics", "Finance", "Business"]
  },
  "University of Illinois": {
    t: 44000, h: 16000, m: 6800, f: 2400,
    a: 45,
    r: "Top 40",
    majors: ["Economics", "Finance", "Business"]
  },
  "Penn State University": {
    t: 39000, h: 14500, m: 6500, f: 2300,
    a: 49,
    r: "Top 40",
    majors: ["Economics", "Finance", "Business"]
  },
  "Ohio State University": {
    t: 36000, h: 13500, m: 6300, f: 2200,
    a: 52,
    r: "Top 40",
    majors: ["Economics", "Finance", "Business"]
  },
  "Purdue University": {
    t: 41000, h: 15000, m: 6600, f: 2300,
    a: 49,
    r: "Top 40",
    majors: ["Economics", "Business", "Finance"]
  },
  "University of Washington": {
    t: 43000, h: 15500, m: 6700, f: 2400,
    a: 48,
    r: "Top 40",
    majors: ["Economics", "Business", "Finance"]
  },
  "University of Maryland": {
    t: 41000, h: 15000, m: 6600, f: 2400,
    a: 44,
    r: "Top 40",
    majors: ["Economics", "Business", "Finance"]
  },
  "University of Pittsburgh": {
    t: 38000, h: 14000, m: 6400, f: 2200,
    a: 49,
    r: "Top 40",
    majors: ["Economics", "Business", "Finance"]
  },
  "Indiana University": {
    t: 38000, h: 14500, m: 6500, f: 2300,
    a: 68,
    r: "Top 40",
    majors: ["Finance", "Business", "Economics"]
  },
  "University of Minnesota": {
    t: 42000, h: 15500, m: 6700, f: 2400,
    a: 75,
    r: "Top 40",
    majors: ["Economics", "Business", "Finance"]
  },
  "University of Georgia": {
    t: 33000, h: 13500, m: 6300, f: 2100,
    a: 42,
    r: "Top 40",
    majors: ["Economics", "Business", "Finance"]
  },
  "Clemson University": {
    t: 37000, h: 13500, m: 6300, f: 2200,
    a: 43,
    r: "Top 40",
    majors: ["Economics", "Business", "Engineering"]
  },
  "Virginia Tech": {
    t: 36000, h: 13000, m: 6200, f: 2100,
    a: 57,
    r: "Top 40",
    majors: ["Engineering", "Business", "Economics"]
  },
  "Texas A&M University": {
    t: 40000, h: 14000, m: 6400, f: 2200,
    a: 58,
    r: "Top 40",
    majors: ["Engineering", "Business", "Economics"]
  },
  "NC State University": {
    t: 34000, h: 13000, m: 6200, f: 2100,
    a: 47,
    r: "Top 40",
    majors: ["Engineering", "Business", "Economics"]
  },
  "University of South Carolina": {
    t: 35000, h: 13500, m: 6300, f: 2100,
    a: 64,
    r: "Top 40",
    majors: ["Business", "Economics", "Finance"]
  },

  // More State Universities
  "Florida State University": {
    t: 26000, h: 11500, m: 5900, f: 2000,
    a: 32,
    r: "Top 40",
    majors: ["Finance", "Business", "Economics"]
  },
  "Rutgers University": {
    t: 39000, h: 14500, m: 6500, f: 2300,
    a: 50,
    r: "Top 40",
    majors: ["Economics", "Business", "Finance"]
  },
  "University of Connecticut": {
    t: 40000, h: 14500, m: 6500, f: 2300,
    a: 55,
    r: "Top 40",
    majors: ["Economics", "Business", "Finance"]
  },
  "University of Delaware": {
    t: 38000, h: 14000, m: 6400, f: 2200,
    a: 66,
    r: "Top 40",
    majors: ["Economics", "Business", "Finance"]
  },
  "University of Massachusetts Amherst": {
    t: 37000, h: 14000, m: 6400, f: 2200,
    a: 64,
    r: "Top 40",
    majors: ["Economics", "Business", "Finance"]
  },
  "Arizona State University": {
    t: 32000, h: 13000, m: 6200, f: 2100,
    a: 88,
    r: "Top 40",
    majors: ["Business", "Economics", "Finance"]
  },
  "University of Arizona": {
    t: 34000, h: 13500, m: 6300, f: 2100,
    a: 87,
    r: "Top 40",
    majors: ["Economics", "Business", "Finance"]
  },
  "University of Colorado Boulder": {
    t: 39000, h: 15000, m: 6600, f: 2300,
    a: 79,
    r: "Top 40",
    majors: ["Economics", "Business", "Finance"]
  },
  "Colorado State University": {
    t: 33000, h: 13000, m: 6200, f: 2100,
    a: 91,
    r: "Top 40",
    majors: ["Business", "Economics", "Finance"]
  },
  "University of Oregon": {
    t: 39000, h: 14500, m: 6500, f: 2300,
    a: 86,
    r: "Top 40",
    majors: ["Economics", "Business", "Finance"]
  },
  "Oregon State University": {
    t: 33000, h: 13000, m: 6200, f: 2100,
    a: 93,
    r: "Top 40",
    majors: ["Business", "Engineering", "Economics"]
  },
  "Michigan State University": {
    t: 41000, h: 15000, m: 6600, f: 2300,
    a: 88,
    r: "Top 40",
    majors: ["Economics", "Business", "Finance"]
  },
  "Iowa State University": {
    t: 31000, h: 13000, m: 6200, f: 2100,
    a: 90,
    r: "Top 40",
    majors: ["Economics", "Business", "Finance"]
  },
  "University of Iowa": {
    t: 33000, h: 13000, m: 6200, f: 2100,
    a: 86,
    r: "Top 40",
    majors: ["Economics", "Business", "Finance"]
  },
  "University of Kansas": {
    t: 31000, h: 12500, m: 6100, f: 2000,
    a: 88,
    r: "Top 40",
    majors: ["Business", "Economics", "Finance"]
  },
  "Kansas State University": {
    t: 29000, h: 12000, m: 6000, f: 2000,
    a: 95,
    r: "Top 40",
    majors: ["Business", "Economics", "Engineering"]
  },
  "University of Nebraska": {
    t: 30000, h: 12500, m: 6100, f: 2000,
    a: 79,
    r: "Top 40",
    majors: ["Business", "Economics", "Finance"]
  },
  "University of Missouri": {
    t: 31000, h: 12500, m: 6100, f: 2000,
    a: 79,
    r: "Top 40",
    majors: ["Business", "Economics", "Finance"]
  },
  "University of Oklahoma": {
    t: 29000, h: 12000, m: 6000, f: 2000,
    a: 83,
    r: "Top 40",
    majors: ["Business", "Engineering", "Economics"]
  },
  "Oklahoma State University": {
    t: 27000, h: 11500, m: 5900, f: 2000,
    a: 70,
    r: "Top 40",
    majors: ["Business", "Engineering", "Economics"]
  },
  "University of Alabama": {
    t: 32000, h: 13000, m: 6200, f: 2100,
    a: 80,
    r: "Top 40",
    majors: ["Business", "Economics", "Finance"]
  },
  "Auburn University": {
    t: 32000, h: 13000, m: 6200, f: 2100,
    a: 71,
    r: "Top 40",
    majors: ["Engineering", "Business", "Economics"]
  },
  "University of Tennessee": {
    t: 33000, h: 13000, m: 6200, f: 2100,
    a: 68,
    r: "Top 40",
    majors: ["Business", "Economics", "Engineering"]
  },
  "University of Kentucky": {
    t: 32000, h: 13000, m: 6200, f: 2100,
    a: 95,
    r: "Top 40",
    majors: ["Business", "Economics", "Finance"]
  },
  "Louisiana State University": {
    t: 31000, h: 12500, m: 6100, f: 2000,
    a: 76,
    r: "Top 40",
    majors: ["Business", "Engineering", "Economics"]
  },
  "University of Arkansas": {
    t: 28000, h: 12000, m: 6000, f: 2000,
    a: 78,
    r: "Top 40",
    majors: ["Business", "Economics", "Finance"]
  },
  "Mississippi State University": {
    t: 26000, h: 11500, m: 5900, f: 2000,
    a: 75,
    r: "Top 40",
    majors: ["Business", "Engineering", "Economics"]
  },
  "University of Mississippi": {
    t: 27000, h: 11500, m: 5900, f: 2000,
    a: 88,
    r: "Top 40",
    majors: ["Business", "Economics", "Finance"]
  },
  "West Virginia University": {
    t: 27000, h: 11500, m: 5900, f: 2000,
    a: 84,
    r: "Top 40",
    majors: ["Business", "Engineering", "Economics"]
  },
  "University of Utah": {
    t: 31000, h: 12500, m: 6100, f: 2000,
    a: 62,
    r: "Top 40",
    majors: ["Business", "Engineering", "Economics"]
  },
  "Utah State University": {
    t: 26000, h: 11000, m: 5800, f: 1900,
    a: 90,
    r: "Top 40",
    majors: ["Business", "Engineering", "Economics"]
  },
  "University of Nevada Reno": {
    t: 28000, h: 12000, m: 6000, f: 2000,
    a: 86,
    r: "Top 40",
    majors: ["Business", "Economics", "Engineering"]
  },
  "University of New Mexico": {
    t: 27000, h: 11500, m: 5900, f: 2000,
    a: 96,
    r: "Top 40",
    majors: ["Business", "Economics", "Engineering"]
  },
  "University of Idaho": {
    t: 28000, h: 11500, m: 5900, f: 2000,
    a: 74,
    r: "Top 40",
    majors: ["Business", "Engineering", "Economics"]
  },
  "Washington State University": {
    t: 31000, h: 12500, m: 6100, f: 2000,
    a: 83,
    r: "Top 40",
    majors: ["Business", "Economics", "Engineering"]
  },
  "Boise State University": {
    t: 26000, h: 11000, m: 5800, f: 1900,
    a: 84,
    r: "Top 40",
    majors: ["Business", "Engineering", "Economics"]
  },
  "Montana State University": {
    t: 27000, h: 11000, m: 5800, f: 1900,
    a: 81,
    r: "Top 40",
    majors: ["Engineering", "Business", "Economics"]
  },
  "University of Montana": {
    t: 28000, h: 11500, m: 5900, f: 2000,
    a: 95,
    r: "Top 40",
    majors: ["Business", "Economics", "Finance"]
  },
  "University of Wyoming": {
    t: 25000, h: 10500, m: 5700, f: 1900,
    a: 96,
    r: "Top 40",
    majors: ["Business", "Engineering", "Economics"]
  },
  "University of North Dakota": {
    t: 26000, h: 11000, m: 5800, f: 1900,
    a: 88,
    r: "Top 40",
    majors: ["Business", "Engineering", "Economics"]
  },
  "South Dakota State University": {
    t: 25000, h: 10500, m: 5700, f: 1900,
    a: 92,
    r: "Top 40",
    majors: ["Engineering", "Business", "Economics"]
  },
  "University of South Dakota": {
    t: 24000, h: 10500, m: 5700, f: 1900,
    a: 99,
    r: "Top 40",
    majors: ["Business", "Economics", "Finance"]
  },

  // Regional State Universities
  "SUNY Buffalo": {
    t: 28000, h: 12500, m: 6100, f: 2000,
    a: 68,
    r: "Top 40",
    majors: ["Business", "Engineering", "Economics"]
  },
  "SUNY Stony Brook": {
    t: 28000, h: 12500, m: 6100, f: 2000,
    a: 49,
    r: "Top 40",
    majors: ["Economics", "Business", "Engineering"]
  },
  "SUNY Binghamton": {
    t: 28000, h: 12500, m: 6100, f: 2000,
    a: 42,
    r: "Top 40",
    majors: ["Economics", "Business", "Finance"]
  },
  "Cal State Long Beach": {
    t: 21000, h: 11000, m: 5800, f: 1800,
    a: 41,
    r: "Top 40",
    majors: ["Business", "Economics", "Finance"]
  },
  "San Diego State": {
    t: 22000, h: 11500, m: 5900, f: 1900,
    a: 38,
    r: "Top 40",
    majors: ["Business", "Economics", "Finance"]
  },
  "Cal State Fullerton": {
    t: 20000, h: 10500, m: 5700, f: 1800,
    a: 67,
    r: "Top 40",
    majors: ["Business", "Economics", "Finance"]
  },
  "San Jose State": {
    t: 21000, h: 11000, m: 5800, f: 1800,
    a: 71,
    r: "Top 40",
    majors: ["Engineering", "Business", "Economics"]
  },
  "Cal Poly San Luis Obispo": {
    t: 22000, h: 11500, m: 5900, f: 1900,
    a: 30,
    r: "Top 40",
    majors: ["Engineering", "Business", "Economics"]
  },
  "University of Central Florida": {
    t: 27000, h: 11500, m: 5900, f: 2000,
    a: 41,
    r: "Top 40",
    majors: ["Business", "Engineering", "Economics"]
  },
  "Florida International": {
    t: 26000, h: 11500, m: 5900, f: 2000,
    a: 64,
    r: "Top 40",
    majors: ["Business", "Economics", "Finance"]
  },
  "University of South Florida": {
    t: 27000, h: 11500, m: 5900, f: 2000,
    a: 44,
    r: "Top 40",
    majors: ["Business", "Engineering", "Economics"]
  },
  "University of North Texas": {
    t: 28000, h: 12000, m: 6000, f: 2000,
    a: 79,
    r: "Top 40",
    majors: ["Business", "Economics", "Finance"]
  },
  "Texas Tech University": {
    t: 29000, h: 12000, m: 6000, f: 2000,
    a: 69,
    r: "Top 40",
    majors: ["Engineering", "Business", "Economics"]
  },
  "University of Houston": {
    t: 30000, h: 12500, m: 6100, f: 2000,
    a: 66,
    r: "Top 40",
    majors: ["Business", "Engineering", "Economics"]
  },
  "Georgia State University": {
    t: 30000, h: 12500, m: 6100, f: 2000,
    a: 67,
    r: "Top 40",
    majors: ["Business", "Economics", "Finance"]
  },
  "University of Louisville": {
    t: 29000, h: 12000, m: 6000, f: 2000,
    a: 82,
    r: "Top 40",
    majors: ["Business", "Engineering", "Economics"]
  },
  "University of Cincinnati": {
    t: 30000, h: 12500, m: 6100, f: 2000,
    a: 86,
    r: "Top 40",
    majors: ["Engineering", "Business", "Economics"]
  },
  "University of Akron": {
    t: 27000, h: 11500, m: 5900, f: 2000,
    a: 96,
    r: "Top 40",
    majors: ["Engineering", "Business", "Economics"]
  },
  "Wayne State University": {
    t: 28000, h: 12000, m: 6000, f: 2000,
    a: 75,
    r: "Top 40",
    majors: ["Business", "Engineering", "Economics"]
  },
  "Temple University": {
    t: 33000, h: 13000, m: 6200, f: 2100,
    a: 80,
    r: "Top 40",
    majors: ["Business", "Economics", "Finance"]
  },
  "Drexel University": {
    t: 57000, h: 17500, m: 7100, f: 2700,
    a: 80,
    r: "Top 40",
    majors: ["Engineering", "Business", "Economics"]
  },

  // Additional 100 Colleges
  "Villanova University": {
    t: 59000, h: 17500, m: 7100, f: 2700,
    a: 23,
    r: "Top 40",
    majors: ["Business", "Economics", "Finance"]
  },
  "Pepperdine University": {
    t: 60000, h: 18000, m: 7200, f: 2800,
    a: 32,
    r: "Top 40",
    majors: ["Business", "Economics", "Finance"]
  },
  "Santa Clara University": {
    t: 56000, h: 17500, m: 7100, f: 2700,
    a: 49,
    r: "Top 40",
    majors: ["Business", "Engineering", "Economics"]
  },
  "Loyola Marymount": {
    t: 54000, h: 17000, m: 6900, f: 2600,
    a: 47,
    r: "Top 40",
    majors: ["Business", "Economics", "Finance"]
  },
  "University of San Diego": {
    t: 55000, h: 17500, m: 7100, f: 2700,
    a: 53,
    r: "Top 40",
    majors: ["Business", "Economics", "Finance"]
  },
  "Chapman University": {
    t: 58000, h: 17500, m: 7100, f: 2700,
    a: 54,
    r: "Top 40",
    majors: ["Business", "Film", "Economics"]
  },
  "Gonzaga University": {
    t: 48000, h: 15500, m: 6700, f: 2400,
    a: 70,
    r: "Top 40",
    majors: ["Business", "Engineering", "Economics"]
  },
  "University of San Francisco": {
    t: 52000, h: 17000, m: 6900, f: 2600,
    a: 71,
    r: "Top 40",
    majors: ["Business", "Economics", "Nursing"]
  },
  "Seattle University": {
    t: 49000, h: 16000, m: 6800, f: 2500,
    a: 82,
    r: "Top 40",
    majors: ["Business", "Nursing", "Engineering"]
  },
  "University of Portland": {
    t: 50000, h: 16000, m: 6800, f: 2500,
    a: 78,
    r: "Top 40",
    majors: ["Engineering", "Business", "Nursing"]
  },
  "Marquette University": {
    t: 46000, h: 15500, m: 6700, f: 2400,
    a: 82,
    r: "Top 40",
    majors: ["Business", "Engineering", "Health Sciences"]
  },
  "DePaul University": {
    t: 43000, h: 15000, m: 6600, f: 2300,
    a: 68,
    r: "Top 40",
    majors: ["Business", "Computer Science", "Economics"]
  },
  "Loyola University Chicago": {
    t: 47000, h: 15500, m: 6700, f: 2400,
    a: 79,
    r: "Top 40",
    majors: ["Business", "Nursing", "Psychology"]
  },
  "Xavier University": {
    t: 43000, h: 14500, m: 6500, f: 2300,
    a: 84,
    r: "Top 40",
    majors: ["Business", "Nursing", "Education"]
  },
  "Creighton University": {
    t: 44000, h: 14500, m: 6500, f: 2300,
    a: 76,
    r: "Top 40",
    majors: ["Business", "Health Sciences", "Nursing"]
  },
  "Butler University": {
    t: 45000, h: 15000, m: 6600, f: 2400,
    a: 75,
    r: "Top 40",
    majors: ["Business", "Pharmacy", "Education"]
  },
  "Providence College": {
    t: 56000, h: 17000, m: 6900, f: 2600,
    a: 51,
    r: "Top 40",
    majors: ["Business", "Economics", "Education"]
  },
  "Fairfield University": {
    t: 52000, h: 16500, m: 6800, f: 2500,
    a: 58,
    r: "Top 40",
    majors: ["Business", "Nursing", "Engineering"]
  },
  "University of Dayton": {
    t: 45000, h: 15000, m: 6600, f: 2400,
    a: 72,
    r: "Top 40",
    majors: ["Engineering", "Business", "Education"]
  },
  "St. Louis University": {
    t: 48000, h: 15500, m: 6700, f: 2400,
    a: 85,
    r: "Top 40",
    majors: ["Business", "Health Sciences", "Engineering"]
  },
  "University of Denver": {
    t: 54000, h: 16500, m: 6800, f: 2500,
    a: 59,
    r: "Top 40",
    majors: ["Business", "Engineering", "International Studies"]
  },
  "SMU": {
    t: 60000, h: 18000, m: 7200, f: 2800,
    a: 52,
    r: "Top 40",
    majors: ["Business", "Engineering", "Arts"]
  },
  "TCU": {
    t: 52000, h: 16500, m: 6800, f: 2500,
    a: 47,
    r: "Top 40",
    majors: ["Business", "Nursing", "Communication"]
  },
  "Baylor University": {
    t: 50000, h: 16000, m: 6800, f: 2500,
    a: 46,
    r: "Top 40",
    majors: ["Business", "Engineering", "Pre-Med"]
  },
  "American University": {
    t: 52000, h: 17000, m: 6900, f: 2600,
    a: 64,
    r: "Top 40",
    majors: ["International Relations", "Political Science", "Business"]
  },
  "George Washington University": {
    t: 59000, h: 18500, m: 7300, f: 2900,
    a: 43,
    r: "Top 40",
    majors: ["International Affairs", "Business", "Political Science"]
  },
  "Hofstra University": {
    t: 49000, h: 16000, m: 6800, f: 2500,
    a: 69,
    r: "Top 40",
    majors: ["Business", "Communications", "Education"]
  },
  "Pace University": {
    t: 47000, h: 17000, m: 6900, f: 2600,
    a: 76,
    r: "Top 40",
    majors: ["Business", "Computer Science", "Nursing"]
  },
  "Ithaca College": {
    t: 48000, h: 16000, m: 6800, f: 2500,
    a: 75,
    r: "Top 40",
    majors: ["Communications", "Business", "Music"]
  },
  "Quinnipiac University": {
    t: 50000, h: 16000, m: 6800, f: 2500,
    a: 73,
    r: "Top 40",
    majors: ["Health Sciences", "Business", "Communications"]
  },
  "Elon University": {
    t: 38000, h: 14000, m: 6400, f: 2200,
    a: 78,
    r: "Top 40",
    majors: ["Business", "Communications", "Education"]
  },
  "High Point University": {
    t: 39000, h: 14500, m: 6500, f: 2300,
    a: 77,
    r: "Top 40",
    majors: ["Business", "Communications", "Education"]
  },
  "Belmont University": {
    t: 38000, h: 14000, m: 6400, f: 2200,
    a: 82,
    r: "Top 40",
    majors: ["Music Business", "Business", "Nursing"]
  },
  "Samford University": {
    t: 35000, h: 13500, m: 6300, f: 2100,
    a: 83,
    r: "Top 40",
    majors: ["Business", "Nursing", "Pharmacy"]
  },
  "Furman University": {
    t: 53000, h: 16500, m: 6800, f: 2500,
    a: 64,
    r: "Top 40",
    majors: ["Business", "Political Science", "Health Sciences"]
  },
  "Rhodes College": {
    t: 50000, h: 16000, m: 6800, f: 2500,
    a: 54,
    r: "Top 40",
    majors: ["Business", "International Studies", "Biology"]
  },
  "College of Charleston": {
    t: 29000, h: 12500, m: 6100, f: 2000,
    a: 76,
    r: "Top 40",
    majors: ["Business", "Marine Biology", "Education"]
  },
  "James Madison University": {
    t: 30000, h: 12500, m: 6100, f: 2000,
    a: 71,
    r: "Top 40",
    majors: ["Business", "Engineering", "Education"]
  },
  "College of William & Mary": {
    t: 48000, h: 16000, m: 6800, f: 2500,
    a: 37,
    r: "Top 40",
    majors: ["Business", "Government", "Economics"]
  },
  "Miami University Ohio": {
    t: 37000, h: 14000, m: 6400, f: 2200,
    a: 88,
    r: "Top 40",
    majors: ["Business", "Engineering", "Education"]
  },
  "University of Vermont": {
    t: 45000, h: 15500, m: 6700, f: 2400,
    a: 60,
    r: "Top 40",
    majors: ["Business", "Environmental Studies", "Engineering"]
  },
  "University of New Hampshire": {
    t: 35000, h: 13500, m: 6300, f: 2100,
    a: 87,
    r: "Top 40",
    majors: ["Business", "Engineering", "Marine Science"]
  },
  "University of Rhode Island": {
    t: 33000, h: 13000, m: 6200, f: 2100,
    a: 76,
    r: "Top 40",
    majors: ["Business", "Pharmacy", "Engineering"]
  },
  "University of Maine": {
    t: 32000, h: 12500, m: 6100, f: 2000,
    a: 94,
    r: "Top 40",
    majors: ["Engineering", "Business", "Marine Science"]
  },
  "Clemson University": {
    t: 37000, h: 13500, m: 6300, f: 2200,
    a: 43,
    r: "Top 40",
    majors: ["Engineering", "Business", "Agriculture"]
  },
  "University of Alabama Birmingham": {
    t: 30000, h: 12500, m: 6100, f: 2000,
    a: 87,
    r: "Top 40",
    majors: ["Health Sciences", "Business", "Engineering"]
  },
  "University of Memphis": {
    t: 28000, h: 12000, m: 6000, f: 2000,
    a: 95,
    r: "Top 40",
    majors: ["Business", "Engineering", "Education"]
  },
  "East Carolina University": {
    t: 27000, h: 11500, m: 5900, f: 2000,
    a: 93,
    r: "Top 40",
    majors: ["Business", "Health Sciences", "Education"]
  },
  "Old Dominion University": {
    t: 31000, h: 12500, m: 6100, f: 2000,
    a: 96,
    r: "Top 40",
    majors: ["Engineering", "Business", "Education"]
  },
  "George Mason University": {
    t: 35000, h: 13500, m: 6300, f: 2100,
    a: 90,
    r: "Top 40",
    majors: ["Business", "Engineering", "Public Policy"]
  },
  "VCU": {
    t: 33000, h: 13000, m: 6200, f: 2100,
    a: 91,
    r: "Top 40",
    majors: ["Arts", "Business", "Health Sciences"]
  },
  "Towson University": {
    t: 29000, h: 12000, m: 6000, f: 2000,
    a: 79,
    r: "Top 40",
    majors: ["Business", "Education", "Health Sciences"]
  },
  "University of Maryland Baltimore County": {
    t: 31000, h: 12500, m: 6100, f: 2000,
    a: 61,
    r: "Top 40",
    majors: ["Engineering", "Computer Science", "Biology"]
  },
  "Rowan University": {
    t: 30000, h: 12500, m: 6100, f: 2000,
    a: 77,
    r: "Top 40",
    majors: ["Engineering", "Business", "Education"]
  },
  "Montclair State": {
    t: 29000, h: 12000, m: 6000, f: 2000,
    a: 75,
    r: "Top 40",
    majors: ["Business", "Education", "Arts"]
  },
  "Seton Hall University": {
    t: 45000, h: 15000, m: 6600, f: 2400,
    a: 75,
    r: "Top 40",
    majors: ["Business", "Nursing", "Diplomacy"]
  },
  "Stevens Institute of Technology": {
    t: 56000, h: 17500, m: 7100, f: 2700,
    a: 46,
    r: "Top 40",
    majors: ["Engineering", "Computer Science", "Business"]
  },
  "Worcester Polytechnic": {
    t: 54000, h: 17000, m: 6900, f: 2600,
    a: 57,
    r: "Top 40",
    majors: ["Engineering", "Computer Science", "Business"]
  },
  "Rochester Institute of Technology": {
    t: 51000, h: 16500, m: 6800, f: 2500,
    a: 67,
    r: "Top 40",
    majors: ["Engineering", "Computer Science", "Business"]
  },
  "Clarkson University": {
    t: 52000, h: 16000, m: 6800, f: 2500,
    a: 78,
    r: "Top 40",
    majors: ["Engineering", "Business", "Health Sciences"]
  },
  "Union College": {
    t: 58000, h: 17500, m: 7100, f: 2700,
    a: 46,
    r: "Top 40",
    majors: ["Engineering", "Economics", "Political Science"]
  },
  "Trinity College": {
    t: 60000, h: 18000, m: 7200, f: 2800,
    a: 36,
    r: "Top 40",
    majors: ["Economics", "Political Science", "Neuroscience"]
  },
  "Connecticut College": {
    t: 58000, h: 17500, m: 7100, f: 2700,
    a: 40,
    r: "Top 40",
    majors: ["Economics", "Government", "Psychology"]
  },
  "Lafayette College": {
    t: 56000, h: 17000, m: 6900, f: 2600,
    a: 31,
    r: "Top 40",
    majors: ["Engineering", "Economics", "Government"]
  },
  "Bucknell University": {
    t: 58000, h: 17500, m: 7100, f: 2700,
    a: 35,
    r: "Top 40",
    majors: ["Engineering", "Business", "Economics"]
  },
  "Colgate University": {
    t: 60000, h: 18000, m: 7200, f: 2800,
    a: 17,
    r: "Top 40",
    majors: ["Economics", "Political Science", "Biology"]
  },
  "Hamilton College": {
    t: 59000, h: 17500, m: 7100, f: 2700,
    a: 16,
    r: "Top 40",
    majors: ["Economics", "Government", "Mathematics"]
  },
  "Colby College": {
    t: 60000, h: 18000, m: 7200, f: 2800,
    a: 10,
    r: "Top 40",
    majors: ["Economics", "Government", "Environmental Science"]
  },
  "Bates College": {
    t: 58000, h: 17500, m: 7100, f: 2700,
    a: 14,
    r: "Top 40",
    majors: ["Economics", "Politics", "Psychology"]
  },
  "Bowdoin College": {
    t: 59000, h: 18000, m: 7200, f: 2800,
    a: 9,
    r: "Top 40",
    majors: ["Economics", "Government", "Neuroscience"]
  },
  "Middlebury College": {
    t: 60000, h: 18000, m: 7200, f: 2800,
    a: 13,
    r: "Top 40",
    majors: ["Economics", "International Studies", "Environmental Studies"]
  },
  "Williams College": {
    t: 60000, h: 18000, m: 7200, f: 2800,
    a: 13,
    r: "Top 10",
    majors: ["Economics", "Political Science", "Mathematics"]
  },
  "Amherst College": {
    t: 60000, h: 18000, m: 7200, f: 2800,
    a: 9,
    r: "Top 10",
    majors: ["Economics", "Political Science", "English"]
  },
  "Swarthmore College": {
    t: 56000, h: 17000, m: 6900, f: 2600,
    a: 9,
    r: "Top 10",
    majors: ["Economics", "Engineering", "Political Science"]
  },
  "Haverford College": {
    t: 58000, h: 17500, m: 7100, f: 2700,
    a: 18,
    r: "Top 40",
    majors: ["Economics", "Political Science", "Biology"]
  },
  "Bryn Mawr College": {
    t: 54000, h: 17000, m: 6900, f: 2600,
    a: 38,
    r: "Top 40",
    majors: ["Economics", "Political Science", "Biology"]
  },
  "Barnard College": {
    t: 59000, h: 18500, m: 7300, f: 2900,
    a: 11,
    r: "Top 40",
    majors: ["Economics", "Political Science", "English"]
  },
  "Mount Holyoke College": {
    t: 52000, h: 16500, m: 6800, f: 2500,
    a: 52,
    r: "Top 40",
    majors: ["Economics", "International Relations", "Biology"]
  },
  "Smith College": {
    t: 54000, h: 17000, m: 6900, f: 2600,
    a: 32,
    r: "Top 40",
    majors: ["Economics", "Government", "Engineering"]
  },
  "Wellesley College": {
    t: 58000, h: 17500, m: 7100, f: 2700,
    a: 20,
    r: "Top 40",
    majors: ["Economics", "Political Science", "Neuroscience"]
  },
  "Vassar College": {
    t: 59000, h: 18000, m: 7200, f: 2800,
    a: 24,
    r: "Top 40",
    majors: ["Economics", "Political Science", "Drama"]
  },
  "Wesleyan University": {
    t: 58000, h: 17500, m: 7100, f: 2700,
    a: 21,
    r: "Top 40",
    majors: ["Economics", "Government", "Film"]
  },
  "Oberlin College": {
    t: 57000, h: 17000, m: 6900, f: 2600,
    a: 35,
    r: "Top 40",
    majors: ["Economics", "Politics", "Music"]
  },
  "Kenyon College": {
    t: 58000, h: 17500, m: 7100, f: 2700,
    a: 34,
    r: "Top 40",
    majors: ["Economics", "Political Science", "English"]
  },
  "Denison University": {
    t: 54000, h: 16500, m: 6800, f: 2500,
    a: 32,
    r: "Top 40",
    majors: ["Economics", "Political Science", "Biology"]
  },
  "College of Wooster": {
    t: 51000, h: 16000, m: 6800, f: 2500,
    a: 56,
    r: "Top 40",
    majors: ["Economics", "Political Science", "Chemistry"]
  },
  "Dickinson College": {
    t: 56000, h: 17000, m: 6900, f: 2600,
    a: 48,
    r: "Top 40",
    majors: ["International Business", "Political Science", "Environmental Science"]
  },
  "Franklin & Marshall": {
    t: 59000, h: 17500, m: 7100, f: 2700,
    a: 36,
    r: "Top 40",
    majors: ["Business", "Government", "Biology"]
  },
  "Gettysburg College": {
    t: 57000, h: 17000, m: 6900, f: 2600,
    a: 48,
    r: "Top 40",
    majors: ["Business", "Political Science", "Biology"]
  },
  "Muhlenberg College": {
    t: 53000, h: 16500, m: 6800, f: 2500,
    a: 66,
    r: "Top 40",
    majors: ["Business", "Biology", "Theatre"]
  },
  "Skidmore College": {
    t: 57000, h: 17500, m: 7100, f: 2700,
    a: 31,
    r: "Top 40",
    majors: ["Business", "Studio Art", "Psychology"]
  },
  "Bard College": {
    t: 56000, h: 17000, m: 6900, f: 2600,
    a: 60,
    r: "Top 40",
    majors: ["Economics", "Political Studies", "Film"]
  },
  "Sarah Lawrence College": {
    t: 57000, h: 18000, m: 7200, f: 2800,
    a: 56,
    r: "Top 40",
    majors: ["Writing", "Theatre", "Psychology"]
  },
  "Macalester College": {
    t: 58000, h: 17500, m: 7100, f: 2700,
    a: 31,
    r: "Top 40",
    majors: ["Economics", "International Studies", "Political Science"]
  },
  "Carleton College": {
    t: 58000, h: 17500, m: 7100, f: 2700,
    a: 20,
    r: "Top 40",
    majors: ["Economics", "Political Science", "Computer Science"]
  },
  "Grinnell College": {
    t: 56000, h: 17000, m: 6900, f: 2600,
    a: 11,
    r: "Top 40",
    majors: ["Economics", "Political Science", "Biology"]
  },
  "Pomona College": {
    t: 56000, h: 17500, m: 7100, f: 2700,
    a: 9,
    r: "Top 10",
    majors: ["Economics", "Public Policy", "Neuroscience"]
  },
  "Claremont McKenna": {
    t: 58000, h: 17500, m: 7100, f: 2700,
    a: 13,
    r: "Top 40",
    majors: ["Economics", "Government", "International Relations"]
  },
  "Harvey Mudd College": {
    t: 60000, h: 18000, m: 7200, f: 2800,
    a: 18,
    r: "Top 40",
    majors: ["Engineering", "Computer Science", "Mathematics"]
  },
  "Pitzer College": {
    t: 56000, h: 17000, m: 6900, f: 2600,
    a: 18,
    r: "Top 40",
    majors: ["Environmental Analysis", "Psychology", "Sociology"]
  },
  "Scripps College": {
    t: 56000, h: 17500, m: 7100, f: 2700,
    a: 30,
    r: "Top 40",
    majors: ["Economics", "Psychology", "Politics"]
  },
  
  // Additional Colleges - Batch 2
  "University of Hawaii Manoa": {
    t: 32000, h: 13000, m: 6200, f: 2100,
    a: 58,
    r: "Top 40",
    majors: ["Business & Economics", "STEM", "Arts & Media"]
  },
  "University of Alaska Fairbanks": {
    t: 26000, h: 11000, m: 5800, f: 1900,
    a: 75,
    r: "Top 40",
    majors: ["STEM", "Agriculture & Environment", "Business & Economics"]
  },
  "Northern Arizona University": {
    t: 28000, h: 12000, m: 6000, f: 2000,
    a: 87,
    r: "Top 40",
    majors: ["Business & Economics", "Education", "Health Sciences"]
  },
  "New Mexico State University": {
    t: 26000, h: 11500, m: 5900, f: 2000,
    a: 68,
    r: "Top 40",
    majors: ["Agriculture & Environment", "STEM", "Business & Economics"]
  },
  "University of Nevada Las Vegas": {
    t: 29000, h: 12500, m: 6100, f: 2000,
    a: 84,
    r: "Top 40",
    majors: ["Business & Economics", "Arts & Media", "Health Sciences"]
  },
  "Weber State University": {
    t: 22000, h: 10500, m: 5700, f: 1800,
    a: 100,
    r: "Top 40",
    majors: ["Business & Economics", "Health Sciences", "Education"]
  },
  "Brigham Young University": {
    t: 12000, h: 9500, m: 5200, f: 1600,
    a: 53,
    r: "Top 40",
    majors: ["Business & Economics", "STEM", "Humanities"]
  },
  "Grand Canyon University": {
    t: 35000, h: 13500, m: 6300, f: 2100,
    a: 100,
    r: "Top 40",
    majors: ["Business & Economics", "Education", "Health Sciences"]
  },
  "Liberty University": {
    t: 36000, h: 13500, m: 6300, f: 2100,
    a: 50,
    r: "Top 40",
    majors: ["Business & Economics", "Education", "Health Sciences"]
  },
  "Regent University": {
    t: 32000, h: 12500, m: 6100, f: 2000,
    a: 94,
    r: "Top 40",
    majors: ["Business & Economics", "Public Policy & Law", "Education"]
  },
  "University of Tulsa": {
    t: 46000, h: 15500, m: 6700, f: 2400,
    a: 71,
    r: "Top 40",
    majors: ["STEM", "Business & Economics", "Arts & Media"]
  },
  "Oral Roberts University": {
    t: 34000, h: 13000, m: 6200, f: 2100,
    a: 72,
    r: "Top 40",
    majors: ["Business & Economics", "Education", "Health Sciences"]
  },
  "Wichita State University": {
    t: 24000, h: 11000, m: 5800, f: 1900,
    a: 96,
    r: "Top 40",
    majors: ["STEM", "Business & Economics", "Health Sciences"]
  },
  "Washburn University": {
    t: 22000, h: 10500, m: 5700, f: 1800,
    a: 99,
    r: "Top 40",
    majors: ["Business & Economics", "Public Policy & Law", "Health Sciences"]
  },
  "University of Nebraska Omaha": {
    t: 25000, h: 11000, m: 5800, f: 1900,
    a: 86,
    r: "Top 40",
    majors: ["Business & Economics", "STEM", "Education"]
  },
  "Truman State University": {
    t: 24000, h: 10500, m: 5700, f: 1800,
    a: 61,
    r: "Top 40",
    majors: ["Business & Economics", "Humanities", "Health Sciences"]
  },
  "Missouri State University": {
    t: 24000, h: 11000, m: 5800, f: 1900,
    a: 83,
    r: "Top 40",
    majors: ["Business & Economics", "Education", "Health Sciences"]
  },
  "Southeast Missouri State": {
    t: 23000, h: 10500, m: 5700, f: 1800,
    a: 87,
    r: "Top 40",
    majors: ["Business & Economics", "Education", "STEM"]
  },
  "Southern Illinois University": {
    t: 27000, h: 11500, m: 5900, f: 2000,
    a: 83,
    r: "Top 40",
    majors: ["Business & Economics", "STEM", "Arts & Media"]
  },
  "Northern Illinois University": {
    t: 26000, h: 11500, m: 5900, f: 2000,
    a: 56,
    r: "Top 40",
    majors: ["Business & Economics", "STEM", "Education"]
  },
  "Western Illinois University": {
    t: 24000, h: 10500, m: 5700, f: 1800,
    a: 56,
    r: "Top 40",
    majors: ["Business & Economics", "Education", "Social Sciences"]
  },
  "Ball State University": {
    t: 28000, h: 12000, m: 6000, f: 2000,
    a: 65,
    r: "Top 40",
    majors: ["Business & Economics", "Arts & Media", "Education"]
  },
  "Valparaiso University": {
    t: 44000, h: 15000, m: 6600, f: 2400,
    a: 91,
    r: "Top 40",
    majors: ["STEM", "Business & Economics", "Humanities"]
  },
  "University of Evansville": {
    t: 42000, h: 14500, m: 6500, f: 2300,
    a: 66,
    r: "Top 40",
    majors: ["Business & Economics", "STEM", "Health Sciences"]
  },
  "Bradley University": {
    t: 38000, h: 14000, m: 6400, f: 2200,
    a: 68,
    r: "Top 40",
    majors: ["STEM", "Business & Economics", "Health Sciences"]
  },
  "Illinois State University": {
    t: 28000, h: 12000, m: 6000, f: 2000,
    a: 85,
    r: "Top 40",
    majors: ["Education", "Business & Economics", "STEM"]
  },
  "Eastern Illinois University": {
    t: 24000, h: 10500, m: 5700, f: 1800,
    a: 56,
    r: "Top 40",
    majors: ["Education", "Business & Economics", "Arts & Media"]
  },
  "Western Michigan University": {
    t: 29000, h: 12000, m: 6000, f: 2000,
    a: 78,
    r: "Top 40",
    majors: ["Business & Economics", "STEM", "Aviation"]
  },
  "Central Michigan University": {
    t: 27000, h: 11500, m: 5900, f: 2000,
    a: 70,
    r: "Top 40",
    majors: ["Business & Economics", "Education", "Health Sciences"]
  },
  "Eastern Michigan University": {
    t: 26000, h: 11500, m: 5900, f: 2000,
    a: 79,
    r: "Top 40",
    majors: ["Business & Economics", "Education", "STEM"]
  },
  "Grand Valley State University": {
    t: 27000, h: 11500, m: 5900, f: 2000,
    a: 81,
    r: "Top 40",
    majors: ["Business & Economics", "Health Sciences", "STEM"]
  },
  "University of Toledo": {
    t: 27000, h: 11500, m: 5900, f: 2000,
    a: 95,
    r: "Top 40",
    majors: ["STEM", "Business & Economics", "Health Sciences"]
  },
  "Bowling Green State University": {
    t: 28000, h: 12000, m: 6000, f: 2000,
    a: 79,
    r: "Top 40",
    majors: ["Business & Economics", "Arts & Media", "Education"]
  },
  "Kent State University": {
    t: 28000, h: 12000, m: 6000, f: 2000,
    a: 85,
    r: "Top 40",
    majors: ["Business & Economics", "Arts & Media", "STEM"]
  },
  "Youngstown State University": {
    t: 23000, h: 10500, m: 5700, f: 1800,
    a: 68,
    r: "Top 40",
    majors: ["STEM", "Business & Economics", "Health Sciences"]
  },
  "Cleveland State University": {
    t: 26000, h: 11500, m: 5900, f: 2000,
    a: 87,
    r: "Top 40",
    majors: ["Business & Economics", "STEM", "Public Policy & Law"]
  },
  "Wright State University": {
    t: 25000, h: 11000, m: 5800, f: 1900,
    a: 95,
    r: "Top 40",
    majors: ["STEM", "Business & Economics", "Health Sciences"]
  },
  "Marshall University": {
    t: 24000, h: 10500, m: 5700, f: 1800,
    a: 77,
    r: "Top 40",
    majors: ["Business & Economics", "Health Sciences", "STEM"]
  },
  "Duquesne University": {
    t: 44000, h: 14500, m: 6500, f: 2300,
    a: 74,
    r: "Top 40",
    majors: ["Business & Economics", "Health Sciences", "Education"]
  },
  "Robert Morris University": {
    t: 34000, h: 13000, m: 6200, f: 2100,
    a: 85,
    r: "Top 40",
    majors: ["Business & Economics", "STEM", "Health Sciences"]
  },
  "Point Park University": {
    t: 36000, h: 13500, m: 6300, f: 2100,
    a: 67,
    r: "Top 40",
    majors: ["Arts & Media", "Business & Economics", "STEM"]
  },
  "La Salle University": {
    t: 46000, h: 15500, m: 6700, f: 2400,
    a: 81,
    r: "Top 40",
    majors: ["Business & Economics", "Health Sciences", "Education"]
  },
  "Saint Joseph's University": {
    t: 48000, h: 16000, m: 6800, f: 2500,
    a: 82,
    r: "Top 40",
    majors: ["Business & Economics", "Health Sciences", "Arts & Media"]
  },
  "Widener University": {
    t: 50000, h: 16000, m: 6800, f: 2500,
    a: 72,
    r: "Top 40",
    majors: ["STEM", "Business & Economics", "Health Sciences"]
  },
  "Rider University": {
    t: 46000, h: 15500, m: 6700, f: 2400,
    a: 72,
    r: "Top 40",
    majors: ["Business & Economics", "Arts & Media", "Education"]
  },
  "Monmouth University": {
    t: 42000, h: 14500, m: 6500, f: 2300,
    a: 81,
    r: "Top 40",
    majors: ["Business & Economics", "Arts & Media", "Health Sciences"]
  },
  "Fairleigh Dickinson University": {
    t: 45000, h: 15000, m: 6600, f: 2400,
    a: 85,
    r: "Top 40",
    majors: ["Business & Economics", "Health Sciences", "STEM"]
  },
  "Drew University": {
    t: 52000, h: 16500, m: 6800, f: 2500,
    a: 71,
    r: "Top 40",
    majors: ["Humanities", "Social Sciences", "Business & Economics"]
  },
  "Adelphi University": {
    t: 44000, h: 15000, m: 6600, f: 2400,
    a: 72,
    r: "Top 40",
    majors: ["Health Sciences", "Business & Economics", "Social Sciences"]
  },
  "Long Island University": {
    t: 42000, h: 14500, m: 6500, f: 2300,
    a: 83,
    r: "Top 40",
    majors: ["Health Sciences", "Business & Economics", "Arts & Media"]
  },
  "CUNY Baruch College": {
    t: 18000, h: 14000, m: 6400, f: 2200,
    a: 27,
    r: "Top 40",
    majors: ["Business & Economics", "Arts & Media", "Social Sciences"]
  },
  "CUNY Hunter College": {
    t: 18000, h: 14000, m: 6400, f: 2200,
    a: 37,
    r: "Top 40",
    majors: ["Health Sciences", "Social Sciences", "STEM"]
  },
  "CUNY City College": {
    t: 18000, h: 14000, m: 6400, f: 2200,
    a: 47,
    r: "Top 40",
    majors: ["STEM", "Business & Economics", "Social Sciences"]
  },
  "CUNY Brooklyn College": {
    t: 18000, h: 14000, m: 6400, f: 2200,
    a: 54,
    r: "Top 40",
    majors: ["Arts & Media", "Social Sciences", "Business & Economics"]
  },
  "CUNY Queens College": {
    t: 18000, h: 14000, m: 6400, f: 2200,
    a: 60,
    r: "Top 40",
    majors: ["Social Sciences", "STEM", "Arts & Media"]
  },
  "Marist College": {
    t: 44000, h: 15000, m: 6600, f: 2400,
    a: 42,
    r: "Top 40",
    majors: ["Business & Economics", "Arts & Media", "STEM"]
  },
  "Manhattan College": {
    t: 48000, h: 16000, m: 6800, f: 2500,
    a: 73,
    r: "Top 40",
    majors: ["STEM", "Business & Economics", "Education"]
  },
  "St. John's University": {
    t: 46000, h: 15500, m: 6700, f: 2400,
    a: 64,
    r: "Top 40",
    majors: ["Business & Economics", "Public Policy & Law", "Health Sciences"]
  },
  "Niagara University": {
    t: 38000, h: 14000, m: 6400, f: 2200,
    a: 84,
    r: "Top 40",
    majors: ["Business & Economics", "Education", "Health Sciences"]
  },
  "Canisius College": {
    t: 40000, h: 14500, m: 6500, f: 2300,
    a: 86,
    r: "Top 40",
    majors: ["Business & Economics", "Health Sciences", "STEM"]
  },
  "University at Albany SUNY": {
    t: 26000, h: 11500, m: 5900, f: 2000,
    a: 55,
    r: "Top 40",
    majors: ["Business & Economics", "Social Sciences", "STEM"]
  },
  "SUNY Oswego": {
    t: 24000, h: 11000, m: 5800, f: 1900,
    a: 55,
    r: "Top 40",
    majors: ["Business & Economics", "Arts & Media", "Education"]
  },
  "SUNY Plattsburgh": {
    t: 24000, h: 11000, m: 5800, f: 1900,
    a: 60,
    r: "Top 40",
    majors: ["Business & Economics", "Education", "Health Sciences"]
  },
  "SUNY Geneseo": {
    t: 24000, h: 11000, m: 5800, f: 1900,
    a: 67,
    r: "Top 40",
    majors: ["Business & Economics", "Humanities", "STEM"]
  },
  "SUNY New Paltz": {
    t: 24000, h: 11000, m: 5800, f: 1900,
    a: 45,
    r: "Top 40",
    majors: ["Arts & Media", "Business & Economics", "Education"]
  },
  "SUNY Purchase": {
    t: 24000, h: 11000, m: 5800, f: 1900,
    a: 44,
    r: "Top 40",
    majors: ["Arts & Media", "Humanities", "Social Sciences"]
  },
  "Sacred Heart University": {
    t: 46000, h: 15500, m: 6700, f: 2400,
    a: 68,
    r: "Top 40",
    majors: ["Business & Economics", "Health Sciences", "STEM"]
  },
  "University of Hartford": {
    t: 44000, h: 14500, m: 6500, f: 2300,
    a: 66,
    r: "Top 40",
    majors: ["Arts & Media", "Business & Economics", "STEM"]
  },
  "Central Connecticut State": {
    t: 26000, h: 11500, m: 5900, f: 2000,
    a: 70,
    r: "Top 40",
    majors: ["Business & Economics", "Education", "STEM"]
  },
  "Southern Connecticut State": {
    t: 26000, h: 11500, m: 5900, f: 2000,
    a: 77,
    r: "Top 40",
    majors: ["Health Sciences", "Education", "Business & Economics"]
  },
  "Western Connecticut State": {
    t: 24000, h: 11000, m: 5800, f: 1900,
    a: 85,
    r: "Top 40",
    majors: ["Business & Economics", "Arts & Media", "Health Sciences"]
  },
  "Eastern Connecticut State": {
    t: 24000, h: 11000, m: 5800, f: 1900,
    a: 68,
    r: "Top 40",
    majors: ["Business & Economics", "Education", "Social Sciences"]
  },
  "Plymouth State University": {
    t: 28000, h: 12000, m: 6000, f: 2000,
    a: 85,
    r: "Top 40",
    majors: ["Business & Economics", "Education", "Agriculture & Environment"]
  },
  "Keene State College": {
    t: 26000, h: 11500, m: 5900, f: 2000,
    a: 91,
    r: "Top 40",
    majors: ["Education", "STEM", "Arts & Media"]
  },
  "Southern New Hampshire University": {
    t: 38000, h: 14000, m: 6400, f: 2200,
    a: 92,
    r: "Top 40",
    majors: ["Business & Economics", "STEM", "Health Sciences"]
  },
  "Assumption University": {
    t: 44000, h: 14500, m: 6500, f: 2300,
    a: 77,
    r: "Top 40",
    majors: ["Business & Economics", "Health Sciences", "Social Sciences"]
  },
  "Merrimack College": {
    t: 46000, h: 15500, m: 6700, f: 2400,
    a: 82,
    r: "Top 40",
    majors: ["Business & Economics", "STEM", "Health Sciences"]
  },
  "Stonehill College": {
    t: 48000, h: 16000, m: 6800, f: 2500,
    a: 66,
    r: "Top 40",
    majors: ["Business & Economics", "Health Sciences", "Social Sciences"]
  },
  "Bentley University": {
    t: 56000, h: 17500, m: 7100, f: 2700,
    a: 38,
    r: "Top 40",
    majors: ["Business & Economics", "STEM", "Social Sciences"]
  },
  "Babson College": {
    t: 56000, h: 17500, m: 7100, f: 2700,
    a: 24,
    r: "Top 40",
    majors: ["Business & Economics", "STEM", "Social Sciences"]
  },
  "Suffolk University": {
    t: 44000, h: 17000, m: 6900, f: 2600,
    a: 90,
    r: "Top 40",
    majors: ["Business & Economics", "Public Policy & Law", "Arts & Media"]
  },
  "Emerson College": {
    t: 52000, h: 18000, m: 7200, f: 2800,
    a: 39,
    r: "Top 40",
    majors: ["Arts & Media", "Business & Economics", "Humanities"]
  },
  "Simmons University": {
    t: 46000, h: 15500, m: 6700, f: 2400,
    a: 87,
    r: "Top 40",
    majors: ["Health Sciences", "Business & Economics", "Social Sciences"]
  },
  "Roger Williams University": {
    t: 42000, h: 14500, m: 6500, f: 2300,
    a: 88,
    r: "Top 40",
    majors: ["Business & Economics", "STEM", "Public Policy & Law"]
  },
  "Bryant University": {
    t: 48000, h: 16000, m: 6800, f: 2500,
    a: 74,
    r: "Top 40",
    majors: ["Business & Economics", "STEM", "Health Sciences"]
  },
  "Salve Regina University": {
    t: 44000, h: 14500, m: 6500, f: 2300,
    a: 77,
    r: "Top 40",
    majors: ["Business & Economics", "Health Sciences", "Education"]
  },
  "Johnson & Wales University": {
    t: 38000, h: 14000, m: 6400, f: 2200,
    a: 80,
    r: "Top 40",
    majors: ["Business & Economics", "Arts & Media", "Health Sciences"]
  },
  "Champlain College": {
    t: 44000, h: 14500, m: 6500, f: 2300,
    a: 72,
    r: "Top 40",
    majors: ["STEM", "Business & Economics", "Arts & Media"]
  },
  "Saint Michael's College": {
    t: 50000, h: 16000, m: 6800, f: 2500,
    a: 84,
    r: "Top 40",
    majors: ["Business & Economics", "Humanities", "Social Sciences"]
  },
  "Norwich University": {
    t: 46000, h: 15500, m: 6700, f: 2400,
    a: 79,
    r: "Top 40",
    majors: ["STEM", "Business & Economics", "Public Policy & Law"]
  },
  "St. Lawrence University": {
    t: 58000, h: 17500, m: 7100, f: 2700,
    a: 44,
    r: "Top 40",
    majors: ["Social Sciences", "Humanities", "Agriculture & Environment"]
  },
  "Alfred University": {
    t: 38000, h: 14000, m: 6400, f: 2200,
    a: 60,
    r: "Top 40",
    majors: ["Arts & Media", "STEM", "Business & Economics"]
  },
  "Hobart and William Smith": {
    t: 56000, h: 17000, m: 6900, f: 2600,
    a: 58,
    r: "Top 40",
    majors: ["Social Sciences", "Humanities", "STEM"]
  },
  "Skidmore College": {
    t: 58000, h: 17500, m: 7100, f: 2700,
    a: 33,
    r: "Top 40",
    majors: ["Arts & Media", "Business & Economics", "Social Sciences"]
  },
  "University of Scranton": {
    t: 48000, h: 16000, m: 6800, f: 2500,
    a: 77,
    r: "Top 40",
    majors: ["Health Sciences", "Business & Economics", "STEM"]
  },
  "Elizabethtown College": {
    t: 50000, h: 16000, m: 6800, f: 2500,
    a: 87,
    r: "Top 40",
    majors: ["Health Sciences", "Business & Economics", "Education"]
  },
  "Gettysburg College": {
    t: 58000, h: 17500, m: 7100, f: 2700,
    a: 44,
    r: "Top 40",
    majors: ["Business & Economics", "Social Sciences", "Humanities"]
  },
  "Dickinson College": {
    t: 58000, h: 17500, m: 7100, f: 2700,
    a: 43,
    r: "Top 40",
    majors: ["Social Sciences", "Humanities", "STEM"]
  },
  "Franklin & Marshall College": {
    t: 60000, h: 18000, m: 7200, f: 2800,
    a: 31,
    r: "Top 40",
    majors: ["Business & Economics", "STEM", "Social Sciences"]
  },
  "Muhlenberg College": {
    t: 56000, h: 17000, m: 6900, f: 2600,
    a: 58,
    r: "Top 40",
    majors: ["Business & Economics", "Health Sciences", "Arts & Media"]
  },
  "Susquehanna University": {
    t: 52000, h: 16500, m: 6800, f: 2500,
    a: 72,
    r: "Top 40",
    majors: ["Business & Economics", "Arts & Media", "STEM"]
  },
  "Ursinus College": {
    t: 56000, h: 17000, m: 6900, f: 2600,
    a: 77,
    r: "Top 40",
    majors: ["STEM", "Business & Economics", "Social Sciences"]
  }
};

export const mockScholarships = [
  // National Scholarships (50+ verified scholarships)
  {name: "Gates Scholarship", g: 3.3, sat: 1200, state: "any", a: 20000, u: "https://www.thegatesscholarship.org", maxIncome: 75000},
  {name: "QuestBridge National Match", g: 3.5, sat: 1300, state: "any", a: 20000, u: "https://www.questbridge.org", maxIncome: 65000},
  {name: "Jack Kent Cooke Foundation", g: 3.5, sat: 1350, state: "any", a: 30000, u: "https://www.jkcf.org", maxIncome: 95000},
  {name: "Horatio Alger Scholarship", g: 2.0, sat: 900, state: "any", a: 10000, u: "https://scholars.horatioalger.org", maxIncome: 60000},
  {name: "Coca-Cola Scholars Program", g: 3.0, sat: 1200, state: "any", a: 20000, u: "https://www.coca-colascholarsfoundation.org"},
  {name: "Ron Brown Scholar Program", g: 3.0, sat: 1250, state: "any", a: 30000, u: "https://www.ronbrown.org", maxIncome: 80000},
  {name: "Dell Scholars Program", g: 2.4, sat: 1000, state: "any", a: 20000, u: "https://www.dellscholars.org", maxIncome: 65000},
  {name: "Elks Most Valuable Student", g: 3.0, sat: 1150, state: "any", a: 12000, u: "https://www.elks.org/scholars"},
  {name: "Burger King Scholars", g: 2.5, sat: 950, state: "any", a: 5000, u: "https://www.burgerkingscholarship.com"},
  {name: "UNCF General Scholarship", g: 2.5, sat: 1000, state: "any", a: 15000, u: "https://scholarships.uncf.org", maxIncome: 70000},
  {name: "AXA Achievement Scholarship", g: 3.0, sat: 1100, state: "any", a: 10000, u: "https://www.axa.com/en/about-axa/axa-hearts-in-action"},
  {name: "Foot Locker Scholar Athletes", g: 3.0, sat: 1150, state: "any", a: 20000, u: "https://www.footlockerscholarathletes.com"},
  {name: "Best Buy Scholarship", g: 2.5, sat: 1000, state: "any", a: 12000, u: "https://corporate.bestbuy.com/scholarship", maxIncome: 80000},
  {name: "Carson Scholars Fund", g: 3.75, sat: 1350, state: "any", a: 5000, u: "https://carsonscholars.org"},
  {name: "Davidson Fellows Scholarship", g: 3.5, sat: 1400, state: "any", a: 50000, u: "https://www.davidsongifted.org/fellows"},
  {name: "Sallie Mae Scholarship", g: 2.5, sat: 950, state: "any", a: 10000, u: "https://www.salliemae.com/scholarships", maxIncome: 75000},
  {name: "Walmart Associate Scholarship", g: 2.5, sat: 1000, state: "any", a: 3000, u: "https://www.walmart.com/scholarship"},
  {name: "Scholarships.com Scholarship", g: 2.0, sat: 900, state: "any", a: 5000, u: "https://www.scholarships.com"},
  {name: "Nordstrom Scholarship Program", g: 2.7, sat: 1050, state: "any", a: 10000, u: "https://shop.nordstrom.com/c/nordstrom-cares-scholarship"},
  {name: "Prudential Spirit of Community", g: 3.0, sat: 1100, state: "any", a: 5000, u: "https://www.prudential.com/links/about/community-spirit"},
  {name: "Hispanic Scholarship Fund", g: 3.0, sat: 1000, state: "any", a: 5000, u: "https://www.hsf.net/scholarship"},
  {name: "American Indian Graduate Center", g: 2.5, sat: 950, state: "any", a: 7500, u: "https://www.aigcs.org/scholarships"},
  {name: "APIASF Scholarship", g: 2.5, sat: 1000, state: "any", a: 10000, u: "https://www.apiasf.org/scholarship.html"},
  {name: "Point Foundation LGBTQ Scholarship", g: 3.0, sat: 1100, state: "any", a: 20000, u: "https://pointfoundation.org/scholarships"},
  {name: "American Legion Scholarship", g: 2.5, sat: 1000, state: "any", a: 7500, u: "https://www.legion.org/scholarships"},
  {name: "VFW Scholarship", g: 2.5, sat: 950, state: "any", a: 10000, u: "https://www.vfw.org/community/youth-and-education"},
  {name: "KFC Scholars Program", g: 2.5, sat: 950, state: "any", a: 5000, u: "https://www.kfcfoundation.org", maxIncome: 65000},
  {name: "Target Scholarship", g: 2.5, sat: 1000, state: "any", a: 5000, u: "https://corporate.target.com/corporate-responsibility/scholarships"},
  {name: "Microsoft Scholarship", g: 3.0, sat: 1200, state: "any", a: 20000, u: "https://www.microsoft.com/scholarships"},
  {name: "Google Lime Scholarship", g: 3.0, sat: 1150, state: "any", a: 10000, u: "https://www.limeconnect.com/programs/page/google-lime-scholarship"},
  {name: "Amazon Future Engineer Scholarship", g: 3.0, sat: 1100, state: "any", a: 40000, u: "https://www.amazonfutureengineer.com/scholarships"},
  {name: "Apple WWDC Scholarship", g: 2.5, sat: 1050, state: "any", a: 5000, u: "https://developer.apple.com/wwdc/scholarships"},
  {name: "Adobe Research Women in Tech", g: 3.0, sat: 1100, state: "any", a: 10000, u: "https://research.adobe.com/scholarship"},
  {name: "Regeneron Science Talent Search", g: 3.5, sat: 1400, state: "any", a: 250000, u: "https://www.societyforscience.org/regeneron-sts"},
  {name: "Siemens Competition", g: 3.5, sat: 1350, state: "any", a: 100000, u: "https://www.siemens-foundation.org/programs/siemens-competition"},
  {name: "Intel Science and Engineering Fair", g: 3.0, sat: 1200, state: "any", a: 50000, u: "https://www.societyforscience.org/isef"},
  {name: "GE-Reagan Foundation Scholarship", g: 3.0, sat: 1150, state: "any", a: 10000, u: "https://www.reaganfoundation.org/education/scholarship-programs/ge-reagan-foundation-scholarship-program"},
  {name: "Coca-Cola Community College", g: 2.5, sat: 900, state: "any", a: 5000, u: "https://www.coca-colascholarsfoundation.org/apply/community-college"},
  {name: "Doodle for Google Scholarship", g: 2.0, sat: 850, state: "any", a: 30000, u: "https://doodles.google.com/d4g"},
  {name: "Stuck at Prom Scholarship", g: 2.0, sat: 800, state: "any", a: 10000, u: "https://duckbrand.com/stuck-at-prom"},
  {name: "Dr Pepper Tuition Giveaway", g: 2.0, sat: 850, state: "any", a: 25000, u: "https://www.drpeppertuition.com"},
  {name: "Niche $2000 No Essay Scholarship", g: 2.0, sat: 800, state: "any", a: 2000, u: "https://www.niche.com/colleges/scholarship/no-essay-scholarship"},
  {name: "Cappex Easy Money Scholarship", g: 2.0, sat: 800, state: "any", a: 1000, u: "https://www.cappex.com/scholarships"},
  {name: "Voice of Democracy Scholarship", g: 2.5, sat: 950, state: "any", a: 30000, u: "https://www.vfw.org/community/youth-and-education/youth-scholarships"},
  {name: "Patriot's Pen Essay Contest", g: 2.0, sat: 900, state: "any", a: 5000, u: "https://www.vfw.org/community/youth-and-education/youth-scholarships/patriots-pen"},
  {name: "AFSA High School Essay Contest", g: 2.5, sat: 1000, state: "any", a: 2500, u: "https://www.afsascholarship.org"},
  {name: "Optimist International Essay Contest", g: 2.5, sat: 950, state: "any", a: 2500, u: "https://www.optimist.org/scholarships"},
  {name: "John F Kennedy Profile in Courage", g: 3.0, sat: 1100, state: "any", a: 10000, u: "https://www.jfklibrary.org/learn/education/profile-in-courage-essay-contest"},
  {name: "Ayn Rand Essay Contest", g: 2.5, sat: 1000, state: "any", a: 10000, u: "https://www.aynrand.org/students/essay-contests"},
  {name: "National Peace Essay Contest", g: 2.5, sat: 1000, state: "any", a: 10000, u: "https://www.usip.org/public-education-new/national-peace-essay-contest"},
  {name: "Scholastic Art & Writing Awards", g: 2.5, sat: 950, state: "any", a: 10000, u: "https://www.artandwriting.org/awards"},
  
  // California Scholarships
  {name: "Cal Grant A", g: 3.0, sat: 1100, state: "California", a: 12000, u: "https://www.csac.ca.gov/cal-grants", maxIncome: 85000},
  {name: "Cal Grant B", g: 2.0, sat: 900, state: "California", a: 8000, u: "https://www.csac.ca.gov/cal-grants", maxIncome: 50000},
  {name: "Cal Grant C", g: 2.0, sat: 850, state: "California", a: 4000, u: "https://www.csac.ca.gov/cal-grants", maxIncome: 60000},
  {name: "California Dream Act", g: 2.5, sat: 950, state: "California", a: 10000, u: "https://dream.csac.ca.gov", maxIncome: 60000},
  {name: "California Chafee Grant", g: 2.0, sat: 850, state: "California", a: 5000, u: "https://www.csac.ca.gov/chafee"},
  {name: "Golden State Seal Merit", g: 3.8, sat: 1450, state: "California", a: 15000, u: "https://www.cde.ca.gov/ta/sr/gss"},
  
  // Texas Scholarships
  {name: "Texas TEXAS Grant", g: 2.5, sat: 1000, state: "Texas", a: 9000, u: "https://www.texascollegebridge.org", maxIncome: 65000},
  {name: "Texas Top 10% Scholarship", g: 3.5, sat: 1200, state: "Texas", a: 15000, u: "https://www.thecb.state.tx.us"},
  {name: "Texas Armed Services Scholarship", g: 2.8, sat: 1050, state: "Texas", a: 7000, u: "https://www.tvc.texas.gov"},
  {name: "Texas Educational Opportunity Grant", g: 2.5, sat: 950, state: "Texas", a: 6000, u: "https://www.thecb.state.tx.us/teog", maxIncome: 70000},
  {name: "Toward Excellence Scholarship", g: 3.0, sat: 1100, state: "Texas", a: 8000, u: "https://www.thecb.state.tx.us"},
  {name: "Texas Public Educational Grant", g: 2.0, sat: 900, state: "Texas", a: 5000, u: "https://www.thecb.state.tx.us", maxIncome: 55000},
  
  // Florida Scholarships
  {name: "Florida Bright Futures - FAS", g: 3.5, sat: 1290, state: "Florida", a: 12000, u: "https://www.floridastudentfinancialaidsg.org"},
  {name: "Florida Bright Futures - FMS", g: 3.0, sat: 1170, state: "Florida", a: 8000, u: "https://www.floridastudentfinancialaidsg.org"},
  {name: "Florida Gold Seal Vocational", g: 2.5, sat: 950, state: "Florida", a: 5000, u: "https://www.floridastudentfinancialaidsg.org"},
  {name: "Florida Student Assistance Grant", g: 2.0, sat: 900, state: "Florida", a: 4000, u: "https://www.floridastudentfinancialaidsg.org", maxIncome: 60000},
  {name: "Florida First Generation", g: 2.5, sat: 1000, state: "Florida", a: 6000, u: "https://www.floridastudentfinancialaidsg.org", maxIncome: 70000},
  
  // New York Scholarships
  {name: "NY Excelsior Scholarship", g: 2.5, sat: 1000, state: "New York", a: 18000, u: "https://www.hesc.ny.gov/excelsior", maxIncome: 125000},
  {name: "NY TAP Grant", g: 2.0, sat: 900, state: "New York", a: 5000, u: "https://www.hesc.ny.gov/tap", maxIncome: 80000},
  {name: "NY STEM Incentive Program", g: 3.0, sat: 1200, state: "New York", a: 10000, u: "https://www.hesc.ny.gov/stem"},
  {name: "NY Dream Act", g: 2.0, sat: 900, state: "New York", a: 8000, u: "https://www.hesc.ny.gov/dream", maxIncome: 75000},
  {name: "NY Part-Time TAP", g: 2.0, sat: 850, state: "New York", a: 3000, u: "https://www.hesc.ny.gov/pttap", maxIncome: 70000},
  
  // Illinois Scholarships
  {name: "Illinois MAP Grant", g: 2.5, sat: 950, state: "Illinois", a: 6000, u: "https://www.isac.org/map", maxIncome: 70000},
  {name: "Illinois AIM HIGH Grant", g: 3.0, sat: 1100, state: "Illinois", a: 5000, u: "https://www.isac.org/aimhigh"},
  {name: "Illinois Veteran Grant", g: 2.0, sat: 850, state: "Illinois", a: 7000, u: "https://www.isac.org/veterans"},
  {name: "Illinois National Guard Grant", g: 2.0, sat: 900, state: "Illinois", a: 8000, u: "https://www.isac.org/ing"},
  
  // Georgia Scholarships
  {name: "Georgia HOPE Scholarship", g: 3.0, sat: 1200, state: "Georgia", a: 9000, u: "https://gsfc.georgia.gov/hope"},
  {name: "Georgia Zell Miller Scholarship", g: 3.7, sat: 1400, state: "Georgia", a: 14000, u: "https://gsfc.georgia.gov/zell-miller"},
  {name: "Georgia HOPE Grant", g: 2.0, sat: 900, state: "Georgia", a: 5000, u: "https://gsfc.georgia.gov/hope-grant"},
  {name: "Georgia Public Safety Memorial", g: 2.5, sat: 950, state: "Georgia", a: 7000, u: "https://gsfc.georgia.gov/psm"},
  
  // Virginia Scholarships
  {name: "Virginia Tuition Assistance Grant", g: 2.0, sat: 900, state: "Virginia", a: 4000, u: "https://www.schev.edu/tag"},
  {name: "Virginia Commonwealth Award", g: 2.5, sat: 1000, state: "Virginia", a: 7000, u: "https://www.schev.edu/cw", maxIncome: 75000},
  {name: "Virginia Guaranteed Assistance", g: 2.5, sat: 950, state: "Virginia", a: 6000, u: "https://www.schev.edu/vgap", maxIncome: 65000},
  {name: "Virginia Military Survivors", g: 2.0, sat: 850, state: "Virginia", a: 8000, u: "https://www.dvs.virginia.gov/vms"},
  
  // North Carolina Scholarships
  {name: "NC Education Lottery Scholarship", g: 2.5, sat: 1000, state: "North Carolina", a: 5500, u: "https://www.cfnc.org/els", maxIncome: 80000},
  {name: "NC Need-Based Scholarship", g: 2.0, sat: 900, state: "North Carolina", a: 8000, u: "https://www.cfnc.org/nbs", maxIncome: 60000},
  {name: "NC Community College Grant", g: 2.0, sat: 850, state: "North Carolina", a: 4000, u: "https://www.cfnc.org/ccg", maxIncome: 55000},
  {name: "NC Legislative Tuition Grant", g: 2.5, sat: 950, state: "North Carolina", a: 6000, u: "https://www.cfnc.org/ltg"},
  
  // Pennsylvania Scholarships
  {name: "PA State Grant", g: 2.0, sat: 900, state: "Pennsylvania", a: 5000, u: "https://www.pheaa.org/grants", maxIncome: 75000},
  {name: "PA Chafee Grant", g: 2.0, sat: 850, state: "Pennsylvania", a: 6000, u: "https://www.pheaa.org/chafee"},
  {name: "PA Targeted Industry Program", g: 2.5, sat: 1000, state: "Pennsylvania", a: 8000, u: "https://www.pheaa.org/tip"},
  {name: "PA Ready to Succeed", g: 2.5, sat: 950, state: "Pennsylvania", a: 4500, u: "https://www.pheaa.org/rts", maxIncome: 70000},
  
  // Ohio Scholarships
  {name: "Ohio College Opportunity Grant", g: 2.0, sat: 900, state: "Ohio", a: 5000, u: "https://www.ohiohighered.org/ocog", maxIncome: 65000},
  {name: "Ohio Safety Officers Scholarship", g: 2.5, sat: 950, state: "Ohio", a: 7500, u: "https://www.ohiohighered.org/safety"},
  {name: "Ohio War Orphans Scholarship", g: 2.0, sat: 850, state: "Ohio", a: 6000, u: "https://www.ohiohighered.org/war-orphans"},
  {name: "Ohio National Guard Scholarship", g: 2.0, sat: 900, state: "Ohio", a: 8000, u: "https://www.ohiohighered.org/ng"},
  
  // Michigan Scholarships
  {name: "Michigan Competitive Scholarship", g: 2.5, sat: 1200, state: "Michigan", a: 5000, u: "https://www.michigan.gov/mistudentaid/mcs"},
  {name: "Michigan Tuition Grant", g: 2.0, sat: 900, state: "Michigan", a: 6000, u: "https://www.michigan.gov/mistudentaid/mtg", maxIncome: 70000},
  {name: "Michigan Educational Trust", g: 2.5, sat: 1000, state: "Michigan", a: 4500, u: "https://www.michigan.gov/mistudentaid/met"},
  {name: "Michigan Foster Care Tuition", g: 2.0, sat: 850, state: "Michigan", a: 7000, u: "https://www.michigan.gov/mistudentaid/fc"},
  
  // Washington Scholarships
  {name: "Washington College Bound", g: 2.0, sat: 900, state: "Washington", a: 8000, u: "https://www.wsac.wa.gov/college-bound", maxIncome: 65000},
  {name: "Washington State Need Grant", g: 2.0, sat: 850, state: "Washington", a: 6000, u: "https://www.wsac.wa.gov/sng", maxIncome: 60000},
  {name: "Washington Opportunity Scholarship", g: 3.0, sat: 1150, state: "Washington", a: 10000, u: "https://www.waopportunityscholarship.org"},
  {name: "Washington Passport to College", g: 2.0, sat: 900, state: "Washington", a: 5000, u: "https://www.wsac.wa.gov/passport"},
  
  // Arizona Scholarships
  {name: "Arizona Community College Scholarship", g: 2.5, sat: 950, state: "Arizona", a: 4000, u: "https://www.azed.gov/scholarships"},
  {name: "Arizona Leveraging Grant", g: 2.0, sat: 900, state: "Arizona", a: 3500, u: "https://www.azed.gov/leveraging", maxIncome: 70000},
  {name: "Arizona Private School Tuition", g: 2.5, sat: 1000, state: "Arizona", a: 5500, u: "https://www.azed.gov/pst"},
  
  // Massachusetts Scholarships
  {name: "Massachusetts MASSGrant", g: 2.5, sat: 1000, state: "Massachusetts", a: 5000, u: "https://www.mass.edu/osfa/massgrant", maxIncome: 75000},
  {name: "Massachusetts Gilbert Grant", g: 2.0, sat: 900, state: "Massachusetts", a: 4000, u: "https://www.mass.edu/osfa/gilbert", maxIncome: 60000},
  {name: "Massachusetts Foster Child Grant", g: 2.0, sat: 850, state: "Massachusetts", a: 6000, u: "https://www.mass.edu/osfa/fcg"},
  
  // Wisconsin Scholarships
  {name: "Wisconsin Grant", g: 2.0, sat: 900, state: "Wisconsin", a: 4500, u: "https://www.heab.state.wi.us/programs", maxIncome: 70000},
  {name: "Wisconsin Talent Incentive", g: 2.0, sat: 850, state: "Wisconsin", a: 6000, u: "https://www.heab.state.wi.us/tip", maxIncome: 55000},
  {name: "Wisconsin Higher Education Grant", g: 2.0, sat: 900, state: "Wisconsin", a: 5000, u: "https://www.heab.state.wi.us/wheg", maxIncome: 65000},
  
  // Minnesota Scholarships
  {name: "Minnesota State Grant", g: 2.0, sat: 900, state: "Minnesota", a: 7000, u: "https://www.ohe.state.mn.us/sg", maxIncome: 75000},
  {name: "Minnesota Child Care Grant", g: 2.0, sat: 850, state: "Minnesota", a: 4000, u: "https://www.ohe.state.mn.us/ccg", maxIncome: 60000},
  {name: "Minnesota Dream Act", g: 2.5, sat: 950, state: "Minnesota", a: 5500, u: "https://www.ohe.state.mn.us/dream", maxIncome: 70000},
  
  // Colorado Scholarships
  {name: "Colorado Opportunity Fund", g: 2.0, sat: 900, state: "Colorado", a: 3500, u: "https://cof.college-assist.org"},
  {name: "Colorado First Generation", g: 2.5, sat: 1000, state: "Colorado", a: 5000, u: "https://highered.colorado.gov/fg", maxIncome: 75000},
  {name: "Colorado Dependents Tuition", g: 2.0, sat: 850, state: "Colorado", a: 6000, u: "https://highered.colorado.gov/dt"},
  
  // Oregon Scholarships
  {name: "Oregon Opportunity Grant", g: 2.0, sat: 900, state: "Oregon", a: 5000, u: "https://oregonstudentaid.gov/oog", maxIncome: 70000},
  {name: "Oregon Promise Grant", g: 2.5, sat: 950, state: "Oregon", a: 4000, u: "https://oregonstudentaid.gov/promise"},
  {name: "Oregon Chafee Grant", g: 2.0, sat: 850, state: "Oregon", a: 6000, u: "https://oregonstudentaid.gov/chafee"},
  
  // Tennessee Scholarships
  {name: "Tennessee Hope Scholarship", g: 3.0, sat: 1200, state: "Tennessee", a: 6000, u: "https://www.tn.gov/collegepays/hope"},
  {name: "Tennessee Promise", g: 2.0, sat: 900, state: "Tennessee", a: 5000, u: "https://www.tn.gov/collegepays/promise"},
  {name: "Tennessee Reconnect", g: 2.0, sat: 850, state: "Tennessee", a: 4500, u: "https://www.tn.gov/collegepays/reconnect"},
  
  // Maryland Scholarships
  {name: "Maryland Guaranteed Access Grant", g: 2.5, sat: 1000, state: "Maryland", a: 7000, u: "https://mhec.maryland.gov/gag", maxIncome: 65000},
  {name: "Maryland Educational Promise", g: 2.0, sat: 900, state: "Maryland", a: 5000, u: "https://mhec.maryland.gov/promise", maxIncome: 60000},
  {name: "Maryland Part-Time Grant", g: 2.0, sat: 850, state: "Maryland", a: 3000, u: "https://mhec.maryland.gov/ptg", maxIncome: 70000}
];

// Calculate net cost
export const calculateNetCost = (college, scholarships, grants, loans, savings = 0) => {
  const collegeData = mockColleges[college];
  if (!collegeData) return null;
  
  const stickerPrice = collegeData.t + collegeData.h + collegeData.m + collegeData.f;
  
  // Annual net cost = sticker price minus scholarships and grants
  const annualNetCost = stickerPrice - scholarships - grants;
  
  // 4-year cost is 4x the annual net cost
  const fourYearCost = annualNetCost * 4;
  
  // After applying one-time college savings
  const fourYearCostAfterSavings = Math.max(0, fourYearCost - savings);
  
  return {
    stickerPrice,
    annualNetCost,
    fourYearCost,
    fourYearCostAfterSavings,
    savings,
    totalScholarshipsGrants: scholarships + grants,
    breakdown: {
      tuition: collegeData.t,
      housing: collegeData.h,
      meals: collegeData.m,
      fees: collegeData.f
    }
  };
};

// Calculate financial health score
export const calculateHealthScore = (annualNetCost, familyIncome) => {
  const percentage = (annualNetCost / familyIncome) * 100;
  
  if (percentage <= 20) {
    return {
      status: "Healthy",
      percentage: percentage.toFixed(1),
      message: "This college is financially manageable for your family."
    };
  } else if (percentage <= 30) {
    return {
      status: "Moderate Risk",
      percentage: percentage.toFixed(1),
      message: "This college may strain your family's finances."
    };
  } else {
    return {
      status: "High Risk",
      percentage: percentage.toFixed(1),
      message: "This college poses significant financial burden for your family."
    };
  }
};

// Find alternative colleges
export const findAlternatives = (selectedCollege, selectedMajor, healthStatus) => {
  if (healthStatus === "Healthy") return [];
  
  const selected = mockColleges[selectedCollege];
  if (!selected) return [];
  
  const alternatives = [];
  
  // Helper function to get ranking tier group
  const getRankingGroup = (ranking) => {
    if (ranking === "Top 10") return 1;
    if (ranking === "Top 20") return 2;
    if (ranking === "Top 30") return 3;
    if (ranking === "Top 40") return 4;
    return 5;
  };
  
  const selectedGroup = getRankingGroup(selected.r);
  
  for (const [name, data] of Object.entries(mockColleges)) {
    if (name === selectedCollege) continue;
    
    const collegeCost = data.t + data.h + data.m + data.f;
    const selectedCost = selected.t + selected.h + selected.m + selected.f;
    
    // Must be cheaper
    if (collegeCost >= selectedCost) continue;
    
    // Must be within ±10 percentage points of acceptance rate (not ±10% of the value)
    if (Math.abs(data.a - selected.a) > 10) continue;
    
    // Must be in same or adjacent ranking tier
    const altGroup = getRankingGroup(data.r);
    if (Math.abs(altGroup - selectedGroup) > 1) continue;
    
    // Must offer selected major
    if (!data.majors.includes(selectedMajor)) continue;
    
    alternatives.push({
      name,
      cost: collegeCost,
      savings: selectedCost - collegeCost,
      acceptanceRate: data.a,
      ranking: data.r
    });
  }
  
  // Sort by savings (highest first) and return top 3
  return alternatives.sort((a, b) => b.savings - a.savings).slice(0, 3);
};

// Match scholarships
export const matchScholarships = (gpa, satScore, state, income, testOptional = false) => {
  const matches = mockScholarships.filter(scholarship => {
    // Check GPA
    if (gpa < scholarship.g) return false;
    
    // Check SAT score - if test optional, only show scholarships with SAT <= 900 (low requirement)
    if (testOptional) {
      if (scholarship.sat > 900) return false;
    } else {
      if (satScore < scholarship.sat) return false;
    }
    
    // Check income
    if (scholarship.maxIncome && income > scholarship.maxIncome) return false;
    
    // Check state - scholarship must be either "any" state or match the user's state
    if (scholarship.state !== "any" && scholarship.state !== state) return false;
    
    return true;
  });
  
  // Sort by award amount (highest first)
  return matches.sort((a, b) => b.a - a.a);
};