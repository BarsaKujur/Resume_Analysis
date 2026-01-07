import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './CareerDashboard.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function CareerDashboard({ userId, profile }) {
  const [careerData, setCareerData] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log('CareerDashboard mounted with userId:', userId);
    if (userId) {
      fetchCareerData();
    } else {
      setError('No user ID provided. Please upload a resume first.');
      setLoading(false);
    }
  }, [userId]);

  const fetchCareerData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('Fetching career data for userId:', userId);
      
      const careerResponse = await axios.post(`${API_URL}/api/predict-career`, {
        userId
      });
      
      console.log('Career prediction response:', careerResponse.data);
      
      const recResponse = await axios.get(`${API_URL}/api/recommendations/${userId}`);
      
      console.log('Recommendations response:', recResponse.data);
      
      if (!careerResponse.data || careerResponse.data.probability === undefined) {
        throw new Error('Invalid career data received from server');
      }
      
      setCareerData(careerResponse.data);
      setRecommendations(recResponse.data?.recommendations || null);
      setLoading(false);
    } catch (err) {
      console.error('Career prediction error:', err);
      console.error('Error details:', {
        message: err.message,
        response: err.response?.data,
        status: err.response?.status
      });
      
      let errorMessage = 'Failed to load career data. ';
      
      if (err.response?.status === 404) {
        errorMessage = 'User not found. Please upload a resume first.';
      } else if (err.response?.status === 500) {
        errorMessage = 'Server error: ' + (err.response?.data?.details || 'Please check if your backend is running');
      } else if (err.code === 'ERR_NETWORK') {
        errorMessage = 'Cannot connect to server. Please make sure your backend is running on port 5000.';
      } else {
        errorMessage += err.response?.data?.details || err.message;
      }
      
      setError(errorMessage);
      setLoading(false);
    }
  };

  console.log('Render state:', { loading, error, hasCareerData: !!careerData });

  if (loading) {
    return (
      <div className="career-dashboard">
        <h2>🚀 Your Career Trajectory</h2>
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>Analyzing your career trajectory...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="career-dashboard">
        <h2>🚀 Your Career Trajectory</h2>
        <div className="error-container">
          <h3>⚠️ Error Loading Career Data</h3>
          <p>{error}</p>
          <div style={{ 
            marginTop: '1.5rem', 
            padding: '1.5rem', 
            background: '#f5f5f5', 
            borderRadius: '12px', 
            textAlign: 'left',
            fontSize: '0.95rem'
          }}>
            <strong>🔧 Troubleshooting Steps:</strong>
            <ul style={{ marginTop: '0.75rem', paddingLeft: '1.5rem', lineHeight: '1.8' }}>
              <li>Verify backend server is running: <code>npm start</code> in backend folder</li>
              <li>Check that you've uploaded a resume to create your profile</li>
              <li>Ensure user has skills, experience, and target role in database</li>
              <li>Open browser console (F12) for detailed error messages</li>
              <li>Test API directly: <code>curl http://localhost:5000/api/user/{userId}</code></li>
            </ul>
          </div>
          <button onClick={fetchCareerData} className="retry-button">
            🔄 Retry
          </button>
        </div>
      </div>
    );
  }

  if (!careerData) {
    return (
      <div className="career-dashboard">
        <h2>🚀 Your Career Trajectory</h2>
        <div className="error-container">
          <h3>📊 No Career Data Available</h3>
          <p>Unable to generate career predictions. Please ensure your profile is complete.</p>
          <button onClick={fetchCareerData} className="retry-button">
            🔄 Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="career-dashboard">
      <h2>🚀 Your Career Trajectory</h2>
      
      {careerData.probability !== undefined && (
        <div className="probability-card">
          <h3>Success Probability</h3>
          <div className="probability-meter">
            <div 
              className="probability-fill" 
              style={{ width: `${careerData.probability * 100}%` }}
            />
          </div>
          <p>{Math.round(careerData.probability * 100)}% likely to achieve target role</p>
        </div>
      )}

      {careerData.careerPath && careerData.careerPath.length > 0 && (
        <div className="career-path-section">
          <h3>📈 Career Path</h3>
          <div className="timeline">
            {careerData.careerPath.map((step, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-marker">{idx + 1}</div>
                <div className="timeline-content">
                  <h4>{step.role || 'Role'}</h4>
                  <p className="timeline-year">Year {step.year || 0}</p>
                  {step.probability && (
                    <span className="probability-badge">
                      {Math.round(step.probability * 100)}% probability
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {careerData.timeline && careerData.timeline.length > 0 && (
        <div className="detailed-timeline">
          <h3>🎯 Milestones & Skills</h3>
          {careerData.timeline.map((item, idx) => (
            <div key={idx} className="milestone-card">
              <div className="milestone-header">
                <h4>Year {item.year || 0} - {item.role || 'Role'}</h4>
              </div>
              <div className="milestone-content">
                {item.milestones && item.milestones.length > 0 && (
                  <div className="milestones-list">
                    <strong>Key Milestones:</strong>
                    <ul>
                      {item.milestones.map((milestone, i) => (
                        <li key={i}>{milestone}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {item.skills_to_acquire && item.skills_to_acquire.length > 0 && (
                  <div className="skills-list">
                    <strong>Skills to Acquire:</strong>
                    <div className="skill-tags">
                      {item.skills_to_acquire.map((skill, i) => (
                        <span key={i} className="skill-tag">{skill}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {recommendations && recommendations.learning_path && recommendations.learning_path.length > 0 && (
        <div className="learning-path">
          <h3>📚 Your Learning Path</h3>
          {recommendations.learning_path.map((phase, idx) => (
            <div key={idx} className="phase-card">
              <h4>{phase.phase || 'Phase'}</h4>
              <p className="phase-focus"><strong>Focus:</strong> {phase.focus || 'N/A'}</p>
              {phase.activities && phase.activities.length > 0 && (
                <ul>
                  {phase.activities.map((activity, i) => (
                    <li key={i}>{activity}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {recommendations && (
        <div className="action-items">
          <h3>🎬 Recommended Actions</h3>
          <div className="actions-grid">
            {recommendations.courses && recommendations.courses.length > 0 && (
              <div className="action-card">
                <h4>📖 Courses</h4>
                {recommendations.courses.slice(0, 3).map((course, idx) => (
                  <div key={idx} className="action-item">
                    <strong>{course.title || 'Course'}</strong>
                    <p>{course.platform || ''} {course.duration ? `• ${course.duration}` : ''}</p>
                  </div>
                ))}
              </div>
            )}
            
            {recommendations.projects && recommendations.projects.length > 0 && (
              <div className="action-card">
                <h4>🛠️ Projects</h4>
                {recommendations.projects.slice(0, 3).map((project, idx) => (
                  <div key={idx} className="action-item">• {project}</div>
                ))}
              </div>
            )}
            
            {recommendations.networking && recommendations.networking.length > 0 && (
              <div className="action-card">
                <h4>🤝 Networking</h4>
                {recommendations.networking.slice(0, 3).map((item, idx) => (
                  <div key={idx} className="action-item">• {item}</div>
                ))}
              </div>
            )}
            
            {recommendations.certifications && recommendations.certifications.length > 0 && (
              <div className="action-card">
                <h4>🏆 Certifications</h4>
                {recommendations.certifications.map((cert, idx) => (
                  <div key={idx} className="action-item">• {cert}</div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default CareerDashboard;