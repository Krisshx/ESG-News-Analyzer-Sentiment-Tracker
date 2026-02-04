const express = require('express');
const router = express.Router();
const Company = require('../models/Company');
const Article = require('../models/Article');

// Get all companies
router.get('/', async (req, res) => {
  try {
    const companies = await Company.find().sort({ name: 1 });
    res.json(companies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Search companies
router.get('/search', async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) {
      return res.status(400).json({ message: 'Search query required' });
    }

    const companies = await Company.find({
      name: { $regex: query, $options: 'i' }
    });

    res.json(companies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get company by ID with articles and analytics
router.get('/:id', async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    const articles = await Article.find({ company: req.params.id })
      .sort({ createdAt: -1 });

    // Calculate analytics
    const sentimentCounts = {
      positive: articles.filter(a => a.sentiment === 'positive').length,
      negative: articles.filter(a => a.sentiment === 'negative').length,
      neutral: articles.filter(a => a.sentiment === 'neutral').length
    };

    const esgCategoryCounts = {
      Environmental: 0,
      Social: 0,
      Governance: 0
    };

    articles.forEach(article => {
      if (article.mainCategory) {
        esgCategoryCounts[article.mainCategory]++;
      }
    });

    res.json({
      company,
      articles,
      analytics: {
        totalArticles: articles.length,
        sentimentCounts,
        esgCategoryCounts
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create company
router.post('/', async (req, res) => {
  const { name, sector, industry, description, website } = req.body;

  const company = new Company({
    name,
    sector,
    industry,
    description,
    website
  });

  try {
    const newCompany = await company.save();
    res.status(201).json(newCompany);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
