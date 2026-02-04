const express = require('express');
const router = express.Router();
const Article = require('../models/Article');

// Get summary for company
router.get('/company/:company', async (req, res) => {
  try {
    const { company } = req.params;
    const articles = await Article.find({ companyName: company });

    if (articles.length === 0) {
      return res.json({
        company,
        message: 'No articles found',
        summary: null
      });
    }

    // Aggregate data
    const summary = {
      company,
      totalArticles: articles.length,
      sentimentBreakdown: {
        positive: articles.filter(a => a.sentiment === 'positive').length,
        negative: articles.filter(a => a.sentiment === 'negative').length,
        neutral: articles.filter(a => a.sentiment === 'neutral').length
      },
      esgBreakdown: {
        Environmental: articles.filter(a => a.mainCategory === 'Environmental').length,
        Social: articles.filter(a => a.mainCategory === 'Social').length,
        Governance: articles.filter(a => a.mainCategory === 'Governance').length
      },
      topPositiveArticles: articles
        .filter(a => a.sentiment === 'positive')
        .sort((a, b) => b.sentimentScore - a.sentimentScore)
        .slice(0, 3)
        .map(a => ({ title: a.title, summary: a.aiSummary })),
      topNegativeArticles: articles
        .filter(a => a.sentiment === 'negative')
        .sort((a, b) => b.sentimentScore - a.sentimentScore)
        .slice(0, 3)
        .map(a => ({ title: a.title, summary: a.aiSummary })),
      averageSentimentScore: articles.reduce((sum, a) => sum + a.sentimentScore, 0) / articles.length,
      latestUpdate: articles[articles.length - 1].createdAt
    };

    res.json(summary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get article summaries by category
router.get('/by-category/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const articles = await Article.find({ mainCategory: category })
      .sort({ createdAt: -1 })
      .limit(20);

    const summaries = articles.map(a => ({
      id: a._id,
      title: a.title,
      company: a.companyName,
      category: a.mainCategory,
      sentiment: a.sentiment,
      summary: a.aiSummary,
      keyPoints: a.keyPoints,
      date: a.createdAt
    }));

    res.json({
      category,
      total: summaries.length,
      summaries
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
