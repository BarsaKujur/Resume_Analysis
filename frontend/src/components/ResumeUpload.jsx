import React, { useState } from 'react';
import axios from 'axios';
import './ResumeUpload.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function ResumeUpload({ onSuccess }) {
  const [file, setFile] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    targetRole: 'Software Engineer'
  });
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      const allowedTypes = ['application/pdf', 'application/msword', 
                           'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                           'text/plain'];
      
      if (!allowedTypes.includes(selectedFile.type)) {
        setError('Please upload PDF, DOC, DOCX, or TXT file');
        return;
      }
      
      if (selectedFile.size > 5 * 1024 * 1024) {
        setError('File size must be less than 5MB');
        return;
      }
      
      setFile(selectedFile);
      setError('');
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!file) {
      setError('Please select a resume file');
      return;
    }

    setUploading(true);
    setError('');

    const uploadData = new FormData();
    uploadData.append('resume', file);
    uploadData.append('name', formData.name);
    uploadData.append('email', formData.email);
    uploadData.append('targetRole', formData.targetRole);

    try {
      const response = await axios.post(`${API_URL}/api/upload-resume`, uploadData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      onSuccess(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="resume-upload-container">
      <div className="upload-card">
        <h2>📄 Upload Your Resume</h2>
        <p className="subtitle">Let AI analyze your skills and predict your career path</p>

        <form onSubmit={handleSubmit} className="upload-form">
          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Aman"
              required
            />
          </div>

          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Aman@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Target Role *</label>
            <select
              name="targetRole"
              value={formData.targetRole}
              onChange={handleInputChange}
              required
            >
              <option value="Software Engineer">Software Engineer</option>
              <option value="Data Scientist">Data Scientist</option>
              <option value="Frontend Developer">Frontend Developer</option>
              <option value="Backend Developer">Backend Developer</option>
              <option value="DevOps Engineer">DevOps Engineer</option>
              <option value="ML Engineer">ML Engineer</option>
              <option value="Data Analyst">Data Analyst</option>
            </select>
          </div>

          <div className="form-group file-upload">
            <label className="file-label">
              <input
                type="file"
                onChange={handleFileChange}
                accept=".pdf,.doc,.docx,.txt"
                style={{ display: 'none' }}
              />
              <div className="file-button">
                {file ? `✓ ${file.name}` : '📎 Choose Resume (PDF/DOC/TXT)'}
              </div>
            </label>
          </div>

          {error && <div className="error-message">{error}</div>}

          <button 
            type="submit" 
            className="submit-button" 
            disabled={uploading}
          >
            {uploading ? '🔄 Analyzing...' : '🚀 Upload & Analyze'}
          </button>
        </form>

        <div className="info-box">
          <h3>What happens next?</h3>
          <ul>
            <li>✓ AI extracts your skills and experience</li>
            <li>✓ Analyzes skill gaps for your target role</li>
            <li>✓ Predicts your career trajectory</li>
            <li>✓ Forecasts salary growth</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ResumeUpload;