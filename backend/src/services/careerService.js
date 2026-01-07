
class CareerService {
    constructor() {
      this.careerPaths = {
        'Software Engineer': {
          'Junior': ['Mid-Level Software Engineer', 'Backend Developer', 'Frontend Developer'],
          'Mid-Level': ['Senior Software Engineer', 'Tech Lead', 'Full Stack Developer'],
          'Senior': ['Staff Engineer', 'Engineering Manager', 'Architect']
        },
        'Data Scientist': {
          'Junior': ['Data Scientist', 'ML Engineer'],
          'Mid-Level': ['Senior Data Scientist', 'ML Lead'],
          'Senior': ['Principal Data Scientist', 'Head of Data Science', 'Director']
        },
        'Frontend Developer': {
          'Junior': ['Frontend Developer', 'UI Developer'],
          'Mid-Level': ['Senior Frontend Developer', 'Frontend Lead'],
          'Senior': ['Frontend Architect', 'Engineering Manager']
        },
        'Backend Developer': {
          'Junior': ['Backend Developer', 'API Developer'],
          'Mid-Level': ['Senior Backend Developer', 'Backend Lead'],
          'Senior': ['Backend Architect', 'Engineering Manager', 'CTO']
        },
        'DevOps Engineer': {
          'Junior': ['DevOps Engineer', 'Cloud Engineer'],
          'Mid-Level': ['Senior DevOps Engineer', 'Site Reliability Engineer'],
          'Senior': ['DevOps Architect', 'Platform Lead', 'Director of Engineering']
        }
      };
  
      this.transitionTimes = {
        'Junior': 2,
        'Mid-Level': 3,
        'Senior': 4
      };
    }
  
    predictCareer(skills, experience, currentRole, targetRole) {
      const currentLevel = this.getLevelFromExperience(experience);
      const baseRole = this.normalizeRole(currentRole);
      const careerPath = this.generateCareerPath(baseRole, currentLevel, targetRole);
      const probability = this.calculateProbability(skills, experience, currentRole, targetRole);
      const timeline = this.generateTimeline(careerPath, currentLevel);
  
      return {
        careerPath,
        timeline,
        probability,
        currentLevel,
        recommendedSkills: this.getRecommendedSkills(targetRole)
      };
    }
  
    getLevelFromExperience(experience) {
      if (experience < 2) return 'Junior';
      if (experience < 5) return 'Mid-Level';
      return 'Senior';
    }
  
    normalizeRole(role) {
      const roleLower = role.toLowerCase();
      for (const standardRole of Object.keys(this.careerPaths)) {
        if (roleLower.includes(standardRole.toLowerCase())) {
          return standardRole;
        }
      }
      return 'Software Engineer';
    }
  
    generateCareerPath(baseRole, currentLevel, targetRole) {
      const path = [{ role: baseRole, level: currentLevel, year: 0 }];
  
      if (!this.careerPaths[baseRole]) return path;
  
      const nextRoles = this.careerPaths[baseRole][currentLevel] || [];
      
      nextRoles.slice(0, 3).forEach((nextRole, i) => {
        const yearsToNext = this.transitionTimes[currentLevel] || 3;
        path.push({
          role: nextRole,
          level: this.getNextLevel(currentLevel),
          year: yearsToNext,
          probability: 0.8 - (i * 0.15)
        });
      });
  
      return path;
    }
  
    getNextLevel(currentLevel) {
      const levelProgression = {
        'Junior': 'Mid-Level',
        'Mid-Level': 'Senior',
        'Senior': 'Principal/Lead'
      };
      return levelProgression[currentLevel] || 'Senior';
    }
  
    calculateProbability(skills, experience, currentRole, targetRole) {
      let baseProbability = 0.5;
  
      if (experience >= 5) baseProbability += 0.2;
      else if (experience >= 2) baseProbability += 0.1;
  
      if (skills.length >= 10) baseProbability += 0.15;
      else if (skills.length >= 5) baseProbability += 0.1;
  
      if (currentRole.toLowerCase().includes(targetRole.toLowerCase()) || 
          targetRole.toLowerCase().includes(currentRole.toLowerCase())) {
        baseProbability += 0.15;
      }
  
      return Math.min(baseProbability, 0.95);
    }
  
    generateTimeline(careerPath, currentLevel) {
      const timeline = [];
      let cumulativeYears = 0;
  
      careerPath.forEach(step => {
        timeline.push({
          year: cumulativeYears,
          role: step.role,
          milestones: this.getMilestones(step.role),
          skills_to_acquire: this.getSkillsForRole(step.role)
        });
        cumulativeYears += step.year || 0;
      });
  
      return timeline;
    }
  
    getMilestones(role) {
      const milestones = {
        'Junior': [
          'Complete onboarding and training',
          'Deliver first production feature',
          'Participate in code reviews',
          'Learn team workflows'
        ],
        'Mid-Level': [
          'Lead small projects independently',
          'Mentor junior developers',
          'Contribute to architecture decisions',
          'Improve team processes'
        ],
        'Senior': [
          'Design complex systems',
          'Lead technical initiatives',
          'Influence product strategy',
          'Guide team technical direction'
        ]
      };
  
      const roleLower = role.toLowerCase();
      if (roleLower.includes('junior')) return milestones['Junior'];
      if (roleLower.includes('senior') || roleLower.includes('lead') || 
          roleLower.includes('principal') || roleLower.includes('staff')) {
        return milestones['Senior'];
      }
      return milestones['Mid-Level'];
    }
  
    getSkillsForRole(role) {
      const skillMap = {
        'architect': ['System Design', 'Cloud Architecture', 'Leadership', 'Scalability'],
        'lead': ['Team Management', 'Technical Leadership', 'Communication', 'Mentoring'],
        'engineer': ['Problem Solving', 'Code Quality', 'Collaboration', 'Testing'],
        'manager': ['People Management', 'Strategy', 'Communication', 'Planning'],
        'devops': ['CI/CD', 'Docker', 'Kubernetes', 'AWS/Azure'],
        'frontend': ['React', 'TypeScript', 'CSS', 'Performance'],
        'backend': ['Node.js', 'Databases', 'APIs', 'Security'],
        'data': ['Python', 'SQL', 'Machine Learning', 'Statistics']
      };
  
      const roleLower = role.toLowerCase();
      for (const [keyword, skills] of Object.entries(skillMap)) {
        if (roleLower.includes(keyword)) return skills;
      }
  
      return ['Technical Skills', 'Communication', 'Problem Solving', 'Collaboration'];
    }
  
    getRecommendedSkills(targetRole) {
      return this.getSkillsForRole(targetRole);
    }
  
    generateRecommendations(skills, targetRole) {
      const recommendations = {
        learning_path: [
          {
            phase: 'Foundation (Months 1-3)',
            focus: 'Core Technical Skills',
            activities: [
              'Master fundamental programming concepts',
              'Build 3-5 portfolio projects',
              'Learn version control (Git)',
              'Understand software development lifecycle'
            ]
          },
          {
            phase: 'Growth (Months 4-6)',
            focus: 'Advanced Frameworks & Tools',
            activities: [
              'Deep dive into modern frameworks',
              'Learn system design principles',
              'Contribute to open source projects',
              'Practice data structures and algorithms'
            ]
          },
          {
            phase: 'Mastery (Months 7-12)',
            focus: 'Specialization & Leadership',
            activities: [
              'Specialize in target role technologies',
              'Build production-ready applications',
              'Develop soft skills and communication',
              'Network with industry professionals'
            ]
          }
        ],
        courses: [
          { title: 'The Complete JavaScript Course', platform: 'Udemy', duration: '69 hours' },
          { title: 'React - The Complete Guide', platform: 'Udemy', duration: '48 hours' },
          { title: 'Node.js Masterclass', platform: 'Coursera', duration: '6 weeks' },
          { title: 'System Design Interview', platform: 'Educative', duration: '40 hours' },
          { title: 'AWS Certified Solutions Architect', platform: 'A Cloud Guru', duration: '30 hours' }
        ],
        projects: [
          'Build a full-stack e-commerce application with payment integration',
          'Create a real-time chat application with WebSockets',
          'Develop a task management system with authentication and authorization',
          'Build a data visualization dashboard with charts and analytics',
          'Create a REST API with comprehensive documentation'
        ],
        networking: [
          'Attend local tech meetups and conferences',
          'Join developer communities on Discord/Slack',
          'Connect with 50+ professionals on LinkedIn',
          'Participate in hackathons and coding challenges',
          'Write technical blog posts about your learnings'
        ],
        certifications: [
          'AWS Certified Developer - Associate',
          'MongoDB Certified Developer',
          'Google Cloud Professional Cloud Architect',
          'Certified Kubernetes Administrator (CKA)',
          'Microsoft Azure Developer Associate'
        ]
      };
  
      return recommendations;
    }
  
    forecastSalary(skills, experience, role, yearsAhead = 5) {
      const baseSalary = this.getBaseSalary(role, experience);
      const forecast = [];
      
      for (let year = 0; year <= yearsAhead; year++) {
        const yearExp = experience + year;
        const salary = this.calculateSalaryForYear(baseSalary, yearExp, skills.length);
        const level = this.getLevelFromExperience(yearExp);
        
        forecast.push({
          year,
          salary: Math.round(salary),
          level,
          role: this.getRoleForYear(role, yearExp)
        });
      }
  
      const annualGrowthRate = 0.12; 
      
      return {
        forecast,
        currentEstimate: forecast[0].salary,
        confidence: 0.75,
        growth_factors: {
          annual_rate: '12%',
          base_salary: `₹${Math.round(baseSalary / 100000)}L`,
          skill_bonus: `₹${Math.round((skills.length * 50000) / 100000)}L per skill`,
          experience_factor: `${experience} years`
        }
      };
    }
  
    getBaseSalary(role, experience) {
      const salaryMap = {
        'junior': 60000,
        'mid-level': 90000,
        'senior': 130000,
        'lead': 160000,
        'principal': 180000,
        'manager': 150000
      };
  
      const roleLower = role.toLowerCase();
      for (const [level, salary] of Object.entries(salaryMap)) {
        if (roleLower.includes(level)) return salary;
      }
  
      return 60000 + (experience * 10000);
    }
  
    calculateSalaryForYear(baseSalary, experience, skillCount) {
      const expMultiplier = 1 + (experience * 0.08);
      const skillMultiplier = 1 + (skillCount * 0.02);
      return baseSalary * expMultiplier * skillMultiplier;
    }
  
    getRoleForYear(role, experience) {
      const level = this.getLevelFromExperience(experience);
      return `${level} ${role}`;
    }
  }
  
  module.exports = new CareerService();