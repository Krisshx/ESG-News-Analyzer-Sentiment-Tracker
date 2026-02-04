require('dotenv').config();
const mongoose = require('mongoose');
const Company = require('../models/Company');
const Article = require('../models/Article');
const mockArticles = require('../utils/mockNewsData');

// Mock AI analysis to avoid API quota issues
function getMockAIAnalysis(content, company) {
  // Determine sentiment based on keywords
  let sentiment = 'neutral';
  const positiveWords = ['expand', 'growth', 'clean', 'renewable', 'sustainable', 'achieve', 'launch', 'invest'];
  const negativeWords = ['decline', 'pollution', 'cut', 'reduce', 'delay', 'challenge', 'lawsuit'];
  
  const contentLower = content.toLowerCase();
  const posCount = positiveWords.filter(w => contentLower.includes(w)).length;
  const negCount = negativeWords.filter(w => contentLower.includes(w)).length;
  
  if (posCount > negCount) sentiment = 'positive';
  else if (negCount > posCount) sentiment = 'negative';

  // Determine ESG category based on keywords
  let mainCategory = 'Governance';
  const envKeywords = ['carbon', 'emissions', 'renewable', 'energy', 'green', 'climate', 'sustainable'];
  const socKeywords = ['employee', 'diversity', 'labor', 'community', 'health', 'safety', 'education'];
  
  const hasEnv = envKeywords.some(k => contentLower.includes(k));
  const hasSoc = socKeywords.some(k => contentLower.includes(k));
  
  if (hasEnv) mainCategory = 'Environmental';
  else if (hasSoc) mainCategory = 'Social';

  return {
    sentiment,
    sentimentScore: sentiment === 'positive' ? 0.8 : sentiment === 'negative' ? 0.2 : 0.5,
    mainCategory,
    categories: [mainCategory, 'Governance'],
    confidenceScore: 0.85,
    summary: `${company} announced a ${sentiment} development regarding ${mainCategory.toLowerCase()} initiatives. The company continues to focus on ESG commitments and stakeholder engagement.`,
    keyPoints: [
      `${company} demonstrates ${sentiment} ESG performance`,
      `Focus area: ${mainCategory}`,
      'Stakeholder engagement and transparency maintained'
    ]
  };
}

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/esg-news-analyzer');
    console.log('✓ Connected to MongoDB');

    // Clear existing data
    await Article.deleteMany({});
    await Company.deleteMany({});
    console.log('✓ Cleared existing data');

    // Get unique companies
    const uniqueCompanies = [...new Set(mockArticles.map(a => a.company))];

    // Create companies
    const companies = {};
    for (const companyName of uniqueCompanies) {
      const company = new Company({ name: companyName });
      await company.save();
      companies[companyName] = company._id;
      console.log(`  ✓ Created company: ${companyName}`);
    }

    // Create articles with mock AI analysis
    for (const mockArticle of mockArticles) {
      try {
        console.log(`  Processing: ${mockArticle.title}...`);

        const analysis = getMockAIAnalysis(mockArticle.content, mockArticle.company);

        const article = new Article({
          title: mockArticle.title,
          description: mockArticle.description,
          content: mockArticle.content,
          company: companies[mockArticle.company],
          companyName: mockArticle.company,
          source: mockArticle.source,
          publishedDate: mockArticle.publishedDate,
          sentiment: analysis.sentiment,
          sentimentScore: analysis.sentimentScore,
          esgCategories: analysis.categories,
          mainCategory: analysis.mainCategory,
          confidenceScore: analysis.confidenceScore,
          aiSummary: analysis.summary,
          keyPoints: analysis.keyPoints
        });

        await article.save();
        console.log(`    ✓ Article created`);
      } catch (err) {
        console.error(`    ✗ Error: ${err.message}`);
      }
    }

    console.log('\n✓ Database seeding completed successfully!');
    console.log(`  • ${uniqueCompanies.length} companies created`);
    console.log(`  • ${mockArticles.length} articles created with AI analysis`);
    process.exit(0);
  } catch (error) {
    console.error('✗ Error seeding database:', error.message);
    process.exit(1);
  }
}

seedDatabase();
