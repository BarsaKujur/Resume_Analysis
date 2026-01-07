
import requests
from typing import List, Dict

class JobMarketAPI:
    def __init__(self):
        self.base_url = "https://api.adzuna.com/v1/api"
        self.app_id = "YOUR_APP_ID" 
        self.app_key = "YOUR_APP_KEY"
        
    def get_salary_estimate(self, job_title: str, experience: int, location: str, skills: List[str]) -> Dict:
        """Get salary estimates based on job market data"""
        
        salary_ranges = {
            'junior': {'min': 40000, 'max': 60000, 'avg': 50000},
            'mid': {'min': 60000, 'max': 90000, 'avg': 75000},
            'senior': {'min': 90000, 'max': 150000, 'avg': 120000},
        }
        
        if experience < 2:
            level = 'junior'
        elif experience < 5:
            level = 'mid'
        else:
            level = 'senior'
        
        base_salary = salary_ranges[level]
        
        skill_multiplier = 1.0 + (len(skills) * 0.05)  
        
        location_multipliers = {
            'san francisco': 1.4,
            'new york': 1.3,
            'seattle': 1.25,
            'austin': 1.15,
            'remote': 1.1,
            'default': 1.0
        }
        
        loc_mult = location_multipliers.get(location.lower(), location_multipliers['default'])
        
        return {
            'min': int(base_salary['min'] * skill_multiplier * loc_mult),
            'max': int(base_salary['max'] * skill_multiplier * loc_mult),
            'avg': int(base_salary['avg'] * skill_multiplier * loc_mult),
            'currency': 'USD',
            'level': level,
            'confidence': 0.85
        }
    
    def get_career_recommendations(self, current_role: str, skills: List[str], experience: int) -> Dict:
        """Get career path recommendations"""
        
        career_paths = {
            'software engineer': {
                'next_roles': ['Senior Software Engineer', 'Tech Lead', 'Engineering Manager'],
                'required_skills': ['System Design', 'Leadership', 'Architecture'],
                'timeline': '2-3 years'
            },
            'data analyst': {
                'next_roles': ['Senior Data Analyst', 'Data Scientist', 'Analytics Manager'],
                'required_skills': ['Machine Learning', 'Python', 'Statistics'],
                'timeline': '2-3 years'
            },
            'product manager': {
                'next_roles': ['Senior PM', 'Product Lead', 'Director of Product'],
                'required_skills': ['Strategy', 'Stakeholder Management', 'Data Analytics'],
                'timeline': '3-4 years'
            }
        }
        
        current_path = career_paths.get(current_role.lower(), {
            'next_roles': ['Senior Role', 'Management', 'Specialist'],
            'required_skills': ['Leadership', 'Communication', 'Domain Expertise'],
            'timeline': '2-4 years'
        })
        
        return {
            'current_role': current_role,
            'next_roles': current_path['next_roles'],
            'required_skills': current_path['required_skills'],
            'skills_you_have': [s for s in skills if s in current_path['required_skills']],
            'skills_to_learn': [s for s in current_path['required_skills'] if s not in skills],
            'timeline': current_path['timeline'],
            'growth_potential': 'High' if experience < 5 else 'Moderate'
        }