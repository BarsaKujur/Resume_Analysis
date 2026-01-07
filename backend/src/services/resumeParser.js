const pdf = require('pdf-parse');
const mammoth = require('mammoth');
const fs = require('fs').promises;
const path = require('path');
const natural = require('natural');

class ResumeParser {
  constructor() {
    this.tokenizer = new natural.WordTokenizer();
    
    this.skillsDatabase = [
      'JavaScript', 'Python', 'Java', 'C++', 'C#', 'Ruby', 'Go', 'Rust', 'Swift', 'Kotlin',
      'TypeScript', 'PHP', 'R', 'MATLAB', 'Scala', 'Perl',
      
      'React', 'Angular', 'Vue.js', 'Node.js', 'Express', 'Django', 'Flask', 'Spring Boot',
      'HTML', 'CSS', 'Sass', 'Bootstrap', 'Tailwind', 'jQuery',
      
      'MongoDB', 'MySQL', 'PostgreSQL', 'Redis', 'Oracle', 'SQL Server', 'Cassandra',
      'DynamoDB', 'Firebase', 'Elasticsearch',
      
      'AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'Jenkins', 'Git', 'GitLab',
      'CI/CD', 'Terraform', 'Ansible', 'Linux',
      
      'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'Scikit-learn',
      'Pandas', 'NumPy', 'NLP', 'Computer Vision', 'XGBoost', 'Keras',
      
      'Agile', 'Scrum', 'REST API', 'GraphQL', 'Microservices', 'Testing', 'Unit Testing',
      'Power BI', 'Tableau', 'Excel', 'Data Analysis', 'Statistics'
    ];
    
    this.roleKeywords = {
      'Software Engineer': ['software', 'developer', 'engineer', 'programming'],
      'Data Scientist': ['data science', 'machine learning', 'analytics', 'statistics'],
      'Frontend Developer': ['frontend', 'react', 'angular', 'vue', 'ui'],
      'Backend Developer': ['backend', 'api', 'server', 'database'],
      'Full Stack Developer': ['full stack', 'fullstack', 'full-stack'],
      'DevOps Engineer': ['devops', 'ci/cd', 'deployment', 'infrastructure'],
      'ML Engineer': ['machine learning', 'ml', 'ai', 'deep learning'],
      'Data Analyst': ['data analyst', 'analytics', 'reporting', 'bi']
    };
  }

  async parseResume(filePath) {
    const ext = path.extname(filePath).toLowerCase();
    let text = '';

    try {
      if (ext === '.pdf') {
        const dataBuffer = await fs.readFile(filePath);
        const data = await pdf(dataBuffer);
        text = data.text;
      } else if (ext === '.docx' || ext === '.doc') {
        const buffer = await fs.readFile(filePath);
        const result = await mammoth.extractRawText({ buffer });
        text = result.value;
      } else if (ext === '.txt') {
        text = await fs.readFile(filePath, 'utf-8');
      } else {
        throw new Error('Unsupported file format');
      }

      const name = this.extractName(text);
      const email = this.extractEmail(text);
      const phone = this.extractPhone(text);
      const skills = this.extractSkills(text);
      const experience = this.extractExperience(text);
      const currentRole = this.extractCurrentRole(text);
      const education = this.extractEducation(text);

      return {
        text,
        name,
        email,
        phone,
        skills,
        experience,
        currentRole,
        education
      };
    } catch (error) {
      console.error('Parse error:', error);
      throw error;
    }
  }

  extractName(text) {
    const lines = text.split('\n').filter(line => line.trim());
    if (lines.length > 0) {
      const firstLine = lines[0].trim();
      if (/^[A-Z][a-z]+ [A-Z][a-z]+( [A-Z][a-z]+)?$/.test(firstLine)) {
        return firstLine;
      }
    }
    return 'Unknown';
  }

  extractEmail(text) {
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
    const match = text.match(emailRegex);
    return match ? match[0] : '';
  }

  extractPhone(text) {
    const phoneRegex = /(\+?\d{1,3}[-.\s]?)?(\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4}/;
    const match = text.match(phoneRegex);
    return match ? match[0] : '';
  }

  extractSkills(text) {
    const textLower = text.toLowerCase();
    const foundSkills = [];
  
    this.skillsDatabase.forEach(skill => {
      const skillLower = skill.toLowerCase();
      const skillVariations = [
        skillLower,
        skillLower.replace(/\.js$/, ''), 
        skillLower.replace(/\s+/g, ''),   
      ];
  
      for (const variation of skillVariations) {
        if (textLower.includes(variation)) {
          foundSkills.push(skill);
          break;
        }
      }
    });
  
    if (foundSkills.length === 0) {
      console.log('No skills found, adding defaults for beginner');
      
      if (textLower.includes('student') || textLower.includes('fresher') || 
          textLower.includes('graduate') || textLower.includes('btech') || 
          textLower.includes('engineer')) {
        foundSkills.push('Programming', 'Problem Solving', 'Communication');
      }
    }
  
    return [...new Set(foundSkills)];
  }
  
  extractExperience(text) {
    const patterns = [
      /(\d+)\+?\s*years?/i,
      /(\d+)\+?\s*yrs?/i,
      /experience:\s*(\d+)/i
    ];
  
    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match) {
        return parseInt(match[1]);
      }
    }
  
    const textLower = text.toLowerCase();
    if (textLower.includes('fresher') || 
        textLower.includes('entry level') || 
        textLower.includes('no experience') ||
        textLower.includes('student') ||
        textLower.includes('recent graduate')) {
      return 0;
    }
  
    const jobCount = (text.match(/\d{4}\s*-\s*\d{4}/g) || []).length;
    
    return jobCount > 0 ? jobCount * 2 : 0;
  }

  extractCurrentRole(text) {
    const lines = text.split('\n');
    
    for (const [role, keywords] of Object.entries(this.roleKeywords)) {
      for (const keyword of keywords) {
        if (text.toLowerCase().includes(keyword)) {
          return role;
        }
      }
    }

    for (let i = 0; i < Math.min(10, lines.length); i++) {
      const line = lines[i].toLowerCase();
      if (line.includes('engineer') || line.includes('developer') || 
          line.includes('analyst') || line.includes('scientist')) {
        return lines[i].trim();
      }
    }

    return 'Not specified';
  }

  extractEducation(text) {
    const degrees = ['bachelor', 'master', 'phd', 'mba', 'bs', 'ms', 'ba', 'ma'];
    const education = [];
    
    const lines = text.toLowerCase().split('\n');
    for (const line of lines) {
      for (const degree of degrees) {
        if (line.includes(degree)) {
          education.push(line.trim());
          break;
        }
      }
    }
    
    return education;
  }
}

module.exports = new ResumeParser();