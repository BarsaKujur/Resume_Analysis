class RecommendationEngine:
    def __init__(self):
        self.learning_platforms = {
            'courses': ['Coursera', 'Udemy', 'edX', 'Pluralsight'],
            'practice': ['LeetCode', 'HackerRank', 'CodeWars'],
            'certifications': ['AWS', 'Google Cloud', 'Microsoft Azure', 'CompTIA'],
            'books': ['O\'Reilly', 'Manning', 'Packt']
        }
        
        self.skill_resources = {
            'Python': {
                'courses': ['Python for Everybody', 'Complete Python Bootcamp'],
                'practice': ['Python challenges on HackerRank'],
                'books': ['Fluent Python', 'Python Crash Course']
            },
            'Machine Learning': {
                'courses': ['Andrew Ng ML Course', 'Fast.ai'],
                'practice': ['Kaggle competitions'],
                'certifications': ['Google ML Engineer'],
                'books': ['Hands-On Machine Learning']
            },
            'React': {
                'courses': ['React - The Complete Guide', 'Epic React'],
                'practice': ['Build real projects'],
                'books': ['React Design Patterns']
            }
        }
    
    def generate(self, skills, target_role):
        """Generate personalized recommendations"""
        recommendations = {
            'learning_path': self._create_learning_path(skills, target_role),
            'courses': self._recommend_courses(skills, target_role),
            'projects': self._suggest_projects(target_role),
            'networking': self._networking_suggestions(target_role),
            'certifications': self._recommend_certifications(target_role)
        }
        
        return recommendations
    
    def _create_learning_path(self, current_skills, target_role):
        """Create structured learning path"""
        path = [
            {
                'phase': 'Foundation (Months 1-2)',
                'focus': 'Core skills and fundamentals',
                'activities': [
                    'Complete online courses on missing core skills',
                    'Practice coding daily (1-2 hours)',
                    'Read technical documentation'
                ]
            },
            {
                'phase': 'Intermediate (Months 3-4)',
                'focus': 'Hands-on practice and projects',
                'activities': [
                    'Build 2-3 portfolio projects',
                    'Contribute to open source',
                    'Participate in coding challenges'
                ]
            },
            {
                'phase': 'Advanced (Months 5-6)',
                'focus': 'Specialization and interview prep',
                'activities': [
                    'Deep dive into target role technologies',
                    'Interview preparation',
                    'Network with professionals'
                ]
            }
        ]
        
        return path
    
    def _recommend_courses(self, skills, target_role):
        """Recommend specific courses"""
        courses = [
            {
                'title': f'Complete {target_role} Path',
                'platform': 'Coursera',
                'duration': '3-6 months',
                'level': 'Intermediate'
            },
            {
                'title': 'System Design for Interviews',
                'platform': 'Educative',
                'duration': '4 weeks',
                'level': 'Advanced'
            },
            {
                'title': 'Data Structures and Algorithms',
                'platform': 'LeetCode',
                'duration': 'Ongoing',
                'level': 'All levels'
            }
        ]
        
        return courses
    
    def _suggest_projects(self, target_role):
        """Suggest portfolio projects"""
        project_ideas = {
            'Software Engineer': [
                'Build a full-stack web application',
                'Create a REST API with authentication',
                'Develop a microservices architecture'
            ],
            'Data Scientist': [
                'End-to-end ML pipeline project',
                'Kaggle competition participation',
                'Data analysis and visualization dashboard'
            ],
            'Frontend Developer': [
                'Responsive e-commerce website',
                'Progressive Web App (PWA)',
                'Component library with Storybook'
            ]
        }
        
        return project_ideas.get(target_role, ['Build relevant portfolio projects'])
    
    def _networking_suggestions(self, target_role):
        """Suggest networking activities"""
        return [
            'Join relevant LinkedIn groups',
            'Attend industry meetups and conferences',
            'Participate in online communities (Reddit, Discord)',
            'Connect with professionals in target role',
            'Seek mentorship opportunities'
        ]
    
    def _recommend_certifications(self, target_role):
        """Recommend relevant certifications"""
        cert_map = {
            'DevOps Engineer': ['AWS Certified DevOps Engineer', 'Kubernetes (CKA)'],
            'Data Scientist': ['Google Professional ML Engineer', 'AWS ML Specialty'],
            'Software Engineer': ['AWS Solutions Architect', 'Oracle Java Certification']
        }
        
        return cert_map.get(target_role, ['Professional certifications in your field'])