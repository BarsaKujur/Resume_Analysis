import numpy as np

class SalaryForecaster:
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
        
        self.annual_growth_rate = 0.12  
        self.skill_multiplier = 50000   
    
    def forecast(self, skills, experience, role, years_ahead=5):
        """Forecast salary growth in INR"""
       
        normalized_role = self._normalize_role(role)
        level = self._get_level_from_experience(experience)
        
        base_salary = self.base_salaries.get(normalized_role, {}).get(level, 500000)
        
        skill_bonus = len(skills) * self.skill_multiplier
        current_estimate = base_salary + skill_bonus
        
        forecast_data = []
        for year in range(years_ahead + 1):
            forecasted_salary = current_estimate * ((1 + self.annual_growth_rate) ** year)
            
            variance = np.random.normal(0, 0.03) 
            forecasted_salary *= (1 + variance)
            
            forecasted_salary = round(forecasted_salary / 10000) * 10000
            
            forecast_data.append({
                'year': year,
                'salary': int(forecasted_salary),
                'level': self._get_level_at_year(level, year)
            })
        
        confidence = self._calculate_confidence(experience, len(skills))
        
        return {
            'forecast': forecast_data,
            'confidence': confidence,
            'current_estimate': int(current_estimate),
            'growth_factors': {
                'annual_rate': f"{self.annual_growth_rate * 100}%",
                'skill_bonus': f"₹{skill_bonus:,}",
                'base_salary': f"₹{base_salary:,}"
            }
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
    
    def _calculate_confidence(self, experience, skill_count):
        """Calculate forecast confidence"""
        base_confidence = 0.6
        
        if experience >= 5:
            base_confidence += 0.15
        elif experience >= 2:
            base_confidence += 0.1
        
        if skill_count >= 10:
            base_confidence += 0.15
        elif skill_count >= 5:
            base_confidence += 0.1
        
        return min(base_confidence, 0.9) 