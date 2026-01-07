import numpy as np
import pandas as pd
from sklearn.ensemble import GradientBoostingRegressor
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import mean_absolute_error, r2_score
import pickle
import os

from data.dataset_loader import DatasetLoader

class ModelTrainer:
    def __init__(self):
        self.loader = DatasetLoader()
        self.models = {}
        self.encoders = {}
    
    def train_salary_model(self):
        """Train salary prediction model"""
        print("Training Salary Prediction Model...")
        
        df = self.loader.load_salary_dataset()
        
        feature_cols = ['experience', 'skills_count']
        
        for col in ['role', 'level', 'location', 'company_type']:
            le = LabelEncoder()
            df[f'{col}_encoded'] = le.fit_transform(df[col])
            self.encoders[col] = le
            feature_cols.append(f'{col}_encoded')
        
        X = df[feature_cols]
        y = df['salary']
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        model = GradientBoostingRegressor(
            n_estimators=100,
            learning_rate=0.1,
            max_depth=5,
            random_state=42
        )
        
        model.fit(X_train, y_train)
        
        train_score = model.score(X_train, y_train)
        test_score = model.score(X_test, y_test)
        
        predictions = model.predict(X_test)
        mae = mean_absolute_error(y_test, predictions)
        
        print(f"Training R² Score: {train_score:.3f}")
        print(f"Testing R² Score: {test_score:.3f}")
        print(f"Mean Absolute Error: ₹{mae:,.0f}")
        
        self.models['salary'] = model
        
        self._save_model(model, 'salary_model.pkl')
        self._save_encoders()
        
        return model, test_score
    
    def train_career_transition_model(self):
        """Train career transition probability model"""
        print("\nTraining Career Transition Model...")
        
        transitions = []
        
        for i in range(1000):
            current_exp = np.random.randint(0, 15)
            skills_count = np.random.randint(5, 20)
            
            base_prob = 0.5
            exp_factor = min(current_exp / 10, 0.3)
            skill_factor = min(skills_count / 20, 0.2)
            
            success_prob = base_prob + exp_factor + skill_factor
            success = 1 if np.random.random() < success_prob else 0
            
            transitions.append({
                'experience': current_exp,
                'skills_count': skills_count,
                'success': success
            })
        
        df = pd.DataFrame(transitions)
        
        X = df[['experience', 'skills_count']]
        y = df['success']
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        from sklearn.ensemble import RandomForestClassifier
        
        model = RandomForestClassifier(
            n_estimators=100,
            random_state=42
        )
        
        model.fit(X_train, y_train)
        
        train_acc = model.score(X_train, y_train)
        test_acc = model.score(X_test, y_test)
        
        print(f"Training Accuracy: {train_acc:.3f}")
        print(f"Testing Accuracy: {test_acc:.3f}")
        
        self.models['career_transition'] = model
        self._save_model(model, 'career_model.pkl')
        
        return model, test_acc
    
    def _save_model(self, model, filename):
        """Save trained model"""
        models_dir = 'models'
        os.makedirs(models_dir, exist_ok=True)
        
        filepath = os.path.join(models_dir, filename)
        with open(filepath, 'wb') as f:
            pickle.dump(model, f)
        
        print(f"Saved model to {filepath}")
    
    def _save_encoders(self):
        """Save label encoders"""
        filepath = 'models/encoders.pkl'
        with open(filepath, 'wb') as f:
            pickle.dump(self.encoders, f)
        
        print(f"Saved encoders to {filepath}")
    
    def train_all(self):
        """Train all models"""
        print("=" * 60)
        print("TRAINING ALL ML MODELS")
        print("=" * 60)
        
        print("\nLoading datasets...")
        self.loader.load_resume_dataset()
        self.loader.load_job_dataset()
        self.loader.load_salary_dataset()
        
        salary_model, salary_score = self.train_salary_model()
        career_model, career_score = self.train_career_transition_model()
        
        print("\nExporting datasets...")
        self.loader.export_for_powerbi()
        
        print("\n" + "=" * 60)
        print("ALL MODELS TRAINED SUCCESSFULLY!")
        print("=" * 60)
        print(f"\nSalary Model R² Score: {salary_score:.3f}")
        print(f"Career Model Accuracy: {career_score:.3f}")
        print("\nModels saved in: ./models/")
        print("Datasets exported to: ./exports/")

if __name__ == '__main__':
    trainer = ModelTrainer()
    trainer.train_all()