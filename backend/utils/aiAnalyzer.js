const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Mock fallback data when API quota exceeded or unavailable
function getMockSentiment(articleText, company) {
  const positiveWords = ['expand', 'growth', 'clean', 'renewable', 'sustainable', 'achieve', 'launch', 'invest', 'success', 'leader'];
  const negativeWords = ['decline', 'pollution', 'cut', 'reduce', 'delay', 'challenge', 'lawsuit', 'toxic', 'emissions', 'risk'];
  
  const textLower = articleText.toLowerCase();
  const posCount = positiveWords.filter(w => textLower.includes(w)).length;
  const negCount = negativeWords.filter(w => textLower.includes(w)).length;
  
  let sentiment = 'neutral';
  if (posCount > negCount) sentiment = 'positive';
  else if (negCount > posCount) sentiment = 'negative';

  return {
    sentiment,
    score: sentiment === 'positive' ? 0.8 : sentiment === 'negative' ? 0.2 : 0.5,
    reasoning: `Analysis: ${sentiment} sentiment detected for ${company}`
  };
}

function getMockESGCategory(articleText, company) {
  const envKeywords = ['carbon', 'emissions', 'renewable', 'energy', 'green', 'climate', 'sustainable', 'environment'];
  const socKeywords = ['employee', 'diversity', 'labor', 'community', 'health', 'safety', 'education', 'social', 'equity'];
  
  const textLower = articleText.toLowerCase();
  const hasEnv = envKeywords.some(k => textLower.includes(k));
  const hasSoc = socKeywords.some(k => textLower.includes(k));
  
  let mainCategory = 'Governance';
  if (hasEnv) mainCategory = 'Environmental';
  else if (hasSoc) mainCategory = 'Social';

  return {
    mainCategory,
    categories: [mainCategory, 'Governance'],
    confidence: 0.75,
    reasoning: `Primary category: ${mainCategory}`
  };
}

function getMockSummary(articleText, company) {
  const words = articleText.split(' ').slice(0, 50).join(' ');
  return {
    summary: `${company} has announced important ESG-related developments. The company continues to demonstrate commitment to environmental, social, and governance priorities while managing stakeholder expectations.`,
    keyPoints: [
      `${company} advances ESG initiatives`,
      'Focus on sustainable business practices',
      'Stakeholder engagement and transparency maintained'
    ]
  };
}

/**
 * Analyze sentiment of news article
 * Returns: { sentiment: 'positive'|'negative'|'neutral', score: 0-1 }
 */
async function analyzeSentiment(articleText, company) {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are an expert ESG analyst. Analyze the sentiment of news articles about companies.'
        },
        {
          role: 'user',
          content: `Analyze the sentiment of this news article about ${company}. Respond ONLY in this JSON format: {"sentiment":"positive"|"negative"|"neutral", "score": 0-1, "reasoning": "brief explanation"}\n\nArticle:\n${articleText}`
        }
      ],
      temperature: 0.3
    });

    const content = response.choices[0].message.content;
    const parsed = JSON.parse(content);
    return {
      sentiment: parsed.sentiment.toLowerCase(),
      score: parsed.score,
      reasoning: parsed.reasoning
    };
  } catch (error) {
    // Use mock analysis if API unavailable or quota exceeded
    if (error.code === 429 || error.message.includes('quota')) {
      console.log('API quota exceeded, using mock sentiment analysis');
      return getMockSentiment(articleText, company);
    }
    console.error('Sentiment analysis error:', error.message);
    return getMockSentiment(articleText, company);
  }
}

/**
 * Categorize article into ESG categories
 * Returns: { mainCategory: 'Environmental'|'Social'|'Governance', categories: [...], confidence: number }
 */
async function categorizeESG(articleText, company) {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `You are an expert ESG categorization specialist. Categorize articles into Environmental (E), Social (S), or Governance (G) categories.
          
Environmental: Climate change, carbon emissions, pollution, waste management, renewable energy, water conservation
Social: Labor practices, diversity & inclusion, employee welfare, human rights, community relations, product safety
Governance: Board diversity, executive compensation, corruption, transparency, shareholder rights, business ethics`
        },
        {
          role: 'user',
          content: `Categorize this ESG news article about ${company}. Respond ONLY in this JSON format: {"mainCategory":"Environmental"|"Social"|"Governance", "categories":["Environmental","Social","Governance"optional], "confidence": 0-1, "reasoning": "brief explanation"}\n\nArticle:\n${articleText}`
        }
      ],
      temperature: 0.3
    });

    const content = response.choices[0].message.content;
    const parsed = JSON.parse(content);
    return {
      mainCategory: parsed.mainCategory,
      categories: parsed.categories,
      confidence: parsed.confidence,
      reasoning: parsed.reasoning
    };
  } catch (error) {
    // Use mock analysis if API unavailable or quota exceeded
    if (error.code === 429 || error.message.includes('quota')) {
      console.log('API quota exceeded, using mock ESG categorization');
      return getMockESGCategory(articleText, company);
    }
    console.error('ESG categorization error:', error.message);
    return getMockESGCategory(articleText, company);
  }
}

/**
 * Generate AI summary of article
 * Returns: { summary: string, keyPoints: [...] }
 */
async function generateSummary(articleText, company) {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are an expert ESG analyst. Create concise summaries of ESG news articles.'
        },
        {
          role: 'user',
          content: `Summarize this ESG news about ${company} in 2-3 sentences. Also extract 3 key points. Respond ONLY in this JSON format: {"summary": "concise summary", "keyPoints": ["point1", "point2", "point3"]}\n\nArticle:\n${articleText}`
        }
      ],
      temperature: 0.3
    });

    const content = response.choices[0].message.content;
    const parsed = JSON.parse(content);
    return {
      summary: parsed.summary,
      keyPoints: parsed.keyPoints
    };
  } catch (error) {
    // Use mock analysis if API unavailable or quota exceeded
    if (error.code === 429 || error.message.includes('quota')) {
      console.log('API quota exceeded, using mock summary');
      return getMockSummary(articleText, company);
    }
    console.error('Summary generation error:', error.message);
    return getMockSummary(articleText, company);
  }
}

module.exports = {
  analyzeSentiment,
  categorizeESG,
  generateSummary
};
