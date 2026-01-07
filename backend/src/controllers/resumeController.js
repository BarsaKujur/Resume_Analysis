const { v4: uuidv4 } = require('uuid');
const db = require('../config/database');
const resumeParser = require('../services/resumeParser');
const axios = require('axios');
const path = require('path');
const fs = require('fs');

exports.uploadResume = async (req, res) => {
  try {
    console.log('📄 Resume upload request received');
    console.log('File:', req.file);
    console.log('Body:', req.body);

    if (!req.file) {
      console.error('❌ No file uploaded');
      return res.status(400).json({ 
        error: 'No file uploaded',
        details: 'Please select a resume file (PDF, DOC, DOCX, or TXT)'
      });
    }

    // Validate file exists
    if (!fs.existsSync(req.file.path)) {
      console.error('❌ File not found at path:', req.file.path);
      return res.status(400).json({ 
        error: 'File upload failed',
        details: 'File was not saved correctly'
      });
    }

    const userId = req.body.userId || uuidv4();
    const { name, email, targetRole } = req.body;

    console.log('✅ File uploaded successfully:', req.file.filename);
    console.log('👤 User ID:', userId);
    console.log('🎯 Target Role:', targetRole);

    // Parse resume
    console.log('🔍 Parsing resume...');
    let parsedData;
    try {
      parsedData = await resumeParser.parseResume(req.file.path);
      console.log('✅ Resume parsed successfully');
      console.log('📊 Extracted skills:', parsedData.skills);
    } catch (parseError) {
      console.error('❌ Resume parsing error:', parseError);
      return res.status(500).json({ 
        error: 'Failed to parse resume',
        details: parseError.message
      });
    }

    // Create/Update user profile
    const userProfile = {
      userId,
      name: name || parsedData.name || 'Unknown',
      email: email || parsedData.email || '',
      resumePath: req.file.path,
      skills: parsedData.skills || [],
      experience: parsedData.experience || 0,
      currentRole: parsedData.currentRole || 'Not specified',
      targetRole: targetRole || '',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    console.log('💾 Saving user profile...');
    
    try {
      const existingUser = await db.findOne('users', { userId });
      
      if (existingUser) {
        await db.updateOne('users', { userId }, userProfile);
        console.log('✅ User profile updated');
      } else {
        await db.create('users', userProfile);
        console.log('✅ User profile created');
      }
    } catch (dbError) {
      console.error('❌ Database error:', dbError);
      return res.status(500).json({ 
        error: 'Failed to save profile',
        details: dbError.message
      });
    }

    // Send to AI engine for skill extraction (optional, with fallback)
    let aiAnalysis = { extractedSkills: parsedData.skills };
    
    try {
      console.log('🤖 Calling AI engine...');
      const aiResponse = await axios.post(
        `${process.env.AI_ENGINE_URL}/api/extract-skills`,
        {
          text: parsedData.text || '',
          skills: parsedData.skills || []
        },
        { timeout: 10000 }
      );
      aiAnalysis = aiResponse.data;
      console.log('✅ AI analysis complete');
    } catch (aiError) {
      console.warn('⚠️ AI engine unavailable, using parsed skills only');
      console.warn('AI Error:', aiError.message);
    }

    console.log('✅ Upload complete!');

    res.json({
      success: true,
      userId,
      profile: userProfile,
      aiAnalysis
    });

  } catch (error) {
    console.error('❌ Upload error:', error);
    res.status(500).json({ 
      error: 'Failed to process resume',
      details: error.message
    });
  }
};

exports.getUserProfile = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await db.findOne('users', { userId });
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const analyses = await db.findAll('analyses', { userId });
    
    res.json({
      success: true,
      profile: user,
      analyses
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Failed to fetch user profile' });
  }
};