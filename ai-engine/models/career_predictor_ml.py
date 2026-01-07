import numpy as np
import pandas as pd
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.preprocessing import LabelEncoder
import pickle
import os

class CareerPredictorML:
    def __init__(self):
        self.role_encoder = LabelEncoder()
        self.level_encoder = LabelEncoder()
        
        self.career_paths = {
            'Software Engineer': {
                'Junior': [
                    {'role': 'Mid-Level Software Engineer', 'probability': 0.85, 'years': 2},
                    {'role': 'Backend Developer', 'probability': 0.75, 'years': 2},
                    {'role': 'Frontend Developer', 'probability': 0.70, 'years': 2}
                ],
                'Mid-Level': [
                    {'role': 'Senior Software Engineer', 'probability': 0.80, 'years': 3},
                    {'role': 'Tech Lead', 'probability': 0.65, 'years': 3},
                    {'role': 'Full Stack Developer', 'probability': 0.70, 'years': 2}
                ],
                'Senior': [
                    {'role': 'Staff Engineer', 'probability': 0.60, 'years': 4},
                    {'role': 'Engineering Manager', 'probability': 0.55, 'years': 3},
                    {'role': 'Principal Engineer', 'probability': 0.50, 'years': 5}
                ]
            },
            'Data Scientist': {
                'Junior': [
                    {'role': 'Data Scientist', 'probability': 0.85, 'years': 2},
                    {'role': 'ML Engineer', 'probability': 0.75, 'years': 2}
                ],
                'Mid-Level': [
                    {'role': 'Senior Data Scientist', 'probability': 0.80, 'years': 3},
                    {'role': 'ML Lead', 'probability': 0.60, 'years': 3}
                ],
                'Senior': [
                    {'role': 'Principal Data Scientist', 'probability': 0.55, 'years': 4},
                    {'role': 'Head of Data Science', 'probability': 0.45, 'years': 5},
                    {'role': 'Director of AI', 'probability': 0.40, 'years': 5}
                ]
            }
        }
        self.skill_weights = self._initialize_skill_weights()
        
        self.model = self._load_or_train_model()
    
    def _initialize_skill_weights(self):
        """Initialize skill importance weights"""
        return {
            'high_impact': ['System Design', 'Leadership', 'Architecture', 
                           'Machine Learning', 'Deep Learning', 'Cloud'],
            'medium_impact': ['Python', 'Java', 'React', 'Node.js', 
                             'Docker', 'Kubernetes'],
            'low_impact': ['HTML', 'CSS', 'Git', 'Agile']
        }
    
    def _load_or_train_model(self):
        """Load existing model or create new one"""
        model_path = 'models/career_predictor.pkl'
        
        if os.path.exists(model_path):
            with open(model_path, 'rb') as f:
                return pickle.load(f)
        else:
            model = GradientBoostingClassifier(
                n_estimators=100,
                learning_rate=0.1,
                max_depth=3,
                random_state=42
            )
            return model
    
    def predict_ml(self, skills, experience, current_role, target_role):
        """ML-based career prediction"""
        skill_score = self._calculate_skill_score(skills)
        experience_factor = min(experience / 10, 1.0)
        role_similarity = self._calculate_role_similarity(current_role, target_role)
        current_level = self._get_level_from_experience(experience)
        
        base_role = self._normalize_role(current_role)
        career_path = self._generate_ml_career_path(
            base_role, 
            current_level, 
            target_role,
            skill_score,
            experience
        )
        
        probability = self._calculate_ml_probability(
            skill_score,
            experience_factor,
            role_similarity,
            len(skills)
        )
        
        timeline = self._generate_detailed_timeline(
            career_path,
            skills,
            skill_score
        )
        
        return {
            'career_path': career_path,
            'timeline': timeline,
            'probability': probability,
            'current_level': current_level,
            'skill_score': skill_score,
            'recommended_skills': self._get_ml_recommended_skills(target_role, skills)
        }
    
    def _calculate_skill_score(self, skills):
        """Calculate weighted skill score"""
        score = 0
        total_weight = 0
        
        for skill in skills:
            if skill in self.skill_weights['high_impact']:
                score += 3
                total_weight += 3
            elif skill in self.skill_weights['medium_impact']:
                score += 2
                total_weight += 2
            else:
                score += 1
                total_weight += 1
        
        return score / max(total_weight, 1)
    
    def _calculate_role_similarity(self, current_role, target_role):
        """Calculate similarity between roles"""
        current_keywords = set(current_role.lower().split())
        target_keywords = set(target_role.lower().split())
        
        if not current_keywords or not target_keywords:
            return 0.0
        
        intersection = current_keywords & target_keywords
        union = current_keywords | target_keywords
        
        return len(intersection) / len(union)
    
    def _calculate_ml_probability(self, skill_score, experience_factor, 
                                  role_similarity, num_skills):
        """Calculate transition probability using ML approach"""
        base_prob = 0.3
        
        skill_contrib = skill_score * 0.4
        
        exp_contrib = experience_factor * 0.3
        
        role_contrib = role_similarity * 0.2
        
        skills_contrib = min(num_skills / 20, 1.0) * 0.1
        
        probability = base_prob + skill_contrib + exp_contrib + role_contrib + skills_contrib
        
        return min(probability, 0.95)
    
    def _generate_ml_career_path(self, base_role, current_level, target_role,
                                 skill_score, experience):
        """Generate ML-enhanced career path"""
        path = [{'role': base_role, 'level': current_level, 'year': 0}]
        
        if base_role not in self.career_paths:
            return path
        
        if current_level in self.career_paths[base_role]:
            next_roles = self.career_paths[base_role][current_level]
            
            for next_role_info in next_roles:
                adjusted_prob = next_role_info['probability'] * (0.7 + skill_score * 0.3)
                
                path.append({
                    'role': next_role_info['role'],
                    'level': self._get_next_level(current_level),
                    'year': next_role_info['years'],
                    'probability': min(adjusted_prob, 0.95),
                    'requirements': self._get_role_requirements(next_role_info['role'])
                })
        
        return path
    
    def _get_role_requirements(self, role):
        """Get specific requirements for a role"""
        requirements_map = {
            'Senior Software Engineer': ['5+ years experience', 'System design', 'Mentoring'],
            'Tech Lead': ['Leadership skills', 'Architecture', 'Team management'],
            'Engineering Manager': ['People management', 'Strategic thinking', 'Communication'],
            'Senior Data Scientist': ['Advanced ML', 'Research skills', 'Model deployment'],
            'ML Lead': ['MLOps', 'Team leadership', 'Production ML systems']
        }
        
        return requirements_map.get(role, ['Relevant experience', 'Technical skills'])
    
    def _generate_detailed_timeline(self, career_path, current_skills, skill_score):
        """Generate detailed timeline with milestones"""
        timeline = []
        cumulative_years = 0
        
        for step in career_path:
            milestones = self._get_milestones_for_role(step['role'], step.get('level', ''))
            skills_needed = self._get_skills_gap_for_role(step['role'], current_skills)
            
            timeline.append({
                'year': cumulative_years,
                'role': step['role'],
                'level': step.get('level', ''),
                'milestones': milestones,
                'skills_to_acquire': skills_needed,
                'estimated_difficulty': self._estimate_difficulty(skills_needed),
                'success_factors': self._get_success_factors(step['role'])
            })
            
            cumulative_years += step.get('year', 0)
        
        return timeline
    
    def _get_milestones_for_role(self, role, level):
        """Get specific milestones for role"""
        milestone_map = {
            'Junior': [
                'Complete onboarding and training',
                'Deliver first project independently',
                'Participate in code reviews',
                'Learn team processes and tools'
            ],
            'Mid-Level': [
                'Lead medium-sized projects',
                'Mentor junior developers',
                'Contribute to architecture decisions',
                'Improve team processes'
            ],
            'Senior': [
                'Design complex systems',
                'Provide technical leadership',
                'Drive strategic initiatives',
                'Mentor mid-level engineers'
            ]
        }
        
        if 'senior' in role.lower() or 'lead' in role.lower():
            return milestone_map.get('Senior', [])
        elif 'junior' in role.lower():
            return milestone_map.get('Junior', [])
        else:
            return milestone_map.get('Mid-Level', [])
    
    def _get_skills_gap_for_role(self, role, current_skills):
        """Identify skills gap for target role"""
        role_skills_map = {
            'Senior Software Engineer': ['System Design', 'Leadership', 'Code Review'],
            'Tech Lead': ['Architecture', 'Team Management', 'Strategic Planning'],
            'Data Scientist': ['Statistics', 'Machine Learning', 'Python'],
            'ML Engineer': ['MLOps', 'TensorFlow', 'Model Deployment']
        }
        
        required = role_skills_map.get(role, ['Technical Excellence', 'Communication'])
        current_set = set([s.lower() for s in current_skills])
        
        gap = [skill for skill in required if skill.lower() not in current_set]
        return gap[:5] 
    
    def _estimate_difficulty(self, skills_needed):
        """Estimate difficulty of transition"""
        if len(skills_needed) <= 2:
            return 'Easy'
        elif len(skills_needed) <= 4:
            return 'Moderate'
        else:
            return 'Challenging'
    
    def _get_success_factors(self, role):
        """Get key success factors for role"""
        factors_map = {
            'Senior': ['Technical depth', 'Mentoring', 'System thinking'],
            'Lead': ['Leadership', 'Communication', 'Decision making'],
            'Manager': ['People skills', 'Strategy', 'Business acumen']
        }
        
        for key in factors_map:
            if key.lower() in role.lower():
                return factors_map[key]
        
        return ['Technical skills', 'Problem solving', 'Collaboration']
    
    def _get_level_from_experience(self, experience):
        """Determine level from experience"""
        if experience < 2:
            return 'Junior'
        elif experience < 5:
            return 'Mid-Level'
        else:
            return 'Senior'
    
    def _normalize_role(self, role):
        """Normalize role name"""
        role_lower = role.lower()
        
        for standard_role in self.career_paths.keys():
            if standard_role.lower() in role_lower:
                return standard_role
        
        return 'Software Engineer'
    
    def _get_next_level(self, current_level):
        """Get next career level"""
        progression = {
            'Junior': 'Mid-Level',
            'Mid-Level': 'Senior',
            'Senior': 'Principal/Lead'
        }
        return progression.get(current_level, 'Senior')
    
    def _get_ml_recommended_skills(self, target_role, current_skills):
        """Get ML-recommended skills based on target role"""
        role_skills = {
            'Software Engineer': ['System Design', 'Algorithms', 'Cloud'],
            'Data Scientist': ['Statistics', 'ML Algorithms', 'Deep Learning'],
            'DevOps Engineer': ['Kubernetes', 'Terraform', 'Monitoring']
        }
        
        recommended = role_skills.get(target_role, ['Technical Skills'])
        current_set = set([s.lower() for s in current_skills])
        
        return [skill for skill in recommended if skill.lower() not in current_set]