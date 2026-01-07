import re
from typing import Dict, List

class ResumeAnalyzer:
    def __init__(self):
        self.skill_keywords = {
            'programming': ['python', 'java', 'javascript', 'c++', 'ruby', 'go', 'rust'],
            'web': ['react', 'angular', 'vue', 'node.js', 'django', 'flask', 'html', 'css'],
            'data': ['sql', 'mongodb', 'postgresql', 'redis', 'elasticsearch'],
            'cloud': ['aws', 'azure', 'gcp', 'docker', 'kubernetes'],
            'ml': ['machine learning', 'tensorflow', 'pytorch', 'scikit-learn', 'nlp'],
            'tools': ['git', 'jira', 'jenkins', 'ci/cd', 'agile']
        }
    
    def analyze(self, resume_text: str) -> Dict:
        """Analyze resume and extract insights"""
        
        resume_lower = resume_text.lower()
        
        found_skills = self._extract_skills(resume_lower)
        
        experience = self._estimate_experience(resume_text)
        
        strengths = self._identify_strengths(found_skills)
        weaknesses = self._identify_weaknesses(found_skills)
        
        return {
            'skills': found_skills,
            'experience_years': experience,
            'strengths': strengths,
            'weaknesses': weaknesses,
            'score': self._calculate_score(found_skills, experience)
        }
    
    def _extract_skills(self, text: str) -> List[Dict]:
        """Extract skills from resume"""
        skills = []
        
        for category, keywords in self.skill_keywords.items():
            for keyword in keywords:
                if keyword in text:
                    skills.append({
                        'name': keyword.title(),
                        'category': category,
                        'proficiency': self._estimate_proficiency(text, keyword)
                    })
        
        return skills
    
    def _estimate_proficiency(self, text: str, skill: str) -> str:
        """Estimate skill proficiency based on context"""
        skill_context = text.lower()
        
        if f'expert in {skill}' in skill_context or f'{skill} expert' in skill_context:
            return 'Expert'
        elif f'proficient in {skill}' in skill_context:
            return 'Advanced'
        elif f'experience with {skill}' in skill_context:
            return 'Intermediate'
        else:
            return 'Beginner'
    
    def _estimate_experience(self, text: str) -> int:
        """Estimate years of experience"""
        patterns = [
            r'(\d+)\+?\s*years?\s*of\s*experience',
            r'experience:\s*(\d+)\+?\s*years?',
            r'(\d+)\+?\s*years?\s*experience'
        ]
        
        for pattern in patterns:
            match = re.search(pattern, text.lower())
            if match:
                return int(match.group(1))
        
        return 0
    
    def _identify_strengths(self, skills: List[Dict]) -> List[str]:
        """Identify key strengths"""
        strengths = []
        
        skill_counts = {}
        for skill in skills:
            category = skill['category']
            skill_counts[category] = skill_counts.get(category, 0) + 1
        
        for category, count in skill_counts.items():
            if count >= 3:
                strengths.append(f"Strong {category} skills")
        
        return strengths if strengths else ["Diverse skill set"]
    
    def _identify_weaknesses(self, skills: List[Dict]) -> List[str]:
        """Identify areas for improvement"""
        categories_present = set(skill['category'] for skill in skills)
        all_categories = set(self.skill_keywords.keys())
        missing_categories = all_categories - categories_present
        
        weaknesses = []
        for category in missing_categories:
            weaknesses.append(f"Limited {category} skills")
        
        return weaknesses[:3]  
    
    def _calculate_score(self, skills: List[Dict], experience: int) -> int:
        """Calculate overall resume score"""
        skill_score = min(len(skills) * 5, 50) 
        experience_score = min(experience * 5, 30)  
        diversity_score = len(set(s['category'] for s in skills)) * 4 
        
        return skill_score + experience_score + diversity_score