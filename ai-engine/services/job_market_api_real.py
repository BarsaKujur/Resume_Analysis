# import requests
# import json
# import os
# from datetime import datetime, timedelta
# from dotenv import load_dotenv

# load_dotenv()

# class RealJobMarketAPI:
#     def __init__(self):
#         self.rapidapi_key = os.getenv('RAPIDAPI_KEY', '825d7bf1damsh9fd0faa4e82dac6p143ecajsn3d9298df6f7e')
    
#         self.use_mock = (self.rapidapi_key == '825d7bf1damsh9fd0faa4e82dac6p143ecajsn3d9298df6f7e')
        
#         if self.use_mock:
#             print("Using mock data. Configure API keys to use real data.")
#             from services.job_market_api import JobMarketAPI
#             self.mock_api = JobMarketAPI()
#         else:
#             print(f"RapidAPI configured (Key: ...{self.rapidapi_key[-4:]})")
    
#     def get_trending_skills(self, limit=10):
#         """Get trending skills from real job postings"""
#         if self.use_mock:
#             return self.mock_api.get_trending_skills(limit)
        
#         try:
#             jobs = self.get_job_postings(limit=50)
            
#             skills_count = {}
#             for job in jobs:
#                 description = job.get('description', '').lower()
                
#                 skill_keywords = [
#                     'python', 'java', 'javascript', 'react', 'node.js', 
#                     'aws', 'docker', 'kubernetes', 'machine learning', 
#                     'sql', 'mongodb', 'typescript', 'angular', 'vue.js'
#                 ]
                
#                 for skill in skill_keywords:
#                     if skill in description:
#                         skills_count[skill] = skills_count.get(skill, 0) + 1
            
#             trending = []
#             for skill, count in sorted(skills_count.items(), key=lambda x: x[1], reverse=True)[:limit]:
#                 demand = min((count / len(jobs)) * 100, 100)
#                 trending.append({
#                     'skill': skill.title(),
#                     'demand': round(demand, 2),
#                     'growth': self._estimate_growth(skill),
#                     'avg_salary': self._estimate_salary(skill)
#                 })
            
#             return trending
            
#         except Exception as e:
#             print(f"Error fetching trending skills: {e}")
#             return self._get_mock_trending()
    
#     def get_job_postings(self, role=None, location='India', limit=10):
#         """Get real job postings from RapidAPI JSearch"""
#         if self.use_mock:
#             return self.mock_api.get_job_postings(role, location, limit)
        
#         try:
#             url = "https://jsearch.p.rapidapi.com/search"
            
#             query = f"{role or 'software engineer'} in {location}"
            
#             querystring = {
#                 "query": query,
#                 "page": "1",
#                 "num_pages": "1",
#                 "date_posted": "month"
#             }
            
#             headers = {
#                 "X-RapidAPI-Key": self.rapidapi_key,
#                 "X-RapidAPI-Host": "jsearch.p.rapidapi.com"
#             }
            
#             print(f"📡 Calling RapidAPI for: {query}")
#             response = requests.get(url, headers=headers, params=querystring, timeout=10)
#             response.raise_for_status()
            
#             data = response.json()
#             jobs = []
            
#             for job in data.get('data', [])[:limit]:
#                 min_salary = job.get('job_min_salary', 0)
#                 max_salary = job.get('job_max_salary', 0)
                
#                 if min_salary and min_salary < 100000:  
#                     min_salary *= 83
#                     max_salary *= 83
                
#                 salary_range = 'Not disclosed'
#                 if min_salary and max_salary:
#                     salary_range = f"₹{min_salary/100000:.1f}L - ₹{max_salary/100000:.1f}L"
                
#                 jobs.append({
#                     'id': job.get('job_id'),
#                     'title': job.get('job_title'),
#                     'company': job.get('employer_name', 'Not specified'),
#                     'location': job.get('job_city', location),
#                     'salary_range': salary_range,
#                     'description': (job.get('job_description', '') or '')[:200] + '...',
#                     'posted_date': job.get('job_posted_at_datetime_utc', 'Recently'),
#                     'url': job.get('job_apply_link', ''),
#                     'employment_type': job.get('job_employment_type', 'Full-time')
#                 })
            
#             print(f"Fetched {len(jobs)} real jobs from RapidAPI")
#             return jobs
            
#         except Exception as e:
#             print(f"RapidAPI error: {e}")
#             return self._get_mock_jobs()
    
#     def get_skill_demand(self, skill):
#         """Get real demand for a specific skill"""
#         if self.use_mock:
#             return self.mock_api.get_skill_demand(skill)
        
#         try:
#             jobs = self.get_job_postings(role=skill, limit=30)
            
#             demand_count = sum(1 for job in jobs if skill.lower() in job.get('description', '').lower())
            
#             demand_score = min((demand_count / len(jobs)) * 100, 100) if jobs else 50
            
#             return {
#                 'skill': skill,
#                 'demand_score': round(demand_score, 2),
#                 'total_jobs': len(jobs),
#                 'jobs_requiring_skill': demand_count,
#                 'growth_rate': self._estimate_growth(skill),
#                 'avg_salary': self._estimate_salary(skill),
#                 'status': 'Very High' if demand_score > 80 else 'High' if demand_score > 60 else 'Moderate'
#             }
            
#         except Exception as e:
#             print(f"Error getting skill demand: {e}")
#             return self._get_mock_skill_demand(skill)
    
#     def get_market_insights(self):
#         """Get comprehensive market insights"""
#         if self.use_mock:
#             return self.mock_api.get_market_insights()
        
#         try:
#             tech_jobs = self.get_job_postings(role='software engineer', limit=50)
            
#             insights = {
#                 'total_job_postings': len(tech_jobs),
#                 'hiring_trend': 'increasing' if len(tech_jobs) > 30 else 'stable',
#                 'avg_time_to_hire': '45 days',
#                 'most_hiring_cities': self._extract_top_cities(tech_jobs),
#                 'hot_roles': self._extract_hot_roles(tech_jobs),
#                 'data_freshness': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
#                 'source': 'RapidAPI JSearch'
#             }
            
#             return insights
            
#         except Exception as e:
#             print(f"Error getting market insights: {e}")
#             return self._get_mock_insights()
    
#     def get_salary_data(self, role, location='India'):
#         """Get salary data"""
#         return self._get_mock_salary_data(role)
    
#     def _estimate_growth(self, skill):
#         """Estimate growth rate for a skill"""
#         growth_map = {
#             'machine learning': 30, 'ai': 30, 'python': 20,
#             'kubernetes': 28, 'docker': 25, 'aws': 22,
#             'react': 20, 'typescript': 25, 'node.js': 18
#         }
#         return growth_map.get(skill.lower(), 15)
    
#     def _estimate_salary(self, skill):
#         """Estimate salary for a skill"""
#         salary_map = {
#             'machine learning': 1800000, 'ai': 1800000,
#             'python': 1200000, 'aws': 1400000,
#             'kubernetes': 1500000, 'react': 1100000
#         }
#         return salary_map.get(skill.lower(), 1000000)
    
#     def _extract_top_cities(self, jobs):
#         """Extract top hiring cities"""
#         cities = {}
#         for job in jobs:
#             location = job.get('location', 'Unknown')
#             if location and location != 'Unknown':
#                 cities[location] = cities.get(location, 0) + 1
        
#         return sorted(cities.keys(), key=lambda x: cities[x], reverse=True)[:5] if cities else ['Bangalore', 'Hyderabad', 'Pune']
    
#     def _extract_hot_roles(self, jobs):
#         """Extract most common job roles"""
#         roles = {}
#         for job in jobs:
#             title = job.get('title', 'Unknown')
#             if title and title != 'Unknown':
#                 roles[title] = roles.get(title, 0) + 1
        
#         return sorted(roles.keys(), key=lambda x: roles[x], reverse=True)[:5] if roles else ['Software Engineer', 'Data Scientist', 'DevOps Engineer']
    
#     def _get_mock_trending(self):
#         return [
#             {'skill': 'Python', 'demand': 95, 'growth': 15, 'avg_salary': 1200000},
#             {'skill': 'React', 'demand': 92, 'growth': 20, 'avg_salary': 1100000},
#             {'skill': 'AWS', 'demand': 90, 'growth': 22, 'avg_salary': 1400000}
#         ]
    
#     def _get_mock_jobs(self):
#         return [
#             {
#                 'title': 'Software Engineer',
#                 'company': 'Tech Corp',
#                 'location': 'Bangalore',
#                 'salary_range': '10-15 LPA',
#                 'description': 'Looking for Python developer...',
#                 'posted_date': 'Recently'
#             }
#         ]
    
#     def _get_mock_skill_demand(self, skill):
#         return {
#             'skill': skill,
#             'demand_score': 75,
#             'total_jobs': 100,
#             'jobs_requiring_skill': 75,
#             'growth_rate': 15,
#             'avg_salary': 1200000,
#             'status': 'High'
#         }
    
#     def _get_mock_insights(self):
#         return {
#             'hiring_trend': 'increasing',
#             'avg_time_to_hire': '45 days',
#             'most_hiring_cities': ['Bangalore', 'Hyderabad', 'Pune'],
#             'hot_roles': ['Software Engineer', 'Data Scientist', 'DevOps Engineer']
#         }
    
#     def _get_mock_salary_data(self, role):
#         return {
#             'role': role,
#             'current_avg': 1200000,
#             'trend': 'increasing',
#             'yoy_growth': 12
#         }

import requests
import json
import os
from datetime import datetime
from dotenv import load_dotenv

load_dotenv()

class RealJobMarketAPI:
    def __init__(self):
        # RapidAPI credentials only
        self.rapidapi_key = os.getenv('RAPIDAPI_KEY', '')
        
        # Check if API is configured
        self.use_real_api = bool(self.rapidapi_key and self.rapidapi_key != '')
        
        if not self.use_real_api:
            print("RapidAPI key not found. Using mock data.")
            from services.job_market_api import JobMarketAPI
            self.mock_api = JobMarketAPI()
        else:
            print(f"RapidAPI configured (Key ends with: ...{self.rapidapi_key[-6:]})")
    
    def get_trending_skills(self, limit=10):
        """Get trending skills from real job postings"""
        if not self.use_real_api:
            return self.mock_api.get_trending_skills(limit)
        
        try:
            jobs = self.get_job_postings(limit=50)
            
            skills_count = {}
            skill_keywords = [
                'python', 'java', 'javascript', 'react', 'node.js', 
                'aws', 'docker', 'kubernetes', 'machine learning', 
                'sql', 'mongodb', 'typescript', 'angular', 'vue.js',
                'git', 'api', 'cloud', 'devops', 'agile'
            ]
            
            for job in jobs:
                description = str(job.get('description', '')).lower()
                for skill in skill_keywords:
                    if skill in description:
                        skills_count[skill] = skills_count.get(skill, 0) + 1
            
            # Convert to trending format
            trending = []
            total_jobs = max(len(jobs), 1)
            
            for skill, count in sorted(skills_count.items(), key=lambda x: x[1], reverse=True)[:limit]:
                demand = min((count / total_jobs) * 100, 100)
                trending.append({
                    'skill': skill.title(),
                    'demand': round(demand, 2),
                    'growth': self._estimate_growth(skill),
                    'avg_salary': self._estimate_salary(skill)
                })
            
            return trending if trending else self._get_mock_trending()
            
        except Exception as e:
            print(f"Error fetching trending skills: {e}")
            return self._get_mock_trending()
    
    def get_job_postings(self, role=None, location='India', limit=10):
        """Get real job postings from RapidAPI JSearch"""
        if not self.use_real_api:
            return self.mock_api.get_job_postings(role, location, limit)
        
        try:
            url = "https://jsearch.p.rapidapi.com/search"
            
            query = f"{role or 'software engineer'} in {location}"
            
            querystring = {
                "query": query,
                "page": "1",
                "num_pages": "1",
                "date_posted": "month"
            }
            
            headers = {
                "X-RapidAPI-Key": self.rapidapi_key,
                "X-RapidAPI-Host": "jsearch.p.rapidapi.com"
            }
            
            print(f"📡 Calling RapidAPI JSearch for: {query}")
            response = requests.get(url, headers=headers, params=querystring, timeout=15)
            response.raise_for_status()
            
            data = response.json()
            
            if 'data' not in data:
                print(f"⚠️ No job data in response. Using mock data.")
                return self._get_mock_jobs(role, location)
            
            jobs = []
            for job in data.get('data', [])[:limit]:
                min_salary = job.get('job_min_salary', 0)
                max_salary = job.get('job_max_salary', 0)
                
                # Convert USD to INR if needed (values < 100k likely USD)
                if min_salary and min_salary < 100000:
                    min_salary *= 83
                    max_salary *= 83
                
                salary_range = 'Not disclosed'
                if min_salary and max_salary:
                    salary_range = f"₹{min_salary/100000:.1f}L - ₹{max_salary/100000:.1f}L"
                
                jobs.append({
                    'id': job.get('job_id', ''),
                    'title': job.get('job_title', 'Not specified'),
                    'company': job.get('employer_name', 'Not specified'),
                    'location': job.get('job_city', location) or location,
                    'salary_range': salary_range,
                    'description': (job.get('job_description', '') or '')[:200] + '...',
                    'posted_date': job.get('job_posted_at_datetime_utc', 'Recently'),
                    'url': job.get('job_apply_link', ''),
                    'employment_type': job.get('job_employment_type', 'Full-time')
                })
            
            print(f"Fetched {len(jobs)} real jobs from RapidAPI")
            return jobs if jobs else self._get_mock_jobs(role, location)
            
        except requests.exceptions.RequestException as e:
            print(f"RapidAPI connection error: {e}")
            return self._get_mock_jobs(role, location)
        except Exception as e:
            print(f"RapidAPI error: {e}")
            return self._get_mock_jobs(role, location)
    
    def get_skill_demand(self, skill):
        """Get demand for a specific skill"""
        if not self.use_real_api:
            return self.mock_api.get_skill_demand(skill)
        
        try:
            jobs = self.get_job_postings(role=skill, limit=30)
            
            if not jobs or len(jobs) == 0:
                return self._get_mock_skill_demand(skill)
            
            demand_count = sum(1 for job in jobs if skill.lower() in str(job.get('description', '')).lower())
            demand_score = min((demand_count / len(jobs)) * 100, 100)
            
            return {
                'skill': skill,
                'demand_score': round(demand_score, 2),
                'total_jobs': len(jobs),
                'jobs_requiring_skill': demand_count,
                'growth_rate': self._estimate_growth(skill),
                'avg_salary': self._estimate_salary(skill),
                'status': 'Very High' if demand_score > 80 else 'High' if demand_score > 60 else 'Moderate'
            }
            
        except Exception as e:
            print(f"Error getting skill demand: {e}")
            return self._get_mock_skill_demand(skill)
    
    def get_market_insights(self):
        """Get market insights"""
        if not self.use_real_api:
            return self.mock_api.get_market_insights()
        
        try:
            tech_jobs = self.get_job_postings(role='software engineer', limit=50)
            
            insights = {
                'total_job_postings': len(tech_jobs),
                'hiring_trend': 'increasing' if len(tech_jobs) > 30 else 'stable',
                'avg_time_to_hire': '45 days',
                'most_hiring_cities': self._extract_top_cities(tech_jobs),
                'hot_roles': self._extract_hot_roles(tech_jobs),
                'data_freshness': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
                'source': 'RapidAPI JSearch'
            }
            
            return insights
            
        except Exception as e:
            print(f"Error getting insights: {e}")
            return self._get_mock_insights()
    
    def get_salary_data(self, role, location='India'):
        """Get salary data (estimated from jobs)"""
        return self._get_mock_salary_data(role)
    
    # Helper methods
    def _estimate_growth(self, skill):
        growth_map = {
            'machine learning': 30, 'ai': 30, 'python': 20,
            'kubernetes': 28, 'docker': 25, 'aws': 22,
            'react': 20, 'typescript': 25, 'node.js': 18,
            'cloud': 25, 'devops': 22
        }
        return growth_map.get(skill.lower(), 15)
    
    def _estimate_salary(self, skill):
        salary_map = {
            'machine learning': 1800000, 'ai': 1800000,
            'python': 1200000, 'aws': 1400000,
            'kubernetes': 1500000, 'react': 1100000,
            'docker': 1300000, 'cloud': 1400000
        }
        return salary_map.get(skill.lower(), 1000000)
    
    def _extract_top_cities(self, jobs):
        cities = {}
        for job in jobs:
            location = str(job.get('location', 'Unknown'))
            if location and location != 'Unknown':
                cities[location] = cities.get(location, 0) + 1
        
        return sorted(cities.keys(), key=lambda x: cities[x], reverse=True)[:5] if cities else ['Bangalore', 'Hyderabad', 'Pune']
    
    def _extract_hot_roles(self, jobs):
        roles = {}
        for job in jobs:
            title = str(job.get('title', 'Unknown'))
            if title and title != 'Unknown':
                roles[title] = roles.get(title, 0) + 1
        
        return sorted(roles.keys(), key=lambda x: roles[x], reverse=True)[:5] if roles else ['Software Engineer', 'Data Scientist']
    
    # Mock fallbacks
    def _get_mock_trending(self):
        return [
            {'skill': 'Python', 'demand': 95, 'growth': 15, 'avg_salary': 1200000},
            {'skill': 'React', 'demand': 92, 'growth': 20, 'avg_salary': 1100000},
            {'skill': 'AWS', 'demand': 90, 'growth': 22, 'avg_salary': 1400000},
            {'skill': 'Docker', 'demand': 85, 'growth': 25, 'avg_salary': 1300000},
            {'skill': 'Node.js', 'demand': 82, 'growth': 18, 'avg_salary': 1150000}
        ]
    
    def _get_mock_jobs(self, role='Software Engineer', location='India'):
        return [
            {
                'title': f'{role}',
                'company': 'Tech Corp India',
                'location': location,
                'salary_range': '10-15 LPA',
                'description': f'Looking for {role} with Python skills...',
                'posted_date': 'Recently',
                'url': '',
                'employment_type': 'Full-time'
            }
        ]
    
    def _get_mock_skill_demand(self, skill):
        return {
            'skill': skill,
            'demand_score': 75,
            'total_jobs': 100,
            'jobs_requiring_skill': 75,
            'growth_rate': 15,
            'avg_salary': 1200000,
            'status': 'High'
        }
    
    def _get_mock_insights(self):
        return {
            'hiring_trend': 'increasing',
            'avg_time_to_hire': '45 days',
            'most_hiring_cities': ['Bangalore', 'Hyderabad', 'Pune'],
            'hot_roles': ['Software Engineer', 'Data Scientist', 'DevOps Engineer']
        }
    
    def _get_mock_salary_data(self, role):
        return {
            'role': role,
            'current_avg': 1200000,
            'trend': 'increasing',
            'yoy_growth': 12
        }