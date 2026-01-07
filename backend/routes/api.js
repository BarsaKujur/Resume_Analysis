const express = require('express');
const router = express.Router();
const axios = require('axios');

// Check if AI Engine and APIs are working
router.get('/system-status', async (req, res) => {
  const status = {
    timestamp: new Date().toISOString(),
    services: {}
  };

  // Check AI Engine
  try {
    const aiResponse = await axios.get(`${process.env.AI_ENGINE_URL}/health`, { timeout: 5000 });
    status.services.ai_engine = {
      status: 'healthy',
      using_real_apis: aiResponse.data.using_real_apis || false,
      details: aiResponse.data
    };
  } catch (error) {
    status.services.ai_engine = {
      status: 'error',
      error: error.message
    };
  }

  // Check Real API status
  try {
    const apiResponse = await axios.get(`${process.env.AI_ENGINE_URL}/api/job-market/trending?limit=2`, { timeout: 10000 });
    status.services.job_market_api = {
      status: 'healthy',
      source: apiResponse.data.source,
      sample_data: apiResponse.data.trending_skills ? apiResponse.data.trending_skills[0] : null
    };
  } catch (error) {
    status.services.job_market_api = {
      status: 'error',
      error: error.message
    };
  }

  // Check Database
  const db = require('../config/database');
  try {
    const testQuery = await db.findAll('users');
    status.services.database = {
      status: 'healthy',
      type: process.env.USE_MONGODB === 'true' ? 'MongoDB' : 'File-based',
      user_count: testQuery.length
    };
  } catch (error) {
    status.services.database = {
      status: 'error',
      error: error.message
    };
  }

  // Overall status
  const allHealthy = Object.values(status.services).every(s => s.status === 'healthy');
  status.overall = allHealthy ? 'healthy' : 'degraded';

  res.json(status);
});

module.exports = router;