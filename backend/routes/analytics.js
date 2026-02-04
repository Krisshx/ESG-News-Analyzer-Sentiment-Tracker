const express = require('express');
const router = express.Router();
const Article = require('../models/Article');
const { startOfMonth, endOfMonth, startOfWeek, endOfWeek } = require('date-fns');

// Get sentiment trends over time
router.get('/sentiment-trends', async (req, res) => {
  try {
    const { company, period = 'month' } = req.query;
    const query = {};

    if (company) {
      query.companyName = company;
    }

    const articles = await Article.find(query).sort({ createdAt: 1 });

    // Group by date and sentiment
    const trends = {};
    articles.forEach(article => {
      const date = article.createdAt.toISOString().split('T')[0];
      if (!trends[date]) {
        trends[date] = { positive: 0, negative: 0, neutral: 0 };
      }
      trends[date][article.sentiment]++;
    });

    const formattedTrends = Object.entries(trends).map(([date, counts]) => ({
      date,
      ...counts,
      total: counts.positive + counts.negative + counts.neutral
    }));

    res.json(formattedTrends);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get ESG category distribution
router.get('/esg-distribution', async (req, res) => {
  try {
    const { company } = req.query;
    const query = {};

    if (company) {
      query.companyName = company;
    }

    const articles = await Article.find(query);

    const distribution = {
      Environmental: 0,
      Social: 0,
      Governance: 0
    };

    articles.forEach(article => {
      if (article.mainCategory) {
        distribution[article.mainCategory]++;
      }
    });

    res.json(distribution);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get sentiment distribution
router.get('/sentiment-distribution', async (req, res) => {
  try {
    const { company } = req.query;
    const query = {};

    if (company) {
      query.companyName = company;
    }

    const articles = await Article.find(query);

    const distribution = {
      positive: 0,
      negative: 0,
      neutral: 0
    };

    articles.forEach(article => {
      distribution[article.sentiment]++;
    });

    res.json(distribution);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get top ESG issues
router.get('/top-issues', async (req, res) => {
  try {
    const { company, limit = 5 } = req.query;
    const query = {};

    if (company) {
      query.companyName = company;
    }

    const pipeline = [
      { $match: query },
      { $group: { _id: '$mainCategory', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: parseInt(limit) }
    ];

    const topIssues = await Article.aggregate(pipeline);

    res.json(topIssues);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get trending topics
router.get('/trending-topics', async (req, res) => {
  try {
    const { company, limit = 10 } = req.query;
    const query = {};

    if (company) {
      query.companyName = company;
    }

    const articles = await Article.find(query).sort({ createdAt: -1 }).limit(50);

    const wordFreq = {};
    articles.forEach(article => {
      const words = article.title.toLowerCase().split(/\s+/);
      words.forEach(word => {
        if (word.length > 3) {
          wordFreq[word] = (wordFreq[word] || 0) + 1;
        }
      });
    });

    const trending = Object.entries(wordFreq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, parseInt(limit))
      .map(([topic, count]) => ({ topic, count }));

    res.json(trending);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get company rankings by sentiment
router.get('/company-rankings', async (req, res) => {
  try {
    const articles = await Article.find();

    const companyStats = {};
    articles.forEach(article => {
      const name = article.companyName;
      if (!companyStats[name]) {
        companyStats[name] = {
          total: 0,
          positive: 0,
          negative: 0,
          neutral: 0,
          avgScore: 0
        };
      }
      companyStats[name].total++;
      companyStats[name][article.sentiment]++;
      companyStats[name].avgScore += article.sentimentScore;
    });

    const rankings = Object.entries(companyStats).map(([name, stats]) => ({
      company: name,
      ...stats,
      avgScore: stats.avgScore / stats.total,
      sentimentRatio: stats.positive / stats.total
    })).sort((a, b) => b.sentimentRatio - a.sentimentRatio);

    res.json(rankings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
