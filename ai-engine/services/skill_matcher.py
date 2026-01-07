from typing import List, Dict

class SkillMatcher:
    def __init__(self):
        self.skill_demand = {
            'Python': {'demand': 95, 'growth': 15, 'salary_impact': 'High'},
            'JavaScript': {'demand': 92, 'growth': 10, 'salary_impact': 'High'},
            'React': {'demand': 88, 'growth': 20, 'salary_impact': 'High'},
            'AWS': {'demand': 85, 'growth': 25, 'salary_impact': 'Very High'},
            'Machine Learning': {'demand': 82, 'growth': 30, 'salary_impact': 'Very High'},
            'SQL': {'demand': 80, 'growth': 5, 'salary_impact': 'Medium'},
            'Docker': {'demand': 75, 'growth': 18, 'salary_impact': 'High'},
            'Node.js': {'demand': 73, 'growth': 12, 'salary_impact': 'Medium'},
        }
    
    def analyze_skills(self, skills: List[str]) -> Dict:
        """Analyze skills against market demand"""
        
        skill_insights = []
        total_demand = 0
        total_growth = 0
        
        for skill in skills:
            skill_name = skill.get('name', skill) if isinstance(skill, dict) else skill
            
            market_data = self.skill_demand.get(skill_name, {
                'demand': 50,
                'growth': 5,
                'salary_impact': 'Medium'
            })
            
            skill_insights.append({
                'skill': skill_name,
                'demand_score': market_data['demand'],
                'growth_rate': market_data['growth'],
                'salary_impact': market_data['salary_impact'],
                'recommendation': self._get_recommendation(market_data)
            })
            
            total_demand += market_data['demand']
            total_growth += market_data['growth']
        
        avg_demand = total_demand / len(skills) if skills else 0
        avg_growth = total_growth / len(skills) if skills else 0
        
        return {
            'skills': skill_insights,
            'overall_marketability': self._calculate_marketability(avg_demand, avg_growth),
            'trending_skills': self._get_trending_skills(),
            'recommended_to_learn': self._get_recommendations_to_learn(skills)
        }
    
    def _get_recommendation(self, market_data: Dict) -> str:
        """Get personalized recommendation for a skill"""
        if market_data['growth'] > 20:
            return "Hot skill! High demand and rapid growth"
        elif market_data['demand'] > 80:
            return "Essential skill with strong market demand"
        elif market_data['growth'] > 10:
            return "Growing skill worth developing"
        else:
            return "Solid foundational skill"
    
    def _calculate_marketability(self, avg_demand: float, avg_growth: float) -> str:
        """Calculate overall marketability score"""
        score = (avg_demand * 0.6) + (avg_growth * 0.4)
        
        if score > 80:
            return "Excellent - Highly marketable skill set"
        elif score > 60:
            return "Good - Strong market positioning"
        elif score > 40:
            return "Fair - Room for improvement"
        else:
            return "Developing - Focus on high-demand skills"
    
    def _get_trending_skills(self) -> List[Dict]:
        """Get top trending skills"""
        trending = sorted(
            self.skill_demand.items(),
            key=lambda x: x[1]['growth'],
            reverse=True
        )[:5]
        
        return [
            {'skill': skill, 'growth': data['growth']}
            for skill, data in trending
        ]
    
    def _get_recommendations_to_learn(self, current_skills: List) -> List[str]:
        """Recommend skills to learn"""
        current_skill_names = [
            s.get('name', s) if isinstance(s, dict) else s
            for s in current_skills
        ]
        
        recommendations = []
        for skill, data in self.skill_demand.items():
            if skill not in current_skill_names and data['growth'] > 15:
                recommendations.append(skill)
        
        return recommendations[:5]