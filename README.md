# ESG News Analyzer & Sentiment Tracker

## 🌍 Project Overview

A comprehensive web application that aggregates ESG-related news about companies and uses AI to analyze sentiment and categorize issues into Environmental, Social, or Governance categories.

## ✨ Features

### 1. **Company Search & News Aggregation**
- Search for companies by name in real-time
- Display ESG-related news articles for selected company
- Store news data in MongoDB with rich metadata
- Filter and sort articles by date, sentiment, and category

### 2. **AI-Powered Sentiment Analysis**
- Analyze each news article's sentiment using OpenAI GPT-3.5-Turbo
- Classify as Positive, Negative, or Neutral
- Display sentiment score (0-1) for each article
- Real-time sentiment analysis on article creation

### 3. **AI Auto-Categorization (E/S/G)**
- Automatically categorize articles into Environmental, Social, or Governance
- Tag each article with relevant ESG category
- Filter by category for targeted viewing
- Confidence scores for each categorization

### 4. **Trend Dashboard & Visualizations**
- Charts showing sentiment trends over time
- Distribution of news across E, S, G categories (pie/bar chart)
- Top companies by sentiment ratio
- Trending topics extraction from article titles
- Company rankings by sentiment

### 5. **AI Summary Generation**
- Generate concise summaries of key ESG issues using AI
- Extract and highlight key points from articles
- Show top trending ESG topics for each company
- AI-powered insights on company ESG performance

### 6. **Responsive Design**
- Mobile-friendly interface
- Desktop and tablet optimization
- Smooth animations and transitions
- Accessibility features

## 🏗️ Tech Stack

### Backend
- **Framework**: Express.js (Node.js)
- **Database**: MongoDB
- **AI/ML**: OpenAI GPT-3.5-Turbo API
- **Validation**: express-validator
- **Authentication**: JWT (for future extensions)

### Frontend
- **Framework**: React 18
- **Routing**: React Router v6
- **Visualization**: Recharts (Charts.js alternative)
- **Styling**: CSS3 (Responsive, Mobile-first)
- **HTTP Client**: Axios

### Tools & Services
- **API**: OpenAI API (for sentiment analysis and categorization)
- **Database**: MongoDB (Local or Cloud)
- **Version Control**: Git & GitHub

## 📁 Project Structure

```
Assignment_2/
├── backend/
│   ├── models/
│   │   ├── Company.js
│   │   └── Article.js
│   ├── routes/
│   │   ├── companies.js
│   │   ├── news.js
│   │   ├── analytics.js
│   │   └── summaries.js
│   ├── utils/
│   │   ├── aiAnalyzer.js (OpenAI integration)
│   │   └── mockNewsData.js
│   ├── scripts/
│   │   └── seedData.js (Database seeding)
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── ArticleCard.jsx
│   │   │   └── Charts.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── CompanyNews.jsx
│   │   │   └── Analytics.jsx
│   │   ├── styles/
│   │   │   ├── index.css
│   │   │   ├── App.css
│   │   │   ├── Header.css
│   │   │   ├── ArticleCard.css
│   │   │   ├── Charts.css
│   │   │   ├── Home.css
│   │   │   ├── CompanyNews.css
│   │   │   ├── Dashboard.css
│   │   │   └── Analytics.css
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── .gitignore
├── README.md
└── HOW_TO_RUN.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (Local or Atlas)
- OpenAI API Key
- npm or yarn

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd Assignment_2
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env and add your MongoDB URI and OpenAI API Key
   npm run dev
   ```

3. **Setup Frontend** (in a new terminal)
   ```bash
   cd frontend
   npm install
   npm start
   ```

4. **Seed Database** (optional, for mock data)
   ```bash
   cd backend
   npm run seed
   ```

## 📊 API Endpoints

### Companies
- `GET /api/companies` - Get all companies
- `GET /api/companies/search?query=<name>` - Search companies
- `GET /api/companies/:id` - Get company details with articles
- `POST /api/companies` - Create new company

### News/Articles
- `GET /api/news` - Get all articles (paginated)
- `GET /api/news/:id` - Get single article
- `POST /api/news` - Create article with AI analysis
- `POST /api/news/batch/create` - Batch create articles

### Analytics
- `GET /api/analytics/sentiment-trends?company=<name>` - Sentiment over time
- `GET /api/analytics/esg-distribution?company=<name>` - ESG category distribution
- `GET /api/analytics/sentiment-distribution?company=<name>` - Sentiment counts
- `GET /api/analytics/top-issues?company=<name>` - Top ESG issues
- `GET /api/analytics/trending-topics?company=<name>` - Trending keywords
- `GET /api/analytics/company-rankings` - Companies ranked by sentiment

### Summaries
- `GET /api/summaries/company/:name` - Company ESG summary
- `GET /api/summaries/by-category/:category` - Articles by ESG category

## 🤖 AI Integration

### Sentiment Analysis
Uses OpenAI GPT-3.5-Turbo to analyze article sentiment:
- Returns sentiment (positive/negative/neutral)
- Confidence score (0-1)
- Detailed reasoning

### ESG Categorization
Automatically categorizes articles into:
- **Environmental (E)**: Climate, emissions, waste, water, renewables
- **Social (S)**: Labor, diversity, welfare, rights, safety
- **Governance (G)**: Board, compensation, ethics, transparency, shareholder rights

### Summary Generation
Generates concise 2-3 sentence summaries with key points extracted

## 📱 Pages & Features

### 1. **Home Page**
- Hero section with project overview
- Top ESG companies ranking
- Latest news feed
- Featured companies grid

### 2. **Dashboard**
- Real-time sentiment analysis charts
- ESG category distribution pie chart
- Sentiment distribution bar chart
- Top companies by article count
- Filter by sentiment and category
- Full news feed with AI summaries

### 3. **Company News Page**
- Company header with statistics
- Interactive charts for sentiment trends
- ESG distribution visualization
- Filter and sort controls
- Detailed article cards with AI summaries and key points

### 4. **Analytics Page**
- Company selection dropdown
- Comprehensive ESG summary card
- Sentiment trends over time
- Trending topics with frequency
- Sentiment breakdown visualization

## 🎨 Design Highlights

- **Gradient Theme**: Purple gradient (667eea to 764ba2)
- **Color Scheme**:
  - Green (#10b981) for Positive/Environmental
  - Red (#ef4444) for Negative
  - Blue (#3b82f6) for Social/Primary
  - Amber (#f59e0b) for Governance
  - Purple (#8b5cf6) for Neutral

- **Responsive Breakpoints**:
  - Desktop: 1200px+
  - Tablet: 768px - 1199px
  - Mobile: < 768px

## 🔧 Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/esg-news-analyzer
PORT=5000
NODE_ENV=development
OPENAI_API_KEY=your_api_key_here
JWT_SECRET=your_jwt_secret_here
```

### Frontend
- API base URL: http://localhost:5000/api

## 📦 Sample Companies

The application includes mock data for these companies:
- Tesla
- Amazon
- Microsoft
- BP
- Unilever
- Patagonia
- Nike
- Nestlé
- Google
- Walmart

## 🎯 Key Achievements

✅ **AI-Powered Analysis**: Real-time sentiment analysis and ESG categorization using OpenAI
✅ **Comprehensive Dashboard**: Multiple visualization types for data exploration
✅ **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
✅ **Database Integration**: MongoDB for persistent data storage
✅ **Mock Data**: Pre-seeded with 12+ realistic ESG news articles
✅ **Git Workflow**: 15+ meaningful commits with proper version control
✅ **Clean Architecture**: Modular code with clear separation of concerns
✅ **Error Handling**: Fallback mechanisms for API failures

## 🚀 Future Enhancements

- Email alerts for significant ESG events
- Watch list for tracking specific companies
- Real news API integration (NewsAPI, Bing News)
- User authentication and personalization
- Export reports as PDF
- Scheduled background jobs for automatic news fetching
- Real-time WebSocket updates
- Multi-language support

## 📝 License

MIT License - Feel free to use this project for educational purposes.

## 👨‍💻 Author

Created as part of PlantSustech Assessment 2

---

**Note**: Make sure to add your OpenAI API key to the `.env` file before running the application. The application will gracefully handle API failures with fallback responses.
