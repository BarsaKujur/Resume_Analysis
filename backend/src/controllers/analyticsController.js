
const db = require('../config/database');

exports.getDashboardAnalytics = async (req, res) => {
  try {
    const { userId } = req.params;
    
    const user = await db.findOne('users', { userId });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    console.log('Generating analytics for:', user.name || userId);

    const analyses = await db.findAll('analyses', { userId }).catch(() => []);
    const latestAnalysis = analyses.length > 0 ? analyses[analyses.length - 1] : null;

    const analytics = {
      overview: {
        skillMatch: latestAnalysis?.data?.matchScore || calculateSkillMatch(user),
        currentSalary: calculateCurrentSalary(user),
        projectedGrowth: calculateGrowth(user),
        careerProgress: calculateProgress(user)
      },
      trajectory: generateTrajectory(user),
      skillsByCategory: categorizeSkills(user.skills || []),
      skillProficiency: generateProficiency(user.skills || [], user.targetRole),
      skillGapRadar: generateRadarData(user.skills || [], user.targetRole),
      trendingSkills: getTrendingSkills(user.skills || []),
      skillValue: generateSkillValue(user.skills || []),
      learningPriority: generateLearningPriority(latestAnalysis),
      careerTree: generateCareerTree(user),
      milestones: generateMilestones(user),
      successFactors: generateSuccessFactors(user),
      marketTrends: generateMarketTrends(),
      salaryByLocation: generateSalaryByLocation(user.currentRole),
      industryDemand: generateIndustryDemand(),
      topCompanies: generateTopCompanies()
    };

    console.log('Analytics generated successfully');
    res.json(analytics);
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({ 
      error: 'Failed to generate analytics',
      details: error.message 
    });
  }
};


function calculateSkillMatch(user) {
  const targetSkills = {
    'Software Engineer': 12,
    'Senior Software Engineer': 15,
    'Data Scientist': 10,
    'Frontend Developer': 8,
    'Backend Developer': 10
  };
  
  const requiredCount = targetSkills[user.targetRole] || 12;
  const userSkillCount = (user.skills || []).length;
  return Math.min(Math.round((userSkillCount / requiredCount) * 100), 100);
}

function calculateCurrentSalary(user) {
  const baseSalaries = {
    'Junior': 500000,      
    'Mid-Level': 1200000, 
    'Senior': 2500000     
  };
  
  const experience = user.experience || 0;
  const level = experience < 2 ? 'Junior' : experience < 5 ? 'Mid-Level' : 'Senior';
  const base = baseSalaries[level];
  
  const skillBonus = (user.skills || []).length * 50000;
  
  const expBonus = experience * 50000;
  
  return base + skillBonus + expBonus;
}

function calculateGrowth(user) {
  const years = 5;
  const annualGrowth = 0.12; 
  return Math.round((Math.pow(1 + annualGrowth, years) - 1) * 100);
}

function calculateProgress(user) {
  const experience = user.experience || 0;
  const skillCount = (user.skills || []).length;
  const targetSkillsCount = 10; 
  let expProgress = 0;
  if (experience < 2) {
    expProgress = (experience / 2) * 33;
  } else if (experience < 5) {
    expProgress = 33 + ((experience - 2) / 3) * 33;
  } else if (experience < 10) {
    expProgress = 66 + ((experience - 5) / 5) * 34;
  } else {
    expProgress = 100;
  }
  
  const skillProgress = Math.min((skillCount / targetSkillsCount) * 100, 100);
  
  const totalProgress = (expProgress * 0.6) + (skillProgress * 0.4);
  
  return Math.round(Math.min(totalProgress, 100));
}

function generateTrajectory(user) {
  const data = [];
  const currentSalary = calculateCurrentSalary(user);
  const currentSkillLevel = (user.skills || []).length * 5;
  
  for (let year = 0; year <= 10; year++) {
    const salary = currentSalary * Math.pow(1.12, year);
    const skillLevel = Math.min(currentSkillLevel + (year * 5), 100);
    
    data.push({
      year,
      salary: Math.round(salary),
      skillLevel
    });
  }
  
  return data;
}

function categorizeSkills(skills) {
  const categories = {
    'Programming': ['Python', 'Java', 'JavaScript', 'TypeScript', 'C++', 'Go', 'R'],
    'Frontend': ['React', 'Angular', 'Vue', 'HTML', 'CSS', 'Bootstrap', 'Tailwind'],
    'Backend': ['Node.js', 'Django', 'Flask', 'Express', 'Spring'],
    'Database': ['MongoDB', 'MySQL', 'PostgreSQL', 'Redis', 'SQL'],
    'DevOps': ['Docker', 'Kubernetes', 'AWS', 'Jenkins', 'CI/CD', 'Azure'],
    'Data Science': ['Machine Learning', 'TensorFlow', 'Pandas', 'NumPy', 'scikit-learn']
  };
  
  const result = {};
  
  skills.forEach(skill => {
    let categorized = false;
    for (const [category, categorySkills] of Object.entries(categories)) {
      if (categorySkills.some(cs => skill.toLowerCase().includes(cs.toLowerCase()))) {
        result[category] = (result[category] || 0) + 1;
        categorized = true;
        break;
      }
    }
    if (!categorized) {
      result['Other'] = (result['Other'] || 0) + 1;
    }
  });
  
  return Object.entries(result).map(([name, value]) => ({ name, value }));
}

function generateProficiency(userSkills, targetRole) {
  const roleSkills = {
    'Software Engineer': ['JavaScript', 'Python', 'Git', 'SQL', 'REST API'],
    'Senior Software Engineer': ['System Design', 'JavaScript', 'Python', 'Architecture', 'Leadership'],
    'Data Scientist': ['Python', 'Machine Learning', 'Statistics', 'SQL', 'Pandas'],
    'Frontend Developer': ['JavaScript', 'React', 'HTML', 'CSS', 'TypeScript'],
    'Backend Developer': ['Node.js', 'Python', 'SQL', 'REST API', 'Docker']
  };
  
  const required = roleSkills[targetRole] || roleSkills['Software Engineer'];
  
  return required.map(skill => {
    const hasSkill = userSkills.some(us => 
      us.toLowerCase().includes(skill.toLowerCase()) || 
      skill.toLowerCase().includes(us.toLowerCase())
    );
    return {
      skill,
      current: hasSkill ? 75 + Math.random() * 20 : 20 + Math.random() * 30,
      required: 80
    };
  });
}

function generateRadarData(userSkills, targetRole) {
  const skills = [
    'Programming',
    'System Design',
    'Communication',
    'Problem Solving',
    'Leadership',
    'Cloud Technologies'
  ];
  
  const skillCount = userSkills.length;
  const baseProficiency = Math.min(skillCount * 4, 70);
  
  return skills.map(skill => ({
    skill,
    current: baseProficiency + Math.random() * 20,
    required: 80 + Math.random() * 15
  }));
}

function getTrendingSkills(userSkills) {
  const allSkills = [
    { skill: 'Python', marketDemand: 95, growth: 15, avgSalary: 1200000 },
    { skill: 'React', marketDemand: 92, growth: 20, avgSalary: 1100000 },
    { skill: 'AWS', marketDemand: 90, growth: 22, avgSalary: 1400000 },
    { skill: 'Docker', marketDemand: 85, growth: 25, avgSalary: 1000000 },
    { skill: 'Kubernetes', marketDemand: 82, growth: 28, avgSalary: 1300000 },
    { skill: 'TypeScript', marketDemand: 88, growth: 18, avgSalary: 1150000 },
    { skill: 'Node.js', marketDemand: 87, growth: 17, avgSalary: 1100000 },
    { skill: 'MongoDB', marketDemand: 80, growth: 16, avgSalary: 950000 }
  ];
  
  return allSkills.map(s => ({
    ...s,
    hasSkill: userSkills.some(us => us.toLowerCase().includes(s.skill.toLowerCase()))
  }));
}

function generateSkillValue(skills) {
  const skillValues = {
    'Python': 1200000,
    'JavaScript': 1000000,
    'React': 1100000,
    'Node.js': 1000000,
    'AWS': 1400000,
    'Docker': 1000000,
    'Kubernetes': 1300000,
    'TypeScript': 1100000,
    'MongoDB': 950000,
    'PostgreSQL': 1000000
  };
  
  return skills.map(skill => ({
    skill,
    demand: 60 + Math.random() * 40,
    salaryImpact: skillValues[skill] || (700000 + Math.random() * 500000)
  }));
}

function generateLearningPriority(analysis) {
  if (!analysis || !analysis.data || !analysis.data.skillsToLearn) {
    return [
      { skill: 'System Design', priority: 'high', demand: 90, salaryBoost: 200000, timeEstimate: '2-3 months' },
      { skill: 'AWS', priority: 'high', demand: 88, salaryBoost: 180000, timeEstimate: '1-2 months' },
      { skill: 'Docker', priority: 'medium', demand: 82, salaryBoost: 150000, timeEstimate: '3-4 weeks' },
      { skill: 'Kubernetes', priority: 'medium', demand: 80, salaryBoost: 160000, timeEstimate: '1-2 months' },
      { skill: 'TypeScript', priority: 'low', demand: 75, salaryBoost: 120000, timeEstimate: '2-3 weeks' }
    ];
  }
  
  const missingSkills = analysis.data.skillsToLearn;
  return missingSkills.slice(0, 5).map((skill, idx) => ({
    skill,
    priority: idx < 2 ? 'high' : idx < 4 ? 'medium' : 'low',
    demand: 90 - (idx * 8),
    salaryBoost: 200000 - (idx * 30000),
    timeEstimate: idx < 2 ? '1-2 months' : idx < 4 ? '2-3 months' : '3-4 months'
  }));
}

function generateCareerTree(user) {
  const experience = user.experience || 0;
  const currentRole = user.currentRole || 'Software Engineer';
  
  const roles = {
    0: { level: 'Current', roles: [
      { title: currentRole, probability: 1.0, salary: 600000, salaryMax: 900000 }
    ]},
    2: { level: 'Mid-Level (2 years)', roles: [
      { title: 'Mid-Level Engineer', probability: 0.85, salary: 1200000, salaryMax: 1800000 },
      { title: 'Backend Developer', probability: 0.75, salary: 1100000, salaryMax: 1600000 }
    ]},
    5: { level: 'Senior (5 years)', roles: [
      { title: 'Senior Engineer', probability: 0.70, salary: 2000000, salaryMax: 3000000 },
      { title: 'Tech Lead', probability: 0.60, salary: 2200000, salaryMax: 3200000 },
      { title: 'Engineering Manager', probability: 0.50, salary: 2500000, salaryMax: 3500000 }
    ]}
  };
  
  return Object.entries(roles).map(([year, data]) => ({
    year: parseInt(year),
    level: data.level,
    roles: data.roles
  }));
}

function generateMilestones(user) {
  return [
    { year: 0, completed: 5, upcoming: 10 },
    { year: 1, completed: 8, upcoming: 8 },
    { year: 2, completed: 12, upcoming: 6 },
    { year: 3, completed: 15, upcoming: 5 },
    { year: 4, completed: 18, upcoming: 3 },
    { year: 5, completed: 20, upcoming: 2 }
  ];
}

function generateSuccessFactors(user) {
  const skillCount = (user.skills || []).length;
  const experience = user.experience || 0;
  
  return [
    { factor: 'Technical Skills', currentScore: Math.min(skillCount * 5, 95), targetScore: 90 },
    { factor: 'Communication', currentScore: 60 + (experience * 3), targetScore: 85 },
    { factor: 'Leadership', currentScore: 40 + (experience * 5), targetScore: 80 },
    { factor: 'Problem Solving', currentScore: 70 + (experience * 2), targetScore: 95 }
  ];
}

function generateMarketTrends() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months.map((month, idx) => ({
    month,
    jobPostings: 1000 + (idx * 100) + (Math.random() * 200),
    avgSalary: 12 + (idx * 0.5) + (Math.random() * 2)
  }));
}

function generateSalaryByLocation(role) {
  const locations = [
    { location: 'Bangalore', avgSalary: 14, hiringRate: 85 },
    { location: 'Hyderabad', avgSalary: 12, hiringRate: 78 },
    { location: 'Pune', avgSalary: 11, hiringRate: 72 },
    { location: 'Mumbai', avgSalary: 13, hiringRate: 70 },
    { location: 'Delhi NCR', avgSalary: 12.5, hiringRate: 75 },
    { location: 'Chennai', avgSalary: 10, hiringRate: 65 }
  ];
  
  return locations;
}

function generateIndustryDemand() {
  const industries = ['Tech', 'Finance', 'E-commerce', 'Healthcare', 'Education'];
  const skills = ['Python', 'React', 'AWS', 'ML', 'DevOps'];
  
  return industries.map(industry => ({
    industry,
    skills: skills.map(name => ({
      name,
      demand: 60 + Math.random() * 40
    }))
  }));
}

function generateTopCompanies() {
  return [
    { name: 'Google India', openings: 45, avgSalary: 2500000 },
    { name: 'Amazon', openings: 38, avgSalary: 2200000 },
    { name: 'Microsoft', openings: 32, avgSalary: 2400000 },
    { name: 'Flipkart', openings: 28, avgSalary: 1800000 },
    { name: 'PhonePe', openings: 25, avgSalary: 2000000 },
    { name: 'Swiggy', openings: 22, avgSalary: 1600000 },
    { name: 'Zomato', openings: 20, avgSalary: 1500000 }
  ];
}

module.exports = exports;