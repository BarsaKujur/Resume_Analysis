import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './SalaryForecast.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function SalaryForecast({ userId, profile }) {
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [yearsAhead, setYearsAhead] = useState(5);
  const [error, setError] = useState('');

  useEffect(() => {
    if (userId) {
      fetchForecast();
    } else {
      setError('No user ID provided');
      setLoading(false);
    }
  }, [userId, yearsAhead]);

  const fetchForecast = async () => {
    try {
      setLoading(true);
      setError('');
      
      console.log('💰 Fetching salary forecast for userId:', userId);
      
      const response = await axios.post(`${API_URL}/api/forecast-salary`, {
        userId,
        yearsAhead
      });
      
      console.log('✅ Salary forecast response:', response.data);
      setForecastData(response.data);
    } catch (err) {
      console.error('❌ Failed to fetch salary forecast:', err);
      
      let errorMessage = 'Failed to load salary forecast. ';
      if (err.response?.status === 404) {
        errorMessage = 'User not found. Please upload a resume first.';
      } else if (err.response?.status === 500) {
        errorMessage = 'Server error: ' + (err.response?.data?.details || 'Please check backend');
      } else if (err.code === 'ERR_NETWORK') {
        errorMessage = 'Cannot connect to server. Make sure backend is running on port 5000.';
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const formatShortCurrency = (value) => {
    if (value >= 10000000) {
      return `₹${(value / 10000000).toFixed(1)}Cr`;
    } else if (value >= 100000) {
      return `₹${(value / 100000).toFixed(1)}L`;
    } else if (value >= 1000) {
      return `₹${(value / 1000).toFixed(0)}K`;
    }
    return `₹${value}`;
  };

  if (loading) {
    return (
      <div className="salary-forecast">
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>💰 Calculating salary forecast...</p>
        </div>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="salary-forecast">
        <div className="error-container">
          <h3>⚠️ Error</h3>
          <p>{error}</p>
          <button onClick={fetchForecast} className="retry-button">
            🔄 Retry
          </button>
        </div>
      </div>
    );
  }
  
  if (!forecastData || !forecastData.forecast) {
    return (
      <div className="salary-forecast">
        <div className="error-container">
          <h3>📊 No forecast data available</h3>
          <p>Unable to generate salary forecast. Please complete your profile.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="salary-forecast">
      <div className="forecast-header">
        <h2>💰 Salary Growth Forecast</h2>
        <div className="year-selector">
          <label>Forecast Period:</label>
          <select value={yearsAhead} onChange={(e) => setYearsAhead(Number(e.target.value))}>
            <option value={3}>3 Years</option>
            <option value={5}>5 Years</option>
            <option value={10}>10 Years</option>
          </select>
        </div>
      </div>

      <div className="current-estimate">
        <h3>Current Estimated Salary</h3>
        <div className="big-number">
          {formatCurrency(forecastData.currentEstimate)}
        </div>
        <p className="confidence">
          {Math.round((forecastData.confidence || 0.75) * 100)}% confidence based on {profile?.experience || 0} years experience
        </p>
      </div>

      {forecastData.growth_factors && (
        <div className="growth-factors">
          <h3>📊 Growth Factors</h3>
          <div className="factors-grid">
            <div className="factor-card">
              <span className="factor-icon">📈</span>
              <span className="factor-label">Annual Growth Rate</span>
              <span className="factor-value">{forecastData.growth_factors.annual_rate || '12%'}</span>
            </div>
            <div className="factor-card">
              <span className="factor-icon">💼</span>
              <span className="factor-label">Base Salary</span>
              <span className="factor-value">{forecastData.growth_factors.base_salary || 'N/A'}</span>
            </div>
            <div className="factor-card">
              <span className="factor-icon">⭐</span>
              <span className="factor-label">Skill Bonus</span>
              <span className="factor-value">{forecastData.growth_factors.skill_bonus || 'N/A'}</span>
            </div>
            <div className="factor-card">
              <span className="factor-icon">🎯</span>
              <span className="factor-label">Experience</span>
              <span className="factor-value">{forecastData.growth_factors.experience_factor || 'N/A'}</span>
            </div>
          </div>
        </div>
      )}

      <div className="chart-container">
        <h3>📈 Projected Salary Growth</h3>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={forecastData.forecast}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="year" 
              label={{ value: 'Years', position: 'insideBottom', offset: -5 }}
              stroke="#666"
            />
            <YAxis 
              tickFormatter={(value) => formatShortCurrency(value)}
              label={{ value: 'Salary (INR)', angle: -90, position: 'insideLeft' }}
              stroke="#666"
            />
            <Tooltip 
              formatter={(value) => formatCurrency(value)}
              labelFormatter={(year) => `Year ${year}`}
              contentStyle={{
                background: 'white',
                border: '2px solid #667eea',
                borderRadius: '8px'
              }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="salary" 
              stroke="#667eea" 
              strokeWidth={3}
              dot={{ fill: '#667eea', r: 6 }}
              activeDot={{ r: 8 }}
              name="Projected Salary"
              animationDuration={1500}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="forecast-table">
        <h3>📊 Detailed Breakdown</h3>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Year</th>
                <th>Level</th>
                <th>Projected Salary</th>
                <th>Growth from Previous</th>
              </tr>
            </thead>
            <tbody>
              {forecastData.forecast.map((item, idx) => {
                const previousSalary = idx > 0 ? forecastData.forecast[idx - 1].salary : item.salary;
                const growth = ((item.salary - previousSalary) / previousSalary * 100);
                
                return (
                  <tr key={idx}>
                    <td>Year {item.year}</td>
                    <td><span className="level-badge">{item.level || 'N/A'}</span></td>
                    <td className="salary-cell">{formatCurrency(item.salary)}</td>
                    <td className={growth > 0 ? 'positive' : ''}>
                      {idx > 0 ? `+${growth.toFixed(1)}%` : '-'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="insights">
        <h3>💡 Key Insights</h3>
        <div className="insights-grid">
          <div className="insight-card">
            <div className="insight-icon">🎯</div>
            <div className="insight-content">
              <strong>Target Salary</strong>
              <p>{formatCurrency(forecastData.forecast[forecastData.forecast.length - 1].salary)} in {yearsAhead} years</p>
            </div>
          </div>
          
          <div className="insight-card">
            <div className="insight-icon">📈</div>
            <div className="insight-content">
              <strong>Total Growth</strong>
              <p>{(((forecastData.forecast[forecastData.forecast.length - 1].salary - forecastData.currentEstimate) / 
                forecastData.currentEstimate) * 100).toFixed(1)}% over {yearsAhead} years</p>
            </div>
          </div>
          
          <div className="insight-card">
            <div className="insight-icon">💵</div>
            <div className="insight-content">
              <strong>Average Annual Increase</strong>
              <p>{formatCurrency((forecastData.forecast[forecastData.forecast.length - 1].salary - 
                forecastData.currentEstimate) / yearsAhead)} per year</p>
            </div>
          </div>

          <div className="insight-card">
            <div className="insight-icon">🏆</div>
            <div className="insight-content">
              <strong>Peak Level</strong>
              <p>{forecastData.forecast[forecastData.forecast.length - 1].level || 'Senior'}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="market-note">
        <strong>📌 Note:</strong> Salaries are based on Indian IT market standards (Bangalore, Hyderabad, Pune). 
        Actual salaries may vary based on company size, location, and individual performance. 
        This forecast assumes consistent skill development and career progression.
      </div>
    </div>
  );
}

export default SalaryForecast;