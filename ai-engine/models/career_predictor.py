import numpy as np

class CareerPredictor:
    def __init__(self):
        self.career_paths = {
            'Software Engineer': {
                'Junior': ['Mid-Level Software Engineer', 'Backend Developer', 'Frontend Developer'],
                'Mid-Level': ['Senior Software Engineer', 'Tech Lead', 'Full Stack Developer'],
                'Senior': ['Staff Engineer', 'Engineering Manager', 'Architect']
            },
            'Data Scientist': {
                'Junior': ['Data Scientist', 'ML Engineer'],
                'Mid-Level': ['Senior Data Scientist', 'ML Lead'],
                'Senior': ['Principal Data Scientist', 'Head of Data Science', 'Director']
            },
            'Frontend Developer': {
                'Junior': ['Frontend Developer', 'UI Developer'],
                'Mid-Level': ['Senior Frontend Developer', 'Frontend Lead'],
                'Senior': ['Frontend Architect', 'Engineering Manager']
            },
            'Backend Developer': {
                'Junior': ['Backend Developer', 'API Developer'],
                'Mid-Level': ['Senior Backend Developer', 'Backend Lead'],
                'Senior': ['Backend Architect', 'Engineering Manager', 'CTO']
            },
            'DevOps Engineer': {
                'Junior': ['DevOps Engineer', 'Cloud Engineer'],
                'Mid-Level': ['Senior DevOps Engineer', 'Site Reliability Engineer'],
                'Senior': ['DevOps Architect', 'Platform Lead', 'Director of Engineering']
            }
        }
        self.transition_times = {
            'Junior': 2,
            'Mid-Level': 3,
            'Senior': 4
        }
    
    def predict(self, skills, experience, current_role, target_role):
        """Predict career trajectory"""
        current_level = self._get_level_from_experience(experience)
        
        base_role = self._normalize_role(current_role)
        possible_paths = self._generate_career_path(base_role, current_level, target_role)
        
        probability = self._calculate_transition_probability(skills, experience, current_role, target_role)
        
        timeline = self._generate_timeline(possible_paths, current_level)
        
        return {
            'career_path': possible_paths,
            'timeline': timeline,
            'probability': probability,
            'current_level': current_level,
            'recommended_skills': self._get_recommended_skills(target_role)
        }
    
    def _get_level_from_experience(self, experience):
        """Determine career level from years of experience"""
        if experience < 2:
            return 'Junior'
        elif experience < 5:
            return 'Mid-Level'
        else:
            return 'Senior'
    
    def _normalize_role(self, role):
        """Normalize role name to standard format"""
        role_lower = role.lower()
        
        for standard_role in self.career_paths.keys():
            if standard_role.lower() in role_lower:
                return standard_role
        
        return 'Software Engineer'
    
    def _generate_career_path(self, base_role, current_level, target_role):
        """Generate possible career progression path"""
        path = [{'role': base_role, 'level': current_level, 'year': 0}]
        
        if base_role not in self.career_paths:
            return path
        
        if current_level in self.career_paths[base_role]:
            next_roles = self.career_paths[base_role][current_level]
            
            for i, next_role in enumerate(next_roles[:3]):  
                years_to_next = self.transition_times.get(current_level, 3)
                path.append({
                    'role': next_role,
                    'level': self._get_next_level(current_level),
                    'year': years_to_next,
                    'probability': 0.8 - (i * 0.15)
                })
        
        return path
    
    def _get_next_level(self, current_level):
        """Get next career level"""
        level_progression = {
            'Junior': 'Mid-Level',
            'Mid-Level': 'Senior',
            'Senior': 'Principal/Lead'
        }
        return level_progression.get(current_level, 'Senior')
    
    def _calculate_transition_probability(self, skills, experience, current_role, target_role):
        """Calculate probability of successful transition"""
      
        base_probability = 0.5
        
        if experience >= 5:
            base_probability += 0.2
        elif experience >= 2:
            base_probability += 0.1
        
        if len(skills) >= 10:
            base_probability += 0.15
        elif len(skills) >= 5:
            base_probability += 0.1
        
        if current_role.lower() in target_role.lower() or target_role.lower() in current_role.lower():
            base_probability += 0.15
        
        return min(base_probability, 0.95)  
    
    def _generate_timeline(self, career_path, current_level):
        """Generate detailed timeline with milestones"""
        timeline = []
        cumulative_years = 0
        
        for step in career_path:
            timeline.append({
                'year': cumulative_years,
                'role': step['role'],
                'milestones': self._get_milestones(step['role']),
                'skills_to_acquire': self._get_skills_for_role(step['role'])
            })
            cumulative_years += step.get('year', 0)
        
        return timeline
    
    def _get_milestones(self, role):
        """Get milestones for a role"""
        milestones = {
            'Junior': ['Complete onboarding', 'First project delivery', 'Code review participation'],
            'Mid-Level': ['Lead project', 'Mentor junior developers', 'Architecture decisions'],
            'Senior': ['System design', 'Technical leadership', 'Strategic planning']
        }
        
        if 'junior' in role.lower():
            return milestones['Junior']
        elif 'senior' in role.lower() or 'lead' in role.lower():
            return milestones['Senior']
        else:
            return milestones['Mid-Level']
    
    def _get_skills_for_role(self, role):
        """Get skills needed for role"""
        skill_map = {
            'architect': ['System Design', 'Cloud Architecture', 'Leadership'],
            'lead': ['Team Management', 'Technical Leadership', 'Communication'],
            'engineer': ['Problem Solving', 'Code Quality', 'Collaboration'],
            'manager': ['People Management', 'Strategy', 'Communication']
        }
        
        for keyword, skills in skill_map.items():
            if keyword in role.lower():
                return skills
        
        return ['Technical Skills', 'Communication', 'Problem Solving']
    
    def _get_recommended_skills(self, target_role):
        """Get skills recommended for target role"""
        return ['Advanced Programming', 'System Design', 'Leadership']