
const db = require('../config/database');
const skillService = require('../services/skillService');

exports.analyzeSkills = async (req, res) => {
  try {
    const { userId } = req.body;
    
    if (!userId) {
      return res.status(400).json({ error: 'userId is required' });
    }

    console.log('🔍 Analyzing skills for user:', userId);

    const user = await db.findOne('users', { userId });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const skills = user.skills || [];
    const targetRole = user.targetRole || 'Software Engineer';

    if (skills.length === 0) {
      return res.status(400).json({ 
        error: 'No skills found. Please upload a resume first.' 
      });
    }

    console.log('User skills:', skills);
    console.log('Target role:', targetRole);

    const analysis = skillService.analyzeSkills(skills, targetRole);

    try {
      await db.insert('analyses', {
        userId,
        type: 'skill_analysis',
        data: analysis,
        timestamp: new Date().toISOString()
      });
    } catch (dbError) {
      console.warn('Failed to store analysis:', dbError.message);
    }

    res.json({
      success: true,
      ...analysis
    });

  } catch (error) {
    console.error('Skill analysis error:', error);
    res.status(500).json({ 
      error: 'Failed to analyze skills', 
      details: error.message 
    });
  }
};

exports.getSkillGap = async (req, res) => {
  try {
    const { userId } = req.params;
    
    const user = await db.findOne('users', { userId });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const skills = user.skills || [];
    const targetRole = user.targetRole || 'Software Engineer';

    const analysis = skillService.analyzeSkills(skills, targetRole);

    res.json({
      success: true,
      gapAnalysis: {
        matched: analysis.yourSkills,
        missing: analysis.skillsToLearn,
        matchPercentage: analysis.matchScore
      }
    });

  } catch (error) {
    console.error('Skill gap error:', error);
    res.status(500).json({ 
      error: 'Failed to get skill gap', 
      details: error.message 
    });
  }
};