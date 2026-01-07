import pandas as pd
import numpy as np
import os
import json
from datetime import datetime

class DatasetLoader:
    def __init__(self):
        self.data_dir = os.path.join(os.path.dirname(__file__))
        self.datasets = {}
    
    def load_resume_dataset(self, filepath=None):
        """Load resume dataset from CSV or create sample"""
        if filepath and os.path.exists(filepath):
            df = pd.read_csv(filepath)
        else:
            df = self._create_sample_resume_data()
        
        self.datasets['resumes'] = df
        return df
    
    def load_job_dataset(self, filepath=None):
        """Load job postings dataset"""
        if filepath and os.path.exists(filepath):
            df = pd.read_csv(filepath)
        else:
            df = self._create_sample_job_data()
        
        self.datasets['jobs'] = df
        return df
    
    def load_salary_dataset(self, filepath=None):
        """Load salary dataset"""
        if filepath and os.path.exists(filepath):
            df = pd.read_csv(filepath)
        else:
            df = self._create_sample_salary_data()
        
        self.datasets['salaries'] = df
        return df
    
    def _create_sample_resume_data(self):
        """Create realistic sample resume data"""
        np.random.seed(42)
        
        roles = ['Software Engineer', 'Data Scientist', 'Frontend Developer', 
                'Backend Developer', 'DevOps Engineer', 'ML Engineer', 'Data Analyst']
        
        skills_pool = {
            'Software Engineer': ['Python', 'Java', 'JavaScript', 'SQL', 'Git', 'Docker', 'AWS'],
            'Data Scientist': ['Python', 'R', 'Machine Learning', 'SQL', 'Statistics', 'Pandas', 'TensorFlow'],
            'Frontend Developer': ['JavaScript', 'React', 'HTML', 'CSS', 'TypeScript', 'Redux'],
            'Backend Developer': ['Python', 'Node.js', 'SQL', 'MongoDB', 'REST API', 'Docker'],
            'DevOps Engineer': ['Docker', 'Kubernetes', 'AWS', 'Linux', 'Python', 'Jenkins'],
            'ML Engineer': ['Python', 'TensorFlow', 'PyTorch', 'Machine Learning', 'Docker', 'AWS'],
            'Data Analyst': ['SQL', 'Python', 'Excel', 'Power BI', 'Tableau', 'Statistics']
        }
        
        data = []
        for i in range(500):
            role = np.random.choice(roles)
            experience = np.random.randint(0, 15)
            num_skills = np.random.randint(5, 13)
            skills = np.random.choice(skills_pool[role], size=min(num_skills, len(skills_pool[role])), replace=False)
            
            data.append({
                'id': f'resume_{i+1}',
                'role': role,
                'experience': experience,
                'skills': ','.join(skills),
                'education': np.random.choice(['Bachelor', 'Master', 'PhD']),
                'location': np.random.choice(['Bangalore', 'Hyderabad', 'Pune', 'Mumbai', 'Delhi NCR'])
            })
        
        return pd.DataFrame(data)
    
    def _create_sample_job_data(self):
        """Create realistic job postings data"""
        np.random.seed(42)
        
        jobs = []
        titles = ['Senior Software Engineer', 'Data Scientist', 'Full Stack Developer',
                 'Backend Engineer', 'DevOps Engineer', 'ML Engineer', 'Data Analyst',
                 'Frontend Developer', 'Tech Lead', 'Engineering Manager']
        
        companies = ['Google India', 'Amazon', 'Microsoft', 'Flipkart', 'Swiggy',
                    'Zomato', 'PhonePe', 'Razorpay', 'Ola', 'Paytm']
        
        locations = ['Bangalore', 'Hyderabad', 'Pune', 'Mumbai', 'Delhi NCR', 'Chennai']
        
        for i in range(1000):
            title = np.random.choice(titles)
            if 'Senior' in title or 'Lead' in title:
                salary_min = np.random.randint(15, 25)
                salary_max = salary_min + np.random.randint(10, 20)
            elif 'Manager' in title:
                salary_min = np.random.randint(20, 30)
                salary_max = salary_min + np.random.randint(10, 25)
            else:
                salary_min = np.random.randint(8, 15)
                salary_max = salary_min + np.random.randint(5, 12)
            
            jobs.append({
                'id': f'job_{i+1}',
                'title': title,
                'company': np.random.choice(companies),
                'location': np.random.choice(locations),
                'salary_min': salary_min * 100000,
                'salary_max': salary_max * 100000,
                'experience_required': np.random.randint(0, 10),
                'posted_date': datetime.now().strftime('%Y-%m-%d'),
                'remote': np.random.choice([True, False]),
                'skills_required': np.random.randint(5, 10)
            })
        
        return pd.DataFrame(jobs)
    
    def _create_sample_salary_data(self):
        """Create realistic salary data"""
        np.random.seed(42)
        
        roles = ['Software Engineer', 'Data Scientist', 'Frontend Developer',
                'Backend Developer', 'DevOps Engineer', 'ML Engineer', 'Data Analyst']
        
        levels = ['Junior', 'Mid-Level', 'Senior']
        locations = ['Bangalore', 'Hyderabad', 'Pune', 'Mumbai', 'Delhi NCR', 'Chennai']
        company_types = ['FAANG', 'Unicorn', 'Product', 'Service', 'Startup']
        
        data = []
        for i in range(2000):
            role = np.random.choice(roles)
            level = np.random.choice(levels)
            location = np.random.choice(locations)
            company_type = np.random.choice(company_types)
            base_salaries = {
                ('Software Engineer', 'Junior'): 500000,
                ('Software Engineer', 'Mid-Level'): 1200000,
                ('Software Engineer', 'Senior'): 2500000,
                ('Data Scientist', 'Junior'): 600000,
                ('Data Scientist', 'Mid-Level'): 1500000,
                ('Data Scientist', 'Senior'): 3000000,
            }
            
            base = base_salaries.get((role, level), 800000)
            location_mult = {'Bangalore': 1.2, 'Hyderabad': 1.15, 'Pune': 1.15, 
                           'Mumbai': 1.18, 'Delhi NCR': 1.18, 'Chennai': 1.1}.get(location, 1.0)
            company_mult = {'FAANG': 1.5, 'Unicorn': 1.3, 'Product': 1.2, 
                          'Service': 1.0, 'Startup': 0.9}.get(company_type, 1.0)
            
            salary = base * location_mult * company_mult
            salary *= np.random.uniform(0.9, 1.1)
            
            data.append({
                'id': f'salary_{i+1}',
                'role': role,
                'level': level,
                'experience': np.random.randint(0, 15),
                'location': location,
                'company_type': company_type,
                'salary': int(salary),
                'skills_count': np.random.randint(5, 15),
                'year': np.random.choice([2023, 2024, 2025])
            })
        
        return pd.DataFrame(data)
    
    def export_for_powerbi(self, output_dir='./exports'):
        """Export all datasets for Power BI"""
        os.makedirs(output_dir, exist_ok=True)
    
        for name, df in self.datasets.items():
            filepath = os.path.join(output_dir, f'{name}_dataset.csv')
            df.to_csv(filepath, index=False)
            print(f'Exported {name} to {filepath}')
        
        combined = {
            'resumes': self.datasets.get('resumes', pd.DataFrame()).to_dict('records'),
            'jobs': self.datasets.get('jobs', pd.DataFrame()).to_dict('records'),
            'salaries': self.datasets.get('salaries', pd.DataFrame()).to_dict('records'),
            'export_date': datetime.now().isoformat()
        }
        
        json_path = os.path.join(output_dir, 'powerbi_data.json')
        with open(json_path, 'w') as f:
            json.dump(combined, f, indent=2)
        
        print(f'Exported combined JSON to {json_path}')
        return output_dir
    
    def get_statistics(self):
        """Get dataset statistics"""
        stats = {}
        
        for name, df in self.datasets.items():
            stats[name] = {
                'rows': len(df),
                'columns': len(df.columns),
                'column_names': list(df.columns),
                'memory_usage': f"{df.memory_usage(deep=True).sum() / 1024:.2f} KB"
            }
        
        return stats
    
    def prepare_training_data(self, dataset_name='salaries'):
        """Prepare data for ML training"""
        if dataset_name not in self.datasets:
            return None
        
        df = self.datasets[dataset_name].copy()
    
        from sklearn.preprocessing import LabelEncoder
        
        categorical_cols = df.select_dtypes(include=['object']).columns
        encoders = {}
        
        for col in categorical_cols:
            if col != 'id':
                le = LabelEncoder()
                df[f'{col}_encoded'] = le.fit_transform(df[col])
                encoders[col] = le
        
        return df, encoders

def initialize_datasets():
    """Initialize and export all datasets"""
    loader = DatasetLoader()
    
    print("Loading datasets...")
    loader.load_resume_dataset()
    loader.load_job_dataset()
    loader.load_salary_dataset()
    
    print("\nDataset Statistics:")
    stats = loader.get_statistics()
    for name, info in stats.items():
        print(f"\n{name.upper()}:")
        print(f"  Rows: {info['rows']}")
        print(f"  Columns: {info['columns']}")
        print(f"  Memory: {info['memory_usage']}")
    
    print("\nExporting for Power BI...")
    export_dir = loader.export_for_powerbi()
    
    print(f"\nAll datasets ready in: {export_dir}")
    return loader

if __name__ == '__main__':
    initialize_datasets()