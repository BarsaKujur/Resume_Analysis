
class RecommendationService {
    generateRecommendations(skills, targetRole, careerPath) {
      const recommendations = {
        learning_path: this.generateLearningPath(targetRole),
        courses: this.generateCourses(targetRole),
        projects: this.generateProjects(targetRole),
        networking: this.generateNetworking(targetRole),
        certifications: this.generateCertifications(targetRole)
      };
  
      return recommendations;
    }
  
    generateLearningPath(targetRole) {
      const pathMap = {
        'Software Engineer': [
          {
            phase: 'Foundation (Months 1-3)',
            focus: 'Core Programming & Web Development',
            activities: [
              'Master JavaScript fundamentals and ES6+ features',
              'Learn HTML5, CSS3, and responsive design principles',
              'Understand Git version control and collaboration workflows',
              'Build 3-5 small projects to practice fundamentals'
            ]
          },
          {
            phase: 'Growth (Months 4-6)',
            focus: 'Modern Frameworks & Backend',
            activities: [
              'Deep dive into React or Vue.js for frontend development',
              'Learn Node.js and Express for backend development',
              'Master database concepts with SQL and MongoDB',
              'Contribute to open source projects on GitHub'
            ]
          },
          {
            phase: 'Mastery (Months 7-12)',
            focus: 'Advanced Concepts & Best Practices',
            activities: [
              'Study system design and architectural patterns',
              'Learn testing frameworks (Jest, Mocha, Cypress)',
              'Practice data structures and algorithms daily',
              'Build a full-stack capstone project for portfolio'
            ]
          }
        ],
        'Senior Software Engineer': [
          {
            phase: 'Technical Depth (Months 1-4)',
            focus: 'System Design & Architecture',
            activities: [
              'Master system design patterns and scalability',
              'Learn microservices architecture and best practices',
              'Study distributed systems and cloud architecture',
              'Design and document technical solutions'
            ]
          },
          {
            phase: 'Leadership (Months 5-8)',
            focus: 'Technical Leadership & Mentoring',
            activities: [
              'Mentor junior developers and conduct code reviews',
              'Lead technical discussions and architecture decisions',
              'Improve team processes and development workflows',
              'Present technical topics at team meetings'
            ]
          },
          {
            phase: 'Mastery (Months 9-12)',
            focus: 'Innovation & Impact',
            activities: [
              'Drive technical initiatives and improvements',
              'Influence product and engineering strategy',
              'Build technical documentation and standards',
              'Contribute to engineering culture and best practices'
            ]
          }
        ],
        'Data Scientist': [
          {
            phase: 'Foundation (Months 1-3)',
            focus: 'Statistics & Programming',
            activities: [
              'Master Python and key libraries (NumPy, Pandas)',
              'Learn statistics, probability, and linear algebra',
              'Study SQL for data querying and manipulation',
              'Complete introductory ML courses on Coursera'
            ]
          },
          {
            phase: 'Growth (Months 4-6)',
            focus: 'Machine Learning',
            activities: [
              'Learn supervised and unsupervised learning algorithms',
              'Master scikit-learn and TensorFlow/PyTorch',
              'Build end-to-end ML projects for portfolio',
              'Participate in Kaggle competitions'
            ]
          },
          {
            phase: 'Mastery (Months 7-12)',
            focus: 'Deep Learning & Deployment',
            activities: [
              'Study deep learning and neural networks',
              'Learn model deployment and MLOps practices',
              'Work on real-world data science problems',
              'Contribute to data science community'
            ]
          }
        ]
      };
      const matchingKey = Object.keys(pathMap).find(key => 
        targetRole.toLowerCase().includes(key.toLowerCase())
      );
  
      return pathMap[matchingKey] || pathMap['Software Engineer'];
    }
  
    generateCourses(targetRole) {
      const courseMap = {
        'Software Engineer': [
          {
            title: 'The Complete JavaScript Course 2024',
            platform: 'Udemy',
            duration: '69 hours'
          },
          {
            title: 'React - The Complete Guide',
            platform: 'Udemy',
            duration: '48 hours'
          },
          {
            title: 'Node.js, Express, MongoDB & More',
            platform: 'Udemy',
            duration: '42 hours'
          },
          {
            title: 'Master the Coding Interview',
            platform: 'Udemy',
            duration: '38 hours'
          },
          {
            title: 'CS50: Introduction to Computer Science',
            platform: 'Harvard (edX)',
            duration: '12 weeks'
          }
        ],
        'Senior Software Engineer': [
          {
            title: 'Grokking the System Design Interview',
            platform: 'Educative',
            duration: '40 hours'
          },
          {
            title: 'Microservices Architecture',
            platform: 'Udemy',
            duration: '35 hours'
          },
          {
            title: 'AWS Certified Solutions Architect',
            platform: 'A Cloud Guru',
            duration: '30 hours'
          },
          {
            title: 'Docker & Kubernetes: The Complete Guide',
            platform: 'Udemy',
            duration: '45 hours'
          },
          {
            title: 'Technical Leadership Masterclass',
            platform: 'Pluralsight',
            duration: '25 hours'
          }
        ],
        'Data Scientist': [
          {
            title: 'Machine Learning Specialization',
            platform: 'Coursera (Stanford)',
            duration: '3 months'
          },
          {
            title: 'Deep Learning Specialization',
            platform: 'Coursera (deeplearning.ai)',
            duration: '5 months'
          },
          {
            title: 'Python for Data Science',
            platform: 'IBM (Coursera)',
            duration: '8 weeks'
          },
          {
            title: 'Statistics for Data Science',
            platform: 'Udacity',
            duration: '4 months'
          },
          {
            title: 'Advanced SQL for Data Scientists',
            platform: 'DataCamp',
            duration: '20 hours'
          }
        ]
      };
  
      const matchingKey = Object.keys(courseMap).find(key => 
        targetRole.toLowerCase().includes(key.toLowerCase())
      );
  
      return courseMap[matchingKey] || courseMap['Software Engineer'];
    }
  
    generateProjects(targetRole) {
      const projectMap = {
        'Software Engineer': [
          'Build a full-stack e-commerce platform with payment integration',
          'Create a real-time chat application using WebSockets',
          'Develop a task management system with user authentication',
          'Build a social media dashboard with data visualization',
          'Create a blog platform with CMS functionality'
        ],
        'Senior Software Engineer': [
          'Design and implement a microservices architecture',
          'Build a scalable API gateway with rate limiting',
          'Create a distributed caching system',
          'Develop a CI/CD pipeline with automated testing',
          'Design and implement a monitoring and alerting system'
        ],
        'Data Scientist': [
          'Build a recommendation system using collaborative filtering',
          'Create a sentiment analysis model for social media',
          'Develop a time series forecasting model',
          'Build an image classification system using CNNs',
          'Create a customer churn prediction model'
        ],
        'Frontend Developer': [
          'Build a responsive portfolio website with animations',
          'Create a component library with Storybook',
          'Develop a Progressive Web App (PWA)',
          'Build a data visualization dashboard',
          'Create an accessible web application following WCAG guidelines'
        ],
        'Backend Developer': [
          'Design and implement a RESTful API with documentation',
          'Build a GraphQL server with subscriptions',
          'Create a job queue system with Redis',
          'Develop a multi-tenant SaaS application',
          'Build a caching layer with Redis and CDN integration'
        ]
      };
  
      const matchingKey = Object.keys(projectMap).find(key => 
        targetRole.toLowerCase().includes(key.toLowerCase())
      );
  
      return projectMap[matchingKey] || projectMap['Software Engineer'];
    }
  
    generateNetworking(targetRole) {
      return [
        'Attend local tech meetups and conferences in your area',
        'Join online communities (Dev.to, Hashnode, Reddit)',
        'Connect with 50+ professionals on LinkedIn in your field',
        'Participate in hackathons and coding challenges',
        'Join Discord/Slack communities for developers',
        'Contribute to open source projects and engage with maintainers',
        'Write technical blog posts and share your learnings',
        'Attend virtual tech talks and webinars',
        'Find a mentor or join mentorship programs',
        'Engage in Twitter/X tech community discussions'
      ];
    }
  
    generateCertifications(targetRole) {
      const certMap = {
        'Software Engineer': [
          'AWS Certified Developer - Associate',
          'MongoDB Certified Developer Associate',
          'Microsoft Certified: Azure Developer Associate',
          'Google Cloud Professional Cloud Developer'
        ],
        'Senior Software Engineer': [
          'AWS Certified Solutions Architect - Professional',
          'Certified Kubernetes Administrator (CKA)',
          'Google Cloud Professional Cloud Architect',
          'TOGAF 9 Certified'
        ],
        'Data Scientist': [
          'Google Cloud Professional Data Engineer',
          'AWS Certified Machine Learning - Specialty',
          'Microsoft Certified: Azure Data Scientist Associate',
          'TensorFlow Developer Certificate'
        ],
        'DevOps Engineer': [
          'AWS Certified DevOps Engineer - Professional',
          'Certified Kubernetes Administrator (CKA)',
          'Docker Certified Associate',
          'HashiCorp Certified: Terraform Associate'
        ]
      };
  
      const matchingKey = Object.keys(certMap).find(key => 
        targetRole.toLowerCase().includes(key.toLowerCase())
      );
  
      return certMap[matchingKey] || certMap['Software Engineer'];
    }
  }
  
  module.exports = new RecommendationService();