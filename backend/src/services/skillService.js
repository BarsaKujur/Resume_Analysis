
class SkillService {
    constructor() {
      this.targetRoleSkills = {
        'Software Engineer': [
          'JavaScript', 'Python', 'Java', 'Git', 'HTML', 'CSS',
          'React', 'Node.js', 'SQL', 'REST API', 'Testing', 'Agile'
        ],
        'Senior Software Engineer': [
          'JavaScript', 'Python', 'Java', 'C++', 'System Design',
          'React', 'Node.js', 'MongoDB', 'PostgreSQL', 'Docker',
          'Kubernetes', 'AWS', 'Microservices', 'Architecture', 'Leadership'
        ],
        'Frontend Developer': [
          'JavaScript', 'TypeScript', 'React', 'Vue', 'Angular',
          'HTML', 'CSS', 'SASS', 'Webpack', 'Performance Optimization',
          'Responsive Design', 'Testing'
        ],
        'Backend Developer': [
          'Node.js', 'Python', 'Java', 'Go', 'Express', 'Django',
          'REST API', 'GraphQL', 'SQL', 'MongoDB', 'Redis',
          'Microservices', 'Docker', 'Security'
        ],
        'Full Stack Developer': [
          'JavaScript', 'TypeScript', 'React', 'Node.js', 'Express',
          'MongoDB', 'PostgreSQL', 'REST API', 'HTML', 'CSS',
          'Docker', 'Git', 'Testing', 'CI/CD'
        ],
        'Data Scientist': [
          'Python', 'R', 'SQL', 'Pandas', 'NumPy', 'TensorFlow',
          'PyTorch', 'Machine Learning', 'Statistics', 'Data Visualization',
          'Jupyter', 'scikit-learn'
        ],
        'DevOps Engineer': [
          'Docker', 'Kubernetes', 'Jenkins', 'Git', 'Linux',
          'AWS', 'Azure', 'Terraform', 'Ansible', 'CI/CD',
          'Monitoring', 'Python', 'Bash'
        ]
      };
  
      this.skillPriorities = {
        'JavaScript': { priority: 'HIGH', time: '1-2 months' },
        'Python': { priority: 'HIGH', time: '1-2 months' },
        'React': { priority: 'HIGH', time: '2-3 months' },
        'Node.js': { priority: 'HIGH', time: '1-2 months' },
        'TypeScript': { priority: 'MEDIUM', time: '2-3 weeks' },
        'Docker': { priority: 'MEDIUM', time: '3-4 weeks' },
        'Kubernetes': { priority: 'MEDIUM', time: '1-2 months' },
        'AWS': { priority: 'MEDIUM', time: '2-3 months' },
        'MongoDB': { priority: 'MEDIUM', time: '3-4 weeks' },
        'PostgreSQL': { priority: 'MEDIUM', time: '3-4 weeks' },
        'GraphQL': { priority: 'LOW', time: '2-3 weeks' },
        'Redis': { priority: 'LOW', time: '1-2 weeks' },
        'System Design': { priority: 'HIGH', time: '2-3 months' },
        'Data Structures': { priority: 'HIGH', time: '1-2 months' },
        'Algorithms': { priority: 'HIGH', time: '2-3 months' },
        'REST API': { priority: 'HIGH', time: '3-6 months' },
        'Testing': { priority: 'MEDIUM', time: '2-4 weeks' },
        'CI/CD': { priority: 'MEDIUM', time: '2-3 weeks' },
        'Agile': { priority: 'LOW', time: '1-2 weeks' },
        'OOP': { priority: 'MEDIUM', time: '2-3 months' }
      };
    }
  
    analyzeSkills(userSkills, targetRole) {
      const normalizedUserSkills = userSkills.map(s => this.normalizeSkill(s));
      const requiredSkills = this.getRequiredSkills(targetRole);
      const normalizedRequired = requiredSkills.map(s => this.normalizeSkill(s));
  
      const matchedSkills = userSkills.filter(skill => 
        normalizedRequired.includes(this.normalizeSkill(skill))
      );
  
      const missingSkills = requiredSkills.filter(skill => 
        !normalizedUserSkills.includes(this.normalizeSkill(skill))
      );
  
      const matchScore = requiredSkills.length > 0 
        ? Math.round((matchedSkills.length / requiredSkills.length) * 100)
        : 0;
  
      const learningRoadmap = this.generateLearningRoadmap(missingSkills);
  
      return {
        matchScore,
        yourSkills: matchedSkills,
        skillsToLearn: missingSkills,
        learningRoadmap,
        totalRequired: requiredSkills.length,
        totalMatched: matchedSkills.length
      };
    }
  
    normalizeSkill(skill) {
      return skill.toLowerCase().trim().replace(/[.\-_]/g, '');
    }
  
    getRequiredSkills(targetRole) {
      const normalizedRole = Object.keys(this.targetRoleSkills).find(role =>
        role.toLowerCase().includes(targetRole.toLowerCase()) ||
        targetRole.toLowerCase().includes(role.toLowerCase())
      );
  
      return this.targetRoleSkills[normalizedRole] || this.targetRoleSkills['Software Engineer'];
    }
  
    generateLearningRoadmap(missingSkills) {
      return missingSkills.slice(0, 7).map(skill => {
        const skillInfo = this.skillPriorities[skill] || {
          priority: 'MEDIUM',
          time: '1-2 months'
        };
  
        return {
          skill,
          priority: skillInfo.priority,
          timeEstimate: skillInfo.time,
          resources: this.getResourcesForSkill(skill)
        };
      });
    }
  
    getResourcesForSkill(skill) {
      const resourceMap = {
        'JavaScript': [
          'Coursera: JavaScript Specialization',
          'Udemy: Complete JavaScript Course',
          'Official JavaScript Documentation'
        ],
        'Python': [
          'Coursera: Python for Everybody',
          'Udemy: Complete Python Bootcamp',
          'Official Python Tutorial'
        ],
        'React': [
          'React Official Documentation',
          'Udemy: React - The Complete Guide',
          'Frontend Masters: Complete React'
        ],
        'Node.js': [
          'Node.js Official Documentation',
          'Udemy: Node.js Masterclass',
          'Coursera: Server-side Development with Node.js'
        ],
        'Data Structures': [
          'Coursera: Data Structures Specialization',
          'Udemy: Complete Data Structures Course',
          'LeetCode Practice Problems'
        ],
        'Algorithms': [
          'Coursera: Algorithms Specialization',
          'Udemy: Complete Algorithms Course',
          'Official Algorithms Documentation'
        ],
        'System Design': [
          'System Design Primer (GitHub)',
          'Educative: Grokking System Design',
          'ByteByteGo YouTube Channel'
        ],
        'REST API': [
          'Coursera: REST API Specialization',
          'Udemy: Complete REST API Course',
          'Official REST API Documentation'
        ],
        'Testing': [
          'Udemy: Testing JavaScript Applications',
          'Jest Documentation',
          'Testing Library Docs'
        ],
        'Docker': [
          'Docker Official Documentation',
          'Udemy: Docker Mastery',
          'Coursera: Introduction to Docker'
        ],
        'AWS': [
          'AWS Training and Certification',
          'A Cloud Guru: AWS Certified Solutions Architect',
          'Udemy: AWS Certified Developer'
        ],
        'MongoDB': [
          'MongoDB University',
          'Udemy: Complete MongoDB Course',
          'Official MongoDB Documentation'
        ],
        'OOP': [
          'Coursera: OOP Specialization',
          'Udemy: Complete OOP Course',
          'Official OOP Documentation'
        ],
        'Agile': [
          'Scrum.org Training',
          'Coursera: Agile Development',
          'Atlassian Agile Coach'
        ]
      };
  
      return resourceMap[skill] || [
        `Coursera: ${skill} Specialization`,
        `Udemy: Complete ${skill} Course`,
        `Official ${skill} Documentation`
      ];
    }
  }
  
  module.exports = new SkillService();