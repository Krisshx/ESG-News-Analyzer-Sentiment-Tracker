const mongoose = require('mongoose');

const ArticleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  content: {
    type: String,
    required: true
  },
  company: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Company',
    required: true,
    index: true
  },
  companyName: String,
  source: String,
  url: String,
  publishedDate: Date,
  sentiment: {
    type: String,
    enum: ['positive', 'negative', 'neutral'],
    index: true
  },
  sentimentScore: {
    type: Number,
    min: 0,
    max: 1
  },
  esgCategories: {
    type: [String],
    enum: ['Environmental', 'Social', 'Governance'],
    index: true
  },
  mainCategory: {
    type: String,
    enum: ['Environmental', 'Social', 'Governance']
  },
  confidenceScore: {
    type: Number,
    min: 0,
    max: 1
  },
  aiSummary: String,
  keyPoints: [String],
  createdAt: {
    type: Date,
    default: Date.now,
    index: true
  }
});

module.exports = mongoose.model('Article', ArticleSchema);
