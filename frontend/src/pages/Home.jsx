import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

function Home({ companies }) {
  const [topArticles, setTopArticles] = useState([]);
  const [rankings, setRankings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHomeData();
  }, []);

  const fetchHomeData = async () => {
    try {
      const [articlesRes, rankingsRes] = await Promise.all([
        fetch('http://localhost:5000/api/news?limit=6'),
        fetch('http://localhost:5000/api/analytics/company-rankings')
      ]);

      const articles = await articlesRes.json();
      const ranks = await rankingsRes.json();

      setTopArticles(articles.articles || []);
      setRankings(ranks.slice(0, 5));
      setLoading(false);
    } catch (error) {
      console.error('Error fetching home data:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="home loading">Loading...</div>;
  }

  return (
    <div className="home">
      <div className="hero">
        <h1>ESG News Analyzer & Sentiment Tracker</h1>
        <p>Track ESG-related news and sentiment for major companies</p>
      </div>

      <div className="home-grid">
        <section className="section">
          <h2>🏆 Top ESG Companies</h2>
          <div className="rankings-list">
            {rankings.map((company, idx) => (
              <div key={idx} className="ranking-item">
                <span className="rank-badge">{idx + 1}</span>
                <div className="rank-info">
                  <h4>{company.company}</h4>
                  <p>Sentiment Ratio: {(company.sentimentRatio * 100).toFixed(1)}%</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <h2>📊 Latest News</h2>
          <div className="news-preview">
            {topArticles.slice(0, 6).map((article) => (
              <div key={article._id} className="news-item">
                <h4>{article.title}</h4>
                <p className="news-company">{article.companyName}</p>
                <span
                  className={`sentiment-badge sentiment-${article.sentiment}`}
                >
                  {article.sentiment}
                </span>
              </div>
            ))}
          </div>
          <Link to="/dashboard" className="view-all-btn">View All News →</Link>
        </section>
      </div>

      <section className="section full-width">
        <h2>📈 Featured Companies</h2>
        <div className="companies-grid">
          {companies.slice(0, 6).map(company => (
            <Link
              key={company._id}
              to={`/company/${company._id}`}
              className="company-card"
            >
              <h3>{company.name}</h3>
              <p>{company.sector || 'Tech & Innovation'}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
