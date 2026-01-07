import React, { useState } from 'react';
import './App.css';
import ResumeUpload from './components/ResumeUpload';
import SkillAnalysis from './components/SkillAnalysis';
import CareerDashboard from './components/CareerDashboard';
import SalaryForecast from './components/SalaryForecast';
import AnalyticsDashboard from './components/AnalyticsDashboard';

function App() {
  const [userId, setUserId] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [activeTab, setActiveTab] = useState('upload');

  const handleUploadSuccess = (data) => {
    setUserId(data.userId);
    setUserProfile(data.profile);
    setActiveTab('analysis');
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🎯 AI Career Intelligence Platform</h1>
        <p>Your personalized career trajectory & skill gap analysis</p>
      </header>

      <nav className="tab-navigation">
        <button 
          className={activeTab === 'upload' ? 'active' : ''}
          onClick={() => setActiveTab('upload')}
        >
          📄 Upload Resume
        </button>
        <button 
          className={activeTab === 'analysis' ? 'active' : ''}
          onClick={() => setActiveTab('analysis')}
          disabled={!userId}
        >
          🔍 Skill Analysis
        </button>
        <button 
          className={activeTab === 'career' ? 'active' : ''}
          onClick={() => setActiveTab('career')}
          disabled={!userId}
        >
          🚀 Career Path
        </button>
        <button 
          className={activeTab === 'salary' ? 'active' : ''}
          onClick={() => setActiveTab('salary')}
          disabled={!userId}
        >
          💰 Salary Forecast
        </button>
        <button 
  className={activeTab === 'analytics' ? 'active' : ''}
  onClick={() => setActiveTab('analytics')}
  disabled={!userId}
>
  📊 Analytics
</button>
      </nav>

      <main className="app-content">
        {activeTab === 'upload' && (
          <ResumeUpload onSuccess={handleUploadSuccess} />
        )}
        
        {activeTab === 'analysis' && userId && (
          <SkillAnalysis userId={userId} profile={userProfile} />
        )}
        
        {activeTab === 'career' && userId && (
          <CareerDashboard userId={userId} profile={userProfile} />
        )}
        
        {activeTab === 'salary' && userId && (
          <SalaryForecast userId={userId} profile={userProfile} />
        )}
        {activeTab === 'analytics' && userId && (
  <AnalyticsDashboard userId={userId} profile={userProfile} />
)}
      </main>

      <footer className="app-footer">
        <p>• Data-Driven Career Intelligence</p>
      </footer>
    </div>
  );
}

export default App;