const fs = require('fs').promises;
const path = require('path');

class Database {
  constructor() {
    this.useMongoDB = process.env.USE_MONGODB === 'true';
    this.dataDir = path.join(__dirname, '../../data');
    this.mongoose = null;
    this.models = {};
  }

  async initialize() {
    if (this.useMongoDB) {
      this.mongoose = require('mongoose');
      await this.mongoose.connect(process.env.MONGODB_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      console.log('Connected to MongoDB');
      this.initializeMongoModels();
    } else {
      await this.ensureDirectories();
      console.log('Using File-based storage');
    }
  }

  async ensureDirectories() {
    const dirs = [
      this.dataDir,
      path.join(this.dataDir, 'resumes'),
      path.join(this.dataDir, 'analysis'),
    ];
    for (const dir of dirs) {
      await fs.mkdir(dir, { recursive: true });
    }
    
    const files = ['users.json', 'profiles.json', 'analyses.json'];
    for (const file of files) {
      const filePath = path.join(this.dataDir, file);
      try {
        await fs.access(filePath);
      } catch {
        await fs.writeFile(filePath, JSON.stringify([]));
      }
    }
  }

  initializeMongoModels() {
    const mongoose = this.mongoose;
    
    const UserProfileSchema = new mongoose.Schema({
      userId: { type: String, required: true, unique: true },
      name: String,
      email: String,
      resumePath: String,
      skills: [String],
      experience: Number,
      currentRole: String,
      targetRole: String,
      createdAt: { type: Date, default: Date.now },
      updatedAt: { type: Date, default: Date.now }
    });

    const AnalysisSchema = new mongoose.Schema({
      analysisId: { type: String, required: true, unique: true },
      userId: String,
      extractedSkills: [String],
      missingSkills: [String],
      careerPath: Array,
      salaryForecast: Object,
      recommendations: Array,
      createdAt: { type: Date, default: Date.now }
    });

    this.models.UserProfile = mongoose.model('UserProfile', UserProfileSchema);
    this.models.Analysis = mongoose.model('Analysis', AnalysisSchema);
  }


  async create(collection, data) {
    if (this.useMongoDB) {
      const Model = this.models[this.getModelName(collection)];
      const doc = new Model(data);
      return await doc.save();
    } else {
      const filePath = path.join(this.dataDir, `${collection}.json`);
      const items = await this.readJSON(filePath);
      items.push(data);
      await this.writeJSON(filePath, items);
      return data;
    }
  }

  async findOne(collection, query) {
    if (this.useMongoDB) {
      const Model = this.models[this.getModelName(collection)];
      return await Model.findOne(query);
    } else {
      const filePath = path.join(this.dataDir, `${collection}.json`);
      const items = await this.readJSON(filePath);
      return items.find(item => {
        return Object.keys(query).every(key => item[key] === query[key]);
      });
    }
  }

  async findAll(collection, query = {}) {
    if (this.useMongoDB) {
      const Model = this.models[this.getModelName(collection)];
      return await Model.find(query);
    } else {
      const filePath = path.join(this.dataDir, `${collection}.json`);
      const items = await this.readJSON(filePath);
      if (Object.keys(query).length === 0) return items;
      
      return items.filter(item => {
        return Object.keys(query).every(key => item[key] === query[key]);
      });
    }
  }

  async updateOne(collection, query, updateData) {
    if (this.useMongoDB) {
      const Model = this.models[this.getModelName(collection)];
      return await Model.findOneAndUpdate(query, updateData, { new: true });
    } else {
      const filePath = path.join(this.dataDir, `${collection}.json`);
      const items = await this.readJSON(filePath);
      const index = items.findIndex(item => {
        return Object.keys(query).every(key => item[key] === query[key]);
      });
      
      if (index !== -1) {
        items[index] = { ...items[index], ...updateData, updatedAt: new Date() };
        await this.writeJSON(filePath, items);
        return items[index];
      }
      return null;
    }
  }

  async deleteOne(collection, query) {
    if (this.useMongoDB) {
      const Model = this.models[this.getModelName(collection)];
      return await Model.findOneAndDelete(query);
    } else {
      const filePath = path.join(this.dataDir, `${collection}.json`);
      const items = await this.readJSON(filePath);
      const index = items.findIndex(item => {
        return Object.keys(query).every(key => item[key] === query[key]);
      });
      
      if (index !== -1) {
        const deleted = items.splice(index, 1)[0];
        await this.writeJSON(filePath, items);
        return deleted;
      }
      return null;
    }
  }

  async readJSON(filePath) {
    try {
      const data = await fs.readFile(filePath, 'utf-8');
      return JSON.parse(data);
    } catch {
      return [];
    }
  }

  async writeJSON(filePath, data) {
    await fs.writeFile(filePath, JSON.stringify(data, null, 2));
  }

  getModelName(collection) {
    const modelMap = {
      'users': 'UserProfile',
      'profiles': 'UserProfile',
      'analyses': 'Analysis'
    };
    return modelMap[collection] || collection;
  }
}

const db = new Database();
module.exports = db;