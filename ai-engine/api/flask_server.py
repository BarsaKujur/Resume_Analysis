from flask import Flask, request, jsonify
from flask_cors import CORS
import sys
import os

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from models.skill_matcher import SkillMatcher
from models.career_predictor import CareerPredictor
from models.salary_forecaster import SalaryForecaster
from models.recommendation_engine import RecommendationEngine

use_real_apis = os.getenv('USE_REAL_APIS', 'false').lower() == 'true'

if use_real_apis:
    print("Using REAL APIs for job market data")
    from services.job_market_api_real import RealJobMarketAPI
    job_market = RealJobMarketAPI()
else:
    print("Using MOCK data for job market")
    from services.job_market_api import JobMarketAPI
    job_market = JobMarketAPI()

app = Flask(__name__)
CORS(app)

print("Initializing models...")
skill_matcher = SkillMatcher()
career_predictor = CareerPredictor()
salary_forecaster = SalaryForecaster()
recommendation_engine = RecommendationEngine()
print("Models loaded successfully!")

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'service': 'AI Engine',
        'models_loaded': True,
        'using_real_apis': use_real_apis
    })

@app.route('/api/job-market/trending', methods=['GET'])
def get_trending_skills():
    try:
        limit = int(request.args.get('limit', 10))
        trending = job_market.get_trending_skills(limit)
        return jsonify({
            'success': True, 
            'trending_skills': trending,
            'source': 'real_api' if use_real_apis else 'mock_data'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/job-market/postings', methods=['GET'])
def get_job_postings():
    try:
        role = request.args.get('role')
        location = request.args.get('location', 'India')
        limit = int(request.args.get('limit', 10))
        
        postings = job_market.get_job_postings(role, location, limit)
        return jsonify({
            'success': True, 
            'postings': postings,
            'count': len(postings),
            'source': 'real_api' if use_real_apis else 'mock_data'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/job-market/skill-demand', methods=['GET'])
def get_skill_demand():
    try:
        skill = request.args.get('skill')
        demand = job_market.get_skill_demand(skill)
        return jsonify({
            'success': True, 
            'demand': demand,
            'source': 'real_api' if use_real_apis else 'mock_data'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/job-market/insights', methods=['GET'])
def get_market_insights():
    try:
        insights = job_market.get_market_insights()
        return jsonify({
            'success': True, 
            'insights': insights,
            'source': 'real_api' if use_real_apis else 'mock_data'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/job-market/salary-data', methods=['GET'])
def get_salary_data():
    try:
        role = request.args.get('role', 'Software Engineer')
        location = request.args.get('location', 'India')
        
        salary_data = job_market.get_salary_data(role, location)
        return jsonify({
            'success': True,
            'salary_data': salary_data,
            'source': 'real_api' if use_real_apis else 'mock_data'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    print('AI Engine starting...')
    print(f'Real APIs: {"ENABLED" if use_real_apis else "DISABLED (using mock data)"}')
    print('Running on http://localhost:5001')
    app.run(host='0.0.0.0', port=5001, debug=True)