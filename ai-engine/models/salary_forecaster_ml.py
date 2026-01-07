import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression, Ridge
from sklearn.preprocessing import StandardScaler
import pickle
import os

class SalaryForecasterML:
    def __init__(self):
        self.base_salaries = {
            'Software Engineer': {
                'Junior': 500000,    
                'Mid-Level': 1200000, 
                'Senior': 2500000     
            },
            'Data Scientist': {
                'Junior': 600000,    
                'Mid-Level': 1500000, 
                'Senior': 3000000     
            },
            'Frontend Developer': {
                'Junior': 450000,      
                'Mid-Level': 1000000, 
                'Senior': 2000000     
            },
            'Backend Developer': {
                'Junior': 500000,    
                'Mid-Level': 1200000, 
                'Senior': 2500000     
            },
            'DevOps Engineer': {
                'Junior': 550000,      
                'Mid-Level': 1400000, 
                'Senior': 2800000     
            },
            'ML Engineer': {
                'Junior': 700000,    
                'Mid-Level': 1800000, 
                'Senior': 3500000     
            },
            'Data Analyst': {
                'Junior': 400000,    
                'Mid-Level': 900000, 
                'Senior': 1800000     
            }
        }
        
        self.skill_values = {
            'high_value': ['Machine Learning', 'Deep Learning', 'System Design', 
                          'Cloud Architecture', 'Kubernetes', 'AWS', 'Azure'],
            'medium_value': ['Python', 'Java', 'React', 'Node.js', 'Docker', 
                            'MongoDB', 'PostgreSQL'],
            'low_value': ['HTML', 'CSS', 'Git', 'Agile']
        }
        
        self.location_multipliers = {
            'Bangalore': 1.2,
            'Hyderabad': 1.15,
            'Pune': 1.15,
            'Mumbai': 1.18,
            'Delhi NCR': 1.18,
            'Chennai': 1.1,
            'Kolkata': 1.05,
            'Other': 1.0
        }
        
        self.company_multipliers = {
            'FAANG': 1.5,     
            'Unicorn': 1.3,  
            'Product': 1.2,   
            'Service': 1.0,   
            'Startup': 0.9     
        }
        self.annual_growth_rate = 0.12  
        self.skill_multiplier = 50000   
        
        
        self.model = self._initialize_model()
        self.scaler = StandardScaler()
    
    def _initialize_model(self):
        """Initialize Linear Regression model"""
        model_path = 'models/salary_model.pkl'
        
        if os.path.exists(model_path):
            with open(model_path, 'rb') as f:
                return pickle.load(f)
        else:
            return Ridge(alpha=1.0)
    
    def forecast_ml(self, skills, experience, role, years_ahead=5, 
                   location='Bangalore', company_tier='Product'):
        """Advanced ML-based salary forecasting"""
        
        skill_score = self._calculate_skill_value(skills)
        level = self._get_level_from_experience(experience)
        normalized_role = self._normalize_role(role)
        
        base_salary = self.base_salaries.get(normalized_role, {}).get(level, 500000)
        
        location_factor = self.location_multipliers.get(location, 1.0)
        company_factor = self.company_multipliers.get(company_tier, 1.0)
        
        current_estimate = self._calculate_ml_salary(
            base_salary,
            skill_score,
            experience,
            location_factor,
            company_factor
        )
        
        forecast_data = self._generate_ml_forecast(
            current_estimate,
            skill_score,
            experience,
            level,
            years_ahead
        )
        
        confidence = self._calculate_ml_confidence(
            experience,
            len(skills),
            skill_score,
            company_tier
        )
        
        insights = self._generate_insights(
            forecast_data,
            current_estimate,
            skill_score,
            years_ahead
        )
        
        return {
            'forecast': forecast_data,
            'confidence': confidence,
            'current_estimate': int(current_estimate),
            'growth_factors': {
                'annual_rate': f"{self.annual_growth_rate * 100}%",
                'skill_bonus': f"₹{int(skill_score):,}",
                'base_salary': f"₹{int(base_salary):,}",
                'location_factor': f"{location_factor}x",
                'company_factor': f"{company_factor}x"
            },
            'insights': insights,
            'breakdown': self._get_salary_breakdown(current_estimate, skill_score)
        }
    
    def _calculate_skill_value(self, skills):
        """Calculate monetary value of skills"""
        total_value = 0
        
        for skill in skills:
            if skill in self.skill_values['high_value']:
                total_value += 150000  
            elif skill in self.skill_values['medium_value']:
                total_value += 75000  
            else:
                total_value += 25000   
        
        return total_value
    
    def _calculate_ml_salary(self, base_salary, skill_score, experience,
                            location_factor, company_factor):
        """Calculate current salary using ML approach"""
        
        salary = base_salary
        
        salary += skill_score
        
        exp_multiplier = 1 + (experience * 0.08)  
        salary *= exp_multiplier
        
        salary *= location_factor
        
        salary *= company_factor
        
        variance = np.random.uniform(-0.05, 0.05)
        salary *= (1 + variance)
        
        return salary
    
    def _generate_ml_forecast(self, current_estimate, skill_score,experience, level, years_ahead):
        """Generate ML-based forecast"""
        forecast_data = []
        
        for year in range(years_ahead + 1):
            base_growth = current_estimate * ((1 + self.annual_growth_rate) ** year)
            
            skill_appreciation = skill_score * (year * 0.1)
            
            future_experience = experience + year
            exp_bonus = future_experience * 20000  
            
            future_level = self._get_level_at_year(level, year)
            level_bonus = self._get_level_bonus(level, future_level)
            
            forecasted_salary = base_growth + skill_appreciation + exp_bonus + level_bonus
            
            variance = np.random.normal(0, 0.03) 
            forecasted_salary *= (1 + variance)
            
            forecasted_salary = round(forecasted_salary / 10000) * 10000
            
            components = self._calculate_components(forecasted_salary)
            
            forecast_data.append({
                'year': year,
                'salary': int(forecasted_salary),
                'level': future_level,
                'components': components,
                'growth_from_previous': self._calculate_growth(forecast_data, forecasted_salary)
            })
        
        return forecast_data
    
    def _get_level_bonus(self, current_level, future_level):
        """Calculate bonus for level transition"""
        level_values = {
            'Junior': 0,
            'Mid-Level': 300000,
            'Senior': 800000,
            'Principal/Lead': 1500000
        }
        
        return level_values.get(future_level, 0) - level_values.get(current_level, 0)
    
    def _calculate_components(self, total_salary):
        """Break down salary into components"""
        return {
            'base': int(total_salary * 0.7),
            'variable': int(total_salary * 0.15),
            'stocks': int(total_salary * 0.10),
            'bonus': int(total_salary * 0.05)
        }
    
    def _calculate_growth(self, forecast_data, current_salary):
        """Calculate growth percentage from previous year"""
        if len(forecast_data) == 0:
            return 0.0
        
        previous_salary = forecast_data[-1]['salary']
        growth = ((current_salary - previous_salary) / previous_salary) * 100
        return round(growth, 2)
    
    def _calculate_ml_confidence(self, experience, skill_count, 
                                 skill_score, company_tier):
        """Calculate forecast confidence using multiple factors"""
        base_confidence = 0.5
        
        if experience >= 5:
            base_confidence += 0.2
        elif experience >= 2:
            base_confidence += 0.1
        
        if skill_count >= 15:
            base_confidence += 0.15
        elif skill_count >= 10:
            base_confidence += 0.1
        elif skill_count >= 5:
            base_confidence += 0.05
        
        if skill_score >= 500000:
            base_confidence += 0.1
        elif skill_score >= 300000:
            base_confidence += 0.05
        
        if company_tier in ['FAANG', 'Unicorn']:
            base_confidence += 0.05
        
        return min(base_confidence, 0.95)
    
    def _generate_insights(self, forecast_data, current_estimate, 
                          skill_score, years_ahead):
        """Generate intelligent insights"""
        final_salary = forecast_data[-1]['salary']
        total_growth = ((final_salary - current_estimate) / current_estimate) * 100
        
        insights = []
        
        if total_growth >= 100:
            insights.append({
                'type': 'excellent',
                'message': f'Expected to more than double your salary in {years_ahead} years',
                })
        elif total_growth >= 50:
            insights.append({
                'type': 'good',
                'message': f'Strong growth potential of {total_growth:.0f}% over {years_ahead} years',
                })
        
        if skill_score >= 500000:
            insights.append({
                'type': 'advantage',
                'message': 'Your high-value skills add ₹5+ LPA to your compensation',
                })
        
        if final_salary >= 3000000:
            insights.append({
                'type': 'milestone',
                'message': 'On track to reach ₹30+ LPA senior compensation',
                })
        elif final_salary >= 2000000:
            insights.append({
                'type': 'milestone',
                'message': 'Projected to reach ₹20+ LPA mid-senior level',
                })
        
        avg_increase = (final_salary - current_estimate) / years_ahead
        insights.append({
            'type': 'info',
            'message': f'Average annual increase: ₹{int(avg_increase/100000)}.{int((avg_increase%100000)/10000)}L',
            })
        
        return insights
    
    def _get_salary_breakdown(self, total_salary, skill_score):
        """Get detailed salary breakdown"""
        return {
            'base_pay': int(total_salary * 0.7),
            'variable_pay': int(total_salary * 0.15),
            'stock_options': int(total_salary * 0.10),
            'annual_bonus': int(total_salary * 0.05),
            'skill_premium': int(skill_score)
        }
    
    def _normalize_role(self, role):
        """Normalize role name"""
        role_lower = role.lower()
        
        for standard_role in self.base_salaries.keys():
            if standard_role.lower() in role_lower:
                return standard_role
        
        return 'Software Engineer'
    
    def _get_level_from_experience(self, experience):
        """Determine level from experience"""
        if experience < 2:
            return 'Junior'
        elif experience < 5:
            return 'Mid-Level'
        else:
            return 'Senior'
    
    def _get_level_at_year(self, current_level, year):
        """Project level at future year"""
        if year <= 2:
            return current_level
        elif year <= 5:
            if current_level == 'Junior':
                return 'Mid-Level'
            else:
                return current_level
        else:
            if current_level == 'Junior':
                return 'Senior'
            elif current_level == 'Mid-Level':
                return 'Senior'
            else:
                return 'Principal/Lead'