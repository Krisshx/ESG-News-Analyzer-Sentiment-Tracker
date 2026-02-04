const express = require('express');
const router = express.Router();
const Article = require('../models/Article');
const Company = require('../models/Company');
const { analyzeSentiment, categorizeESG, generateSummary } = require('../utils/aiAnalyzer');

// Get all articles with optional filters
router.get('/', async (req, res) => {
  try {
    const { company, sentiment, category, page = 1, limit = 10 } = req.query;
    const query = {};

    if (company) {
      query.company = company;
    }
    if (sentiment) {
      query.sentiment = sentiment;
    }
    if (category) {
      query.mainCategory = category;
    }

    const skip = (page - 1) * limit;
    const articles = await Article.find(query)
      .populate('company')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Article.countDocuments(query);

    res.json({
      articles,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single article
router.get('/:id', async (req, res) => {
  try {
    const article = await Article.findById(req.params.id).populate('company');
    if (!article) {
      return res.status(404).json({ message: 'Article not found' });
    }
    res.json(article);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create article with AI analysis
router.post('/', async (req, res) => {
  try {
    const { title, description, content, company, source, url, publishedDate } = req.body;

    if (!title || !content || !company) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    let companyDoc = await Company.findOne({ name: company });
    if (!companyDoc) {
      companyDoc = new Company({ name: company });
      await companyDoc.save();
    }

    // AI Analysis
    const sentimentData = await analyzeSentiment(content, company);
    const esgData = await categorizeESG(content, company);
    const summaryData = await generateSummary(content, company);

    const article = new Article({
      title,
      description,
      content,
      company: companyDoc._id,
      companyName: company,
      source,
      url,
      publishedDate: publishedDate || new Date(),
      sentiment: sentimentData.sentiment,
      sentimentScore: sentimentData.score,
      esgCategories: esgData.categories,
      mainCategory: esgData.mainCategory,
      confidenceScore: esgData.confidence,
      aiSummary: summaryData.summary,
      keyPoints: summaryData.keyPoints
    });

    const newArticle = await article.save();
    await newArticle.populate('company');

    res.status(201).json(newArticle);
  } catch (error) {
    console.error('Error creating article:', error);
    res.status(400).json({ message: error.message });
  }
});

// Batch create articles
router.post('/batch/create', async (req, res) => {
  try {
    const { articles } = req.body;

    if (!Array.isArray(articles) || articles.length === 0) {
      return res.status(400).json({ message: 'Invalid articles array' });
    }

    const createdArticles = [];
    for (const articleData of articles) {
      try {
        const { title, description, content, company, source, publishedDate } = articleData;

        let companyDoc = await Company.findOne({ name: company });
        if (!companyDoc) {
          companyDoc = new Company({ name: company });
          await companyDoc.save();
        }

        // AI Analysis
        const sentimentData = await analyzeSentiment(content, company);
        const esgData = await categorizeESG(content, company);
        const summaryData = await generateSummary(content, company);

        const article = new Article({
          title,
          description,
          content,
          company: companyDoc._id,
          companyName: company,
          source,
          publishedDate: publishedDate || new Date(),
          sentiment: sentimentData.sentiment,
          sentimentScore: sentimentData.score,
          esgCategories: esgData.categories,
          mainCategory: esgData.mainCategory,
          confidenceScore: esgData.confidence,
          aiSummary: summaryData.summary,
          keyPoints: summaryData.keyPoints
        });

        const saved = await article.save();
        createdArticles.push(saved);
      } catch (err) {
        console.error('Error creating individual article:', err);
      }
    }

    res.status(201).json({
      message: `Created ${createdArticles.length} articles`,
      articles: createdArticles
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
