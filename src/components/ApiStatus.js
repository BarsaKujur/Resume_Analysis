import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './ApiStatus.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function ApiStatus() {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkStatus();
  }, []);

  const checkStatus = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/system/system-status`);
      setStatus(response.data);
    } catch (error) {
      setStatus({ overall: 'error', error: error.message });
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="api-status loading">Checking API status...</div>;

  return (
    <div className="api-status-container">
      <h3>🔍 System Status</h3>
      
      <div className={`overall-status ${status.overall}`}>
        <span className="status-icon">
          {status.overall === 'healthy' ? '✅' : '⚠️'}
        </span>
        <span>Overall: {status.overall}</span>
      </div>

      {status.services && (
        <div className="services-list">
          {Object.entries(status.services).map(([name, service]) => (
            <div key={name} className={`service-item ${service.status}`}>
              <div className="service-header">
                <span className="service-icon">
                  {service.status === 'healthy' ? '✅' : '❌'}
                </span>
                <span className="service-name">{name.replace(/_/g, ' ')}</span>
              </div>
              
              {service.status === 'healthy' && (
                <div className="service-details">
                  {service.using_real_apis !== undefined && (
                    <div className="detail">
                      Real APIs: {service.using_real_apis ? '✅ Enabled' : '❌ Disabled'}
                    </div>
                  )}
                  {service.source && (
                    <div className="detail">
                      Source: <strong>{service.source}</strong>
                    </div>
                  )}
                  {service.type && (
                    <div className="detail">
                      Type: {service.type}
                    </div>
                  )}
                </div>
              )}
              
              {service.status === 'error' && (
                <div className="service-error">{service.error}</div>
              )}
            </div>
          ))}
        </div>
      )}

      <button onClick={checkStatus} className="refresh-button">
        🔄 Refresh Status
      </button>
    </div>
  );
}

export default ApiStatus;