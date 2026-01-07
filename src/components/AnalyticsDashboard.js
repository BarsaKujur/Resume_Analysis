import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, RadarChart, Radar,
  AreaChart, Area, ScatterChart, Scatter, ComposedChart,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  Cell, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';
import './AnalyticsDashboard.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const COLORS = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#00f2fe', '#43e97b', '#fa709a', '#fee140'];

function AnalyticsDashboard({ userId, profile }) {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchAnalytics();
  }, [userId]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/analytics/dashboard/${userId}`);
      setAnalytics(response.data);
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">📊 Loading analytics dashboard...</div>;
  if (!analytics) return <div className="error">No analytics data available</div>;

  return (
    <div className="analytics-dashboard">
      <div className="dashboard-header">
        <h2>📊 Career Intelligence Analytics</h2>
        <div className="dashboard-tabs">
          <button 
            className={activeTab === 'overview' ? 'active' : ''}
            onClick={() => setActiveTab('overview')}
          >
            📈 Overview
          </button>
          <button 
            className={activeTab === 'skills' ? 'active' : ''}
            onClick={() => setActiveTab('skills')}
          >
            🎯 Skills Analysis
          </button>
          <button 
            className={activeTab === 'career' ? 'active' : ''}
            onClick={() => setActiveTab('career')}
          >
            🚀 Career Path
          </button>
          <button 
            className={activeTab === 'market' ? 'active' : ''}
            onClick={() => setActiveTab('market')}
          >
            🌐 Market Trends
          </button>
        </div>
      </div>

      {activeTab === 'overview' && <OverviewTab analytics={analytics} />}
      {activeTab === 'skills' && <SkillsTab analytics={analytics} />}
      {activeTab === 'career' && <CareerTab analytics={analytics} />}
      {activeTab === 'market' && <MarketTab analytics={analytics} />}
    </div>
  );
}

function OverviewTab({ analytics }) {
  return (
    <div className="tab-content">
      <div className="kpi-cards">
        <div className="kpi-card">
          <div className="kpi-icon">🎯</div>
          <div className="kpi-content">
            <h3>Skill Match</h3>
            <div className="kpi-value">{analytics.overview.skillMatch}%</div>
            <div className="kpi-label">Match with target role</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon">💰</div>
          <div className="kpi-content">
            <h3>Current Salary</h3>
            <div className="kpi-value">₹{(analytics.overview.currentSalary / 100000).toFixed(1)}L</div>
            <div className="kpi-label">Estimated annual</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon">📈</div>
          <div className="kpi-content">
            <h3>5-Year Growth</h3>
            <div className="kpi-value">{analytics.overview.projectedGrowth}%</div>
            <div className="kpi-label">Salary projection</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon">🚀</div>
          <div className="kpi-content">
            <h3>Career Progress</h3>
            <div className="kpi-value">{analytics.overview.careerProgress}%</div>
            <div className="kpi-label">To next level</div>
          </div>
        </div>
      </div>
      <div className="chart-card">
        <h3>Career & Salary Trajectory</h3>
        <ResponsiveContainer width="100%" height={350}>
          <ComposedChart data={analytics.trajectory}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <Area 
              yAxisId="left"
              type="monotone" 
              dataKey="salary" 
              fill="#667eea" 
              stroke="#667eea" 
              name="Salary (₹)"
            />
            <Line 
              yAxisId="right"
              type="monotone" 
              dataKey="skillLevel" 
              stroke="#43e97b" 
              name="Skill Level"
              strokeWidth={2}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-grid">
        <div className="chart-card">
          <h3>Skills by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={analytics.skillsByCategory}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {analytics.skillsByCategory.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Skill Proficiency</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analytics.skillProficiency}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="skill" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="current" fill="#667eea" name="Your Level" />
              <Bar dataKey="required" fill="#43e97b" name="Required" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function SkillsTab({ analytics }) {
  return (
    <div className="tab-content">
      <div className="chart-card">
        <h3>Skill Gap Analysis (Radar View)</h3>
        <ResponsiveContainer width="100%" height={400}>
          <RadarChart data={analytics.skillGapRadar}>
            <PolarGrid />
            <PolarAngleAxis dataKey="skill" />
            <PolarRadiusAxis angle={90} domain={[0, 100]} />
            <Radar name="Your Skills" dataKey="current" stroke="#667eea" fill="#667eea" fillOpacity={0.6} />
            <Radar name="Required" dataKey="required" stroke="#43e97b" fill="#43e97b" fillOpacity={0.3} />
            <Legend />
            <Tooltip />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-card">
        <h3>Market Demand for Your Skills</h3>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={analytics.trendingSkills} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis dataKey="skill" type="category" width={150} />
            <Tooltip />
            <Legend />
            <Bar dataKey="marketDemand" fill="#667eea" name="Market Demand %" />
            <Bar dataKey="growth" fill="#43e97b" name="Growth Rate %" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-card">
        <h3>Skills vs Salary Impact</h3>
        <ResponsiveContainer width="100%" height={350}>
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="demand" name="Market Demand" unit="%" />
            <YAxis dataKey="salaryImpact" name="Salary Impact" unit="₹" />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} />
            <Legend />
            <Scatter name="Your Skills" data={analytics.skillValue} fill="#667eea" />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      <div className="priority-list">
        <h3>Learning Priority Roadmap</h3>
        {analytics.learningPriority.map((item, idx) => (
          <div key={idx} className={`priority-item priority-${item.priority}`}>
            <div className="priority-header">
              <span className="priority-rank">#{idx + 1}</span>
              <h4>{item.skill}</h4>
              <span className={`priority-badge ${item.priority}`}>
                {item.priority.toUpperCase()}
              </span>
            </div>
            <div className="priority-details">
              <div className="detail-item">
                <span className="detail-label">Market Demand:</span>
                <span className="detail-value">{item.demand}%</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Salary Boost:</span>
                <span className="detail-value">+₹{(item.salaryBoost / 100000).toFixed(1)}L</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Learning Time:</span>
                <span className="detail-value">{item.timeEstimate}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CareerTab({ analytics }) {
  return (
    <div className="tab-content">
      <div className="chart-card">
        <h3>Career Progression Path</h3>
        <div className="career-tree">
          {analytics.careerTree.map((level, idx) => (
            <div key={idx} className="career-level">
              <div className="level-info">
                <h4>Year {level.year}</h4>
                <div className="level-badge">{level.level}</div>
              </div>
              <div className="roles-container">
                {level.roles.map((role, roleIdx) => (
                  <div key={roleIdx} className="role-card">
                    <h5>{role.title}</h5>
                    <div className="role-probability">
                      {(role.probability * 100).toFixed(0)}% probability
                    </div>
                    <div className="role-salary">
                      ₹{(role.salary / 100000).toFixed(1)}L - ₹{(role.salaryMax / 100000).toFixed(1)}L
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="chart-card">
        <h3>Milestone Timeline</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={analytics.milestones}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Area type="monotone" dataKey="completed" stackId="1" stroke="#43e97b" fill="#43e97b" name="Completed" />
            <Area type="monotone" dataKey="upcoming" stackId="1" stroke="#667eea" fill="#667eea" name="Upcoming" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-card">
        <h3>Success Factors Impact</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={analytics.successFactors}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="factor" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="currentScore" fill="#667eea" name="Current Score" />
            <Bar dataKey="targetScore" fill="#43e97b" name="Target Score" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function MarketTab({ analytics }) {
  return (
    <div className="tab-content">
      <div className="chart-card">
        <h3>Job Market Trends</h3>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={analytics.marketTrends}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="jobPostings" stroke="#667eea" strokeWidth={2} name="Job Postings" />
            <Line type="monotone" dataKey="avgSalary" stroke="#43e97b" strokeWidth={2} name="Avg Salary (₹L)" />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="chart-card">
        <h3>Salary Trends by Location</h3>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={analytics.salaryByLocation}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="location" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="avgSalary" fill="#667eea" name="Average Salary (₹L)" />
            <Bar dataKey="hiringRate" fill="#43e97b" name="Hiring Rate" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="heatmap-card">
        <h3>Industry Skill Demand Heatmap</h3>
        <div className="heatmap">
          {analytics.industryDemand.map((row, rowIdx) => (
            <div key={rowIdx} className="heatmap-row">
              <div className="heatmap-label">{row.industry}</div>
              {row.skills.map((skill, skillIdx) => (
                <div 
                  key={skillIdx} 
                  className="heatmap-cell"
                  style={{
                    backgroundColor: `rgba(102, 126, 234, ${skill.demand / 100})`,
                    color: skill.demand > 50 ? 'white' : 'black'
                  }}
                  title={`${skill.name}: ${skill.demand}%`}
                >
                  {skill.demand}%
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="chart-card">
        <h3>Top Companies Hiring</h3>
        <div className="companies-list">
          {analytics.topCompanies.map((company, idx) => (
            <div key={idx} className="company-item">
              <div className="company-rank">#{idx + 1}</div>
              <div className="company-info">
                <h4>{company.name}</h4>
                <p>{company.openings} open positions</p>
              </div>
              <div className="company-salary">
                ₹{(company.avgSalary / 100000).toFixed(1)}L
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AnalyticsDashboard;