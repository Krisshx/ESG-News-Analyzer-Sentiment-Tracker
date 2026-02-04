import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ArticleCard from '../components/ArticleCard';
import Charts from '../components/Charts';
import '../styles/CompanyNews.css';

function CompanyNews({ companies }) {
  const { id } = useParams();
  const [company, setCompany] = useState(null);
  const [articles, setArticles] = useState([]);
  const [filteredArticles, setFilteredArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sentimentFilter, setSentimentFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    fetchCompanyNews();
  }, [id]);

  useEffect(() => {
    applyFilters();
  }, [articles, sentimentFilter, categoryFilter, sortBy]);

  const fetchCompanyNews = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/companies/${id}`);
      const data = await response.json();
      setCompany(data.company);
      setArticles(data.articles || []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching company news:', error);
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...articles];

    if (sentimentFilter !== 'all') {
      filtered = filtered.filter(a => a.sentiment === sentimentFilter);
    }

    if (categoryFilter !== 'all') {
      filtered = filtered.filter(a => a.mainCategory === categoryFilter);
    }

    if (sortBy === 'newest') {
      filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortBy === 'mostPositive') {
      filtered.sort((a, b) => b.sentimentScore - a.sentimentScore);
    } else if (sortBy === 'mostNegative') {
      filtered.sort((a, b) => a.sentimentScore - b.sentimentScore);
    }

    setFilteredArticles(filtered);
  };

  if (loading) return <div className="company-news loading">Loading...</div>;
  if (!company) return <div className="company-news">Company not found</div>;

  const sentimentCount = {
    positive: articles.filter(a => a.sentiment === 'positive').length,
    negative: articles.filter(a => a.sentiment === 'negative').length,
    neutral: articles.filter(a => a.sentiment === 'neutral').length
  };

  return (
    <div className="company-news">
      <div className="company-header">
        <h1>{company.name}</h1>
        <p>{company.sector || 'Global Company'}</p>
        <div className="company-stats">
          <div className="stat">
            <span className="stat-label">Total Articles</span>
            <span className="stat-value">{articles.length}</span>
          </div>
          <div className="stat positive">
            <span className="stat-label">Positive</span>
            <span className="stat-value">{sentimentCount.positive}</span>
          </div>
          <div className="stat negative">
            <span className="stat-label">Negative</span>
            <span className="stat-value">{sentimentCount.negative}</span>
          </div>
          <div className="stat neutral">
            <span className="stat-label">Neutral</span>
            <span className="stat-value">{sentimentCount.neutral}</span>
          </div>
        </div>
      </div>

      <Charts company={company.name} />

      <div className="filters-section">
        <h3>Filter & Sort</h3>
        <div className="filters">
          <select
            value={sentimentFilter}
            onChange={(e) => setSentimentFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Sentiments</option>
            <option value="positive">Positive</option>
            <option value="negative">Negative</option>
            <option value="neutral">Neutral</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Categories</option>
            <option value="Environmental">🌱 Environmental</option>
            <option value="Social">👥 Social</option>
            <option value="Governance">⚖️ Governance</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
          >
            <option value="newest">Newest First</option>
            <option value="mostPositive">Most Positive</option>
            <option value="mostNegative">Most Negative</option>
          </select>
        </div>
      </div>

      <div className="articles-section">
        <h3>News Articles ({filteredArticles.length})</h3>
        {filteredArticles.length > 0 ? (
          <div className="articles-list">
            {filteredArticles.map(article => (
              <ArticleCard key={article._id} article={article} />
            ))}
          </div>
        ) : (
          <p className="no-articles">No articles found with selected filters</p>
        )}
      </div>
    </div>
  );
}

export default CompanyNews;
