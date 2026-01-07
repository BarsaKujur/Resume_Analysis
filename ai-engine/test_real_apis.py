import requests
import json

API_URL = 'http://localhost:5001'

def test_real_apis():
    print("Testing Real APIs Integration")
    print("=" * 50)
    
    print("\n1)Testing Health Check...")
    response = requests.get(f'{API_URL}/health')
    data = response.json()
    print(f"   Status: {data['status']}")
    print(f"   Using Real APIs: {data.get('using_real_apis', False)}")
    
    print("\n2)Testing Job Postings...")
    response = requests.get(f'{API_URL}/api/job-market/postings?role=python developer&location=Bangalore&limit=3')
    data = response.json()
    print(f"   Found {data.get('count', 0)} jobs")
    print(f"   Source: {data.get('source', 'unknown')}")
    if data.get('postings'):
        print(f"   Sample: {data['postings'][0]['title']} at {data['postings'][0]['company']}")
    
    print("\n3)Testing Trending Skills...")
    response = requests.get(f'{API_URL}/api/job-market/trending?limit=5')
    data = response.json()
    print(f"   Source: {data.get('source', 'unknown')}")
    if data.get('trending_skills'):
        for skill in data['trending_skills'][:3]:
            print(f"   - {skill['skill']}: {skill['demand']}% demand")
    
    print("\n4)Testing Skill Demand...")
    response = requests.get(f'{API_URL}/api/job-market/skill-demand?skill=Python')
    data = response.json()
    if data.get('demand'):
        demand = data['demand']
        print(f"   Python Demand: {demand['demand_score']}%")
        print(f"   Status: {demand['status']}")
        print(f"   Source: {data.get('source', 'unknown')}")
    
    print("\n5)Testing Market Insights...")
    response = requests.get(f'{API_URL}/api/job-market/insights')
    data = response.json()
    if data.get('insights'):
        insights = data['insights']
        print(f"   Hiring Trend: {insights.get('hiring_trend', 'unknown')}")
        print(f"   Top Cities: {', '.join(insights.get('most_hiring_cities', [])[:3])}")
        print(f"   Source: {data.get('source', 'unknown')}")
    
    print("\n" + "=" * 50)
    print("Testing Complete!")

if __name__ == '__main__':
    test_real_apis()