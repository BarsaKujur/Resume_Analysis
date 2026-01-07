import spacy

class SkillMatcher:
    def __init__(self):
        try:
            self.nlp = spacy.load('en_core_web_sm')
            print("SpaCy model loaded")
        except:
            print("Warning: spaCy model not loaded. Some features may not work.")
            self.nlp = None
        
        self.role_skills = {
            'Software Engineer': [
                'Python', 'Java', 'JavaScript', 'Git', 'Data Structures',
                'Algorithms', 'OOP', 'REST API', 'Testing', 'Agile'
            ],
            'Data Scientist': [
                'Python', 'R', 'Machine Learning', 'Statistics', 'SQL',
                'Pandas', 'NumPy', 'Scikit-learn', 'Data Visualization', 'Deep Learning'
            ],
            'Frontend Developer': [
                'JavaScript', 'React', 'HTML', 'CSS', 'TypeScript',
                'Redux', 'Webpack', 'Responsive Design', 'REST API', 'Git'
            ],
            'Backend Developer': [
                'Python', 'Java', 'Node.js', 'SQL', 'MongoDB',
                'REST API', 'Microservices', 'Docker', 'Redis', 'Git'
            ],
            'DevOps Engineer': [
                'Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Jenkins',
                'Terraform', 'Ansible', 'Linux', 'Python', 'Monitoring'
            ],
            'ML Engineer': [
                'Python', 'TensorFlow', 'PyTorch', 'Machine Learning', 'Deep Learning',
                'MLOps', 'Docker', 'Kubernetes', 'Cloud', 'Data Engineering'
            ],
            'Data Analyst': [
                'SQL', 'Python', 'Excel', 'Power BI', 'Tableau',
                'Statistics', 'Data Visualization', 'Analytics', 'Reporting', 'ETL'
            ]
        }
    
    def extract_skills(self, text):
        """Extract skills from text"""
        all_skills = set()
        for skills in self.role_skills.values():
            all_skills.update([s.lower() for s in skills])
        
        found_skills = []
        text_lower = text.lower()
        
        for skill in all_skills:
            if skill.lower() in text_lower:
                found_skills.append(skill.title())
        
        return list(set(found_skills))
    
    def analyze_gap(self, current_skills, target_role):
        """Analyze skill gap for target role"""
        current_skills_lower = [s.lower() for s in current_skills]
        
        required_skills = self.role_skills.get(target_role, [])
        
        missing_skills = []
        for skill in required_skills:
            if skill.lower() not in current_skills_lower:
                missing_skills.append(skill)
        
        if len(required_skills) > 0:
            match_score = (len(required_skills) - len(missing_skills)) / len(required_skills)
        else:
            match_score = 0.0
        
        recommendations = self._generate_recommendations(missing_skills, target_role)
        
        return {
            'missing_skills': missing_skills,
            'match_score': round(match_score * 100, 2),
            'recommendations': recommendations
        }
    
    def _generate_recommendations(self, missing_skills, target_role):
        """Generate learning recommendations"""
        recommendations = []
        
        priority_map = {
            'high': missing_skills[:3],
            'medium': missing_skills[3:6],
            'low': missing_skills[6:]
        }
        
        for priority, skills in priority_map.items():
            for skill in skills:
                recommendations.append({
                    'skill': skill,
                    'priority': priority,
                    'resources': self._get_learning_resources(skill),
                    'estimatedTime': self._estimate_learning_time(skill)
                })
        
        return recommendations
    
    def _get_learning_resources(self, skill):
        """Get learning resources for a skill"""
        return [
            f"Coursera: {skill} Specialization",
            f"Udemy: Complete {skill} Bootcamp",
            f"Official {skill} Documentation"
        ]
    
    def _estimate_learning_time(self, skill):
        """Estimate time to learn skill"""
        complexity = {
            'beginner': '2-4 weeks',
            'intermediate': '1-2 months',
            'advanced': '3-6 months'
        }
        
        if skill.lower() in ['html', 'css', 'git', 'sql']:
            return complexity['beginner']
        elif skill.lower() in ['javascript', 'python', 'react', 'node.js']:
            return complexity['intermediate']
        else:
            return complexity['advanced']