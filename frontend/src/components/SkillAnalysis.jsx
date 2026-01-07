import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './SkillAnalysis.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function SkillAnalysis({ userId }) {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (userId) {
      fetchAnalysis();
    }
  }, [userId]);

  const fetchAnalysis = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await axios.post(`${API_URL}/api/analyze-skills`, {
        userId
      });

      if (!response.data) {
        throw new Error('No data received from server');
      }

      setAnalysis(response.data);
    } catch (err) {
      console.error('Skill analysis error:', err);
      setError(err.response?.data?.message || err.message || 'Failed to analyze skills');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <div className="loading-text">🔍 Analyzing your skills...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h3>⚠️ Error</h3>
        <p>{error}</p>
        <button onClick={fetchAnalysis} className="retry-button">
          🔄 Retry
        </button>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="error-container">
        <h3>📊 No Analysis Available</h3>
        <p>Please upload a resume first to analyze your skills.</p>
      </div>
    );
  }

  const matchScore = analysis.matchScore || analysis.match_score || 0;
  const yourSkills = analysis.yourSkills || analysis.matched_skills || [];
  const skillsToLearn = analysis.skillsToLearn || analysis.missing_skills || [];
  const learningRoadmap = analysis.learningRoadmap || analysis.learning_roadmap || [];

  return (
    <div className="skill-analysis-container">
      <div className="skill-gap-section">
        <h2>🔍 Skill Gap Analysis</h2>
        
        <div className="match-score-container">
          <div className="match-score-label">Match Score</div>
          <div className="progress-bar-container">
            <div 
              className="progress-bar-fill" 
              style={{ width: `${matchScore}%` }}
            >
              <div className="progress-percentage">{matchScore}%</div>
            </div>
          </div>
        </div>

        {yourSkills.length > 0 && (
          <div className="skills-section">
            <div className="skills-header">
              ✅ Your Skills <span className="skills-count">({yourSkills.length})</span>
            </div>
            <div className="skills-grid">
              {yourSkills.map((skill, idx) => (
                <div key={idx} className="skill-badge">
                  {skill}
                </div>
              ))}
            </div>
          </div>
        )}

        {skillsToLearn.length > 0 && (
          <div className="skills-section skills-to-learn-section">
            <div className="skills-header">
              🎯 Skills to Learn <span className="skills-count">({skillsToLearn.length})</span>
            </div>
            <div className="skills-grid">
              {skillsToLearn.map((skill, idx) => (
                <div key={idx} className="skill-badge">
                  {skill}
                </div>
              ))}
            </div>
          </div>
        )}

        {learningRoadmap.length > 0 && (
          <div className="learning-roadmap">
            <h3>📚 Your Learning Roadmap</h3>
            <p className="roadmap-subtitle">Focus on these skills to reach your target role:</p>
            
            <div className="roadmap-list">
              {learningRoadmap.map((item, idx) => (
                <div key={idx} className="roadmap-item">
                  <div className="roadmap-header">
                    <span className="roadmap-number">#{idx + 1}</span>
                    <h4 className="roadmap-skill-name">{item.skill || item.name}</h4>
                    <span className={`priority-badge ${(item.priority || 'medium').toLowerCase()}`}>
                      {item.priority || 'MEDIUM'}
                    </span>
                  </div>
                  
                  <div className="roadmap-details">
                    {item.timeEstimate && (
                      <div className="time-estimate">
                        Time needed: {item.timeEstimate}
                      </div>
                    )}
                    
                    {item.resources && item.resources.length > 0 && (
                      <div className="learning-resources">
                        <div className="learning-resources-title">Learning Resources:</div>
                        <ul className="resources-list">
                          {item.resources.map((resource, ridx) => (
                            <li key={ridx}>{resource}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="skill-analysis-footer">
        • Data-Driven Career Intelligence
      </div>
    </div>
  );
}

export default SkillAnalysis;