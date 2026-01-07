const axios = require('axios');

class JobMarketService {
  constructor() {
    this.aiEngineUrl = process.env.AI_ENGINE_URL || 'http://localhost:5001';
  }

  async getTrendingSkills(limit = 10) {
    try {
      const response = await axios.get(`${this.aiEngineUrl}/api/job-market/trending`, {
        params: { limit }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching trending skills:', error.message);
      return this._getMockTrendingSkills();
    }
  }

  async getJobPostings(role, location, limit = 10) {
    try {
      const response = await axios.get(`${this.aiEngineUrl}/api/job-market/postings`, {
        params: { role, location, limit }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching job postings:', error.message);
      return this._getMockJobPostings();
    }
  }

  async getSkillDemand(skill) {
    try {
      const response = await axios.get(`${this.aiEngineUrl}/api/job-market/skill-demand`, {
        params: { skill }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching skill demand:', error.message);
      return null;
    }
  }

  async getMarketInsights() {
    try {
      const response = await axios.get(`${this.aiEngineUrl}/api/job-market/insights`);
      return response.data;
    } catch (error) {
      console.error('Error fetching market insights:', error.message);
      return this._getMockMarketInsights();
    }
  }

  _getMockTrendingSkills() {
    return [
      { skill: 'Python', demand: 95, growth: 15, avg_salary: 1200000 },
      { skill: 'React', demand: 92, growth: 20, avg_salary: 1100000 },
      { skill: 'AWS', demand: 90, growth: 22, avg_salary: 1400000 }
    ];
  }

  _getMockJobPostings() {
    return [
      {
        title: 'Senior Software Engineer',
        company: 'Tech Corp India',
        location: 'Bangalore',
        salary_range: '15-25 LPA',
        required_skills: ['Python', 'AWS', 'Docker']
      }
    ];
  }

  _getMockMarketInsights() {
    return {
      hiring_trend: 'increasing',
      avg_time_to_hire: '45 days',
      most_hiring_cities: ['Bangalore', 'Hyderabad', 'Pune'],
      hot_roles: ['ML Engineer', 'DevOps Engineer', 'Full Stack Developer']
    };
  }
}

module.exports = new JobMarketService();