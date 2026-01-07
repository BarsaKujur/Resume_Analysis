
const db = require('../config/database');
const careerService = require('../services/careerService');
const recommendationService = require('../services/recommendationService');

exports.predictCareer = async (req, res) => {
  try {
    const { userId } = req.body;
    
    if (!userId) {
      return res.status(400).json({ error: 'userId is required' });
    }

    const user = await db.findOne('users', { userId });
    if (!user) {
      return res.status(404).json({ 
        error: 'User not found',
        message: 'Please upload a resume first to create your profile.'
      });
    }

    console.log('Predicting career for:', user.name || userId);

    const skills = user.skills || [];
    const experience = user.experience || 0;
    const currentRole = user.currentRole || 'Software Engineer';
    const targetRole = user.targetRole || 'Senior Software Engineer';

    if (skills.length === 0) {
      return res.status(400).json({
        error: 'No skills found',
        message: 'Please upload a resume to extract your skills first.'
      });
    }

    console.log('User profile:', {
      skills: skills.length,
      experience,
      currentRole,
      targetRole
    });

    const prediction = careerService.predictCareer(
      skills,
      experience,
      currentRole,
      targetRole
    );

    console.log('Career prediction generated successfully');

    res.json({
      success: true,
      careerPath: prediction.careerPath,
      timeline: prediction.timeline,
      probability: prediction.probability
    });

  } catch (error) {
    console.error('Career prediction error:', error);
    res.status(500).json({ 
      error: 'Failed to predict career', 
      details: error.message 
    });
  }
};

exports.forecastSalary = async (req, res) => {
  try {
    const { userId, yearsAhead } = req.body;
    
    if (!userId) {
      return res.status(400).json({ error: 'userId is required' });
    }

    const user = await db.findOne('users', { userId });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    console.log('💰 Forecasting salary for:', user.name || userId);

    const skills = user.skills || [];
    const experience = user.experience || 0;
    const role = user.targetRole || user.currentRole || 'Software Engineer';

    const forecast = careerService.forecastSalary(
      skills,
      experience,
      role,
      yearsAhead || 5
    );

    res.json({
      success: true,
      forecast: forecast.forecast,
      confidence: forecast.confidence,
      currentEstimate: forecast.currentEstimate,
      growthFactors: forecast.growth_factors
    });

  } catch (error) {
    console.error('Salary forecast error:', error);
    res.status(500).json({ 
      error: 'Failed to forecast salary', 
      details: error.message 
    });
  }
};

exports.getRecommendations = async (req, res) => {
  try {
    const { userId } = req.params;
    
    if (!userId) {
      return res.status(400).json({ error: 'userId is required' });
    }

    const user = await db.findOne('users', { userId });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    console.log('Getting recommendations for:', user.name || userId);

    const skills = user.skills || [];
    const targetRole = user.targetRole || 'Senior Software Engineer';
    const experience = user.experience || 0;
    const currentRole = user.currentRole || 'Software Engineer';

    const careerPath = careerService.predictCareer(
      skills,
      experience,
      currentRole,
      targetRole
    );
    const recommendations = recommendationService.generateRecommendations(
      skills,
      targetRole,
      careerPath
    );

    res.json({
      success: true,
      recommendations
    });

  } catch (error) {
    console.error('Recommendations error:', error);
    res.status(500).json({ 
      error: 'Failed to get recommendations', 
      details: error.message 
    });
  }
};

exports.exportPowerBI = async (req, res) => {
  try {
    const users = await db.findAll('users');
    const analyses = await db.findAll('analyses');
    
    const powerBIData = users.map(user => {
      const userAnalyses = analyses.filter(a => a.userId === user.userId);
      return {
        userId: user.userId,
        name: user.name,
        currentRole: user.currentRole,
        targetRole: user.targetRole,
        skillCount: user.skills?.length || 0,
        experience: user.experience || 0,
        analyses: userAnalyses
      };
    });

    res.json(powerBIData);
  } catch (error) {
    console.error('PowerBI export error:', error);
    res.status(500).json({ 
      error: 'Failed to export data',
      details: error.message 
    });
  }
};