import spacy
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import pandas as pd
import pickle
import os

class SkillMatcherML:
    def __init__(self):
        try:
            self.nlp = spacy.load('en_core_web_sm')
            print("SpaCy model loaded")
        except:
            print("SpaCy model not loaded")
            self.nlp = None
        
        self.vectorizer = TfidfVectorizer(
            max_features=500,
            ngram_range=(1, 2),
            stop_words='english'
        )
        
        self.skills_database = self._load_skills_database()
        
        self.role_skills = {
            'Software Engineer': [
                'Python', 'Java', 'JavaScript', 'Git', 'Data Structures',
                'Algorithms', 'OOP', 'REST API', 'Testing', 'Agile', 'SQL'
            ],
            'Data Scientist': [
                'Python', 'R', 'Machine Learning', 'Statistics', 'SQL',
                'Pandas', 'NumPy', 'Scikit-learn', 'Data Visualization', 
                'Deep Learning', 'TensorFlow', 'PyTorch'
            ],
            'Frontend Developer': [
                'JavaScript', 'React', 'HTML', 'CSS', 'TypeScript',
                'Redux', 'Webpack', 'Responsive Design', 'REST API', 
                'Git', 'jQuery'
            ],
            'Backend Developer': [
                'Python', 'Java', 'Node.js', 'SQL', 'MongoDB',
                'REST API', 'Microservices', 'Docker', 'Redis', 
                'Git', 'Express'
            ],
            'DevOps Engineer': [
                'Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Jenkins',
                'Terraform', 'Ansible', 'Linux', 'Python', 'Monitoring',
                'Git', 'Shell Scripting'
            ],
            'ML Engineer': [
                'Python', 'TensorFlow', 'PyTorch', 'Machine Learning', 
                'Deep Learning', 'MLOps', 'Docker', 'Kubernetes', 
                'Cloud', 'Data Engineering', 'Scikit-learn'
            ],
            'Data Analyst': [
                'SQL', 'Python', 'Excel', 'Power BI', 'Tableau',
                'Statistics', 'Data Visualization', 'Analytics', 
                'Reporting', 'ETL', 'Pandas'
            ]
        }
        
        self._train_vectorizer()
    
    def _load_skills_database(self):
        """Load comprehensive skills database"""
        return {
            'programming': [
                'Python', 'Java', 'JavaScript', 'TypeScript', 'C++', 'C#', 
                'Ruby', 'Go', 'Rust', 'Swift', 'Kotlin', 'PHP', 'R', 
                'MATLAB', 'Scala', 'Perl', 'Dart', 'Objective-C'
            ],
            'web_frontend': [
                'React', 'Angular', 'Vue.js', 'HTML', 'CSS', 'Sass', 
                'Less', 'Bootstrap', 'Tailwind', 'jQuery', 'Redux', 
                'Next.js', 'Svelte', 'Webpack', 'Vite'
            ],
            'web_backend': [
                'Node.js', 'Express', 'Django', 'Flask', 'Spring Boot',
                'ASP.NET', 'Laravel', 'Ruby on Rails', 'FastAPI', 'NestJS'
            ],
            'databases': [
                'MongoDB', 'MySQL', 'PostgreSQL', 'Redis', 'Oracle',
                'SQL Server', 'Cassandra', 'DynamoDB', 'Firebase',
                'Elasticsearch', 'SQLite', 'MariaDB'
            ],
            'cloud_devops': [
                'AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes',
                'Jenkins', 'Git', 'GitLab', 'GitHub Actions', 'CI/CD',
                'Terraform', 'Ansible', 'Linux', 'Nginx', 'Apache'
            ],
            'data_ml': [
                'Machine Learning', 'Deep Learning', 'TensorFlow', 
                'PyTorch', 'Scikit-learn', 'Pandas', 'NumPy', 'Keras',
                'NLP', 'Computer Vision', 'XGBoost', 'LightGBM',
                'OpenCV', 'Hugging Face'
            ],
            'data_analytics': [
                'Power BI', 'Tableau', 'Excel', 'SQL', 'Python',
                'R', 'Statistics', 'Data Visualization', 'ETL',
                'Data Warehousing', 'Big Data', 'Spark', 'Hadoop'
            ],
            'mobile': [
                'React Native', 'Flutter', 'Swift', 'Kotlin', 
                'iOS', 'Android', 'Xamarin', 'Ionic'
            ],
            'other': [
                'Agile', 'Scrum', 'REST API', 'GraphQL', 'Microservices',
                'Testing', 'Unit Testing', 'TDD', 'Selenium', 'Jest'
            ]
        }
    
    def _train_vectorizer(self):
        """Train TF-IDF vectorizer on all skills"""
        all_skills = []
        for category in self.skills_database.values():
            all_skills.extend(category)
        
        for skills in self.role_skills.values():
            all_skills.extend(skills)
        
        all_skills = list(set(all_skills))
        self.vectorizer.fit(all_skills)
    
    def extract_skills_ml(self, text):
        """Extract skills using ML-based approach with TF-IDF"""
        found_skills = set()
        text_lower = text.lower()
        
        all_skills = []
        for category in self.skills_database.values():
            all_skills.extend(category)
        
        for skill in all_skills:
            if skill.lower() in text_lower:
                found_skills.add(skill)
        
        if self.nlp:
            doc = self.nlp(text)
            
            chunks = [chunk.text for chunk in doc.noun_chunks]
            entities = [ent.text for ent in doc.ents]
            
            candidates = chunks + entities
            
            for candidate in candidates:
                if len(candidate.split()) <= 3:  
                    similarities = self._calculate_skill_similarity(candidate)
                    if similarities:
                        for skill, score in similarities.items():
                            if score > 0.7:
                                found_skills.add(skill)
        
        return list(found_skills)
    
    def _calculate_skill_similarity(self, candidate):
        """Calculate similarity between candidate and known skills using TF-IDF"""
        all_skills = []
        for category in self.skills_database.values():
            all_skills.extend(category)
        
        try:
            candidate_vec = self.vectorizer.transform([candidate])
            
            skills_vec = self.vectorizer.transform(all_skills)
            
            similarities = cosine_similarity(candidate_vec, skills_vec)[0]
            
            result = {}
            for i, score in enumerate(similarities):
                if score > 0.5:
                    result[all_skills[i]] = score
            
            return result
        except:
            return {}
    
    def analyze_gap_ml(self, current_skills, target_role):
        """Analyze skill gap using ML-based matching"""
        current_skills_lower = [s.lower() for s in current_skills]
        
        required_skills = self.role_skills.get(target_role, [])
        
        missing_skills = []
        matched_skills = []
        
        for skill in required_skills:
            if skill.lower() in current_skills_lower:
                matched_skills.append(skill)
            else:
                missing_skills.append(skill)
        
        partial_matches = []
        for required in required_skills:
            if required not in matched_skills:
                for current in current_skills:
                    similarity = self._semantic_similarity(current, required)
                    if similarity > 0.6:
                        partial_matches.append({
                            'required': required,
                            'current': current,
                            'similarity': similarity
                        })
        
        total_required = len(required_skills)
        full_matches = len(matched_skills)
        partial_match_bonus = len(partial_matches) * 0.5
        
        if total_required > 0:
            match_score = ((full_matches + partial_match_bonus) / total_required) * 100
        else:
            match_score = 0.0
        
        recommendations = self._generate_ml_recommendations(
            missing_skills, 
            partial_matches,
            target_role
        )
        
        return {
            'missing_skills': missing_skills,
            'matched_skills': matched_skills,
            'partial_matches': partial_matches,
            'match_score': round(match_score, 2),
            'recommendations': recommendations
        }
    
    def _semantic_similarity(self, skill1, skill2):
        """Calculate semantic similarity between two skills"""
        try:
            vec1 = self.vectorizer.transform([skill1])
            vec2 = self.vectorizer.transform([skill2])
            similarity = cosine_similarity(vec1, vec2)[0][0]
            return similarity
        except:
            return 0.0
    
    def _generate_ml_recommendations(self, missing_skills, partial_matches, target_role):
        """Generate ML-based recommendations with intelligent prioritization"""
        recommendations = []
        
        critical_skills = missing_skills[:3]
        for skill in critical_skills:
            recommendations.append({
                'skill': skill,
                'priority': 'high',
                'reason': f'Essential for {target_role}',
                'resources': self._get_learning_resources(skill),
                'estimatedTime': self._estimate_learning_time(skill),
                'relatedSkills': self._get_related_skills(skill)
            })
        
        medium_skills = missing_skills[3:6]
        for skill in medium_skills:
            recommendations.append({
                'skill': skill,
                'priority': 'medium',
                'reason': f'Important for {target_role}',
                'resources': self._get_learning_resources(skill),
                'estimatedTime': self._estimate_learning_time(skill),
                'relatedSkills': self._get_related_skills(skill)
            })
        
        low_skills = missing_skills[6:]
        for skill in low_skills:
            recommendations.append({
                'skill': skill,
                'priority': 'low',
                'reason': 'Beneficial skill',
                'resources': self._get_learning_resources(skill),
                'estimatedTime': self._estimate_learning_time(skill),
                'relatedSkills': self._get_related_skills(skill)
            })
        
        return recommendations
    
    def _get_learning_resources(self, skill):
        """Get curated learning resources for a skill"""
        resources = {
            'Python': [
                'Coursera: Python for Everybody by University of Michigan',
                'Udemy: Complete Python Bootcamp by Jose Portilla',
                'Real Python: python.org tutorials',
                'Book: Python Crash Course by Eric Matthes'
            ],
            'JavaScript': [
                'freeCodeCamp: JavaScript Algorithms and Data Structures',
                'Udemy: The Complete JavaScript Course by Jonas Schmedtmann',
                'MDN Web Docs: JavaScript Guide',
                'Book: Eloquent JavaScript'
            ],
            'React': [
                'Official React Documentation: react.dev',
                'Udemy: React - The Complete Guide by Maximilian Schwarzmüller',
                'Scrimba: Learn React for Free',
                'Book: Learning React by Alex Banks'
            ],
            'Machine Learning': [
                'Coursera: Machine Learning by Andrew Ng',
                'Fast.ai: Practical Deep Learning for Coders',
                'Kaggle: Learn Machine Learning',
                'Book: Hands-On Machine Learning by Aurélien Géron'
            ],
            'SQL': [
                'Mode Analytics: SQL Tutorial',
                'SQLBolt: Interactive SQL Lessons',
                'LeetCode: SQL Practice Problems',
                'Book: SQL Queries for Mere Mortals'
            ]
        }
        
        return resources.get(skill, [
            f'Coursera: {skill} Specialization',
            f'Udemy: Complete {skill} Course',
            f'Official {skill} Documentation',
            f'YouTube: {skill} Tutorial Playlist'
        ])
    
    def _estimate_learning_time(self, skill):
        """Estimate learning time using ML-based complexity analysis"""
        complexity_scores = {
            'HTML': 1, 'CSS': 1, 'Git': 1, 'SQL': 2,
            'Bootstrap': 1, 'jQuery': 2,
            
            'JavaScript': 3, 'Python': 3, 'React': 3, 
            'Node.js': 3, 'MongoDB': 2, 'Docker': 3,
            'TypeScript': 3, 'Vue.js': 3, 'Angular': 4,
            
            'Machine Learning': 5, 'Deep Learning': 5,
            'Kubernetes': 4, 'AWS': 4, 'System Design': 5,
            'TensorFlow': 5, 'PyTorch': 5, 'Microservices': 4
        }
        
        score = complexity_scores.get(skill, 3)
        
        if score <= 2:
            return '2-4 weeks'
        elif score <= 3:
            return '1-2 months'
        elif score <= 4:
            return '2-3 months'
        else:
            return '3-6 months'
    
    def _get_related_skills(self, skill):
        """Get related skills that complement the target skill"""
        related_map = {
            'Python': ['Django', 'Flask', 'Pandas', 'NumPy'],
            'JavaScript': ['TypeScript', 'React', 'Node.js', 'Express'],
            'React': ['Redux', 'Next.js', 'TypeScript', 'Webpack'],
            'Machine Learning': ['Python', 'Pandas', 'Scikit-learn', 'TensorFlow'],
            'Docker': ['Kubernetes', 'CI/CD', 'Linux', 'Jenkins'],
            'SQL': ['PostgreSQL', 'MongoDB', 'Database Design', 'ETL']
        }
        
        return related_map.get(skill, [])