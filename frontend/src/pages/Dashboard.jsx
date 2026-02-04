import React, { useState, useEffect } from 'react';
import { BarChart, Bar, PieChart, Pie, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import '../styles/Dashboard.css';
import ArticleCard from '../components/ArticleCard';

function Dashboard({ companies }) {
  const [articles, setArticles] = useState([]);
  const [esgSummary, setEsgSummary] = useState(null);
  const [sentimentFilter, setSentimentFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/news?limit=50');
      const data = await response.json();
      setArticles(data.articles || []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  };

  const getFilteredArticles = () => {
    let filtered = [...articles];

    if (sentimentFilter !== 'all') {
      filtered = filtered.filter(a => a.sentiment === sentimentFilter);
    }

    if (categoryFilter !== 'all') {
      filtered = filtered.filter(a => a.mainCategory === categoryFilter);
    }

    return filtered;
  };

  const getEsgDistribution = () => {
    const filtered = getFilteredArticles();
    return [
      { name: 'Environmental', value: filtered.filter(a => a.mainCategory === 'Environmental').length, fill: '#10b981' },
      { name: 'Social', value: filtered.filter(a => a.mainCategory === 'Social').length, fill: '#3b82f6' },
      { name: 'Governance', value: filtered.filter(a => a.mainCategory === 'Governance').length, fill: '#f59e0b' }
    ];
  };

  const getSentimentDistribution = () => {
    const filtered = getFilteredArticles();
    return [
      { name: 'Positive', value: filtered.filter(a => a.sentiment === 'positive').length, fill: '#10b981' },
      { name: 'Negative', value: filtered.filter(a => a.sentiment === 'negative').length, fill: '#ef4444' },
      { name: 'Neutral', value: filtered.filter(a => a.sentiment === 'neutral').length, fill: '#8b5cf6' }
    ];
  };

  const getTopCompanies = () => {
    const filtered = getFilteredArticles();
    const counts = {};
    filtered.forEach(a => {
      counts[a.companyName] = (counts[a.companyName] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);
  };

  if (loading) return <div className="dashboard loading">Loading...</div>;

  const filteredArticles = getFilteredArticles();
  const esgData = getEsgDistribution();
  const sentimentData = getSentimentDistribution();
  const topCompanies = getTopCompanies();

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>ESG News Dashboard</h1>
        <p>Real-time sentiment analysis and ESG categorization</p>
      </div>

      <div className="filters-section">
        <select
          value={sentimentFilter}
          onChange={(e) => setSentimentFilter(e.target.value)}
          className="filter-select"
        >
          <option value="all">All Sentiments</option>
          <option value="positive">👍 Positive</option>
          <option value="negative">👎 Negative</option>
          <option value="neutral">➖ Neutral</option>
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
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Articles</h3>
          <p className="stat-number">{filteredArticles.length}</p>
        </div>
        <div className="stat-card">
          <h3>Positive</h3>
          <p className="stat-number" style={{ color: '#10b981' }}>
            {filteredArticles.filter(a => a.sentiment === 'positive').length}
          </p>
        </div>
        <div className="stat-card">
          <h3>Negative</h3>
          <p className="stat-number" style={{ color: '#ef4444' }}>
            {filteredArticles.filter(a => a.sentiment === 'negative').length}
          </p>
        </div>
        <div className="stat-card">
          <h3>Neutral</h3>
          <p className="stat-number" style={{ color: '#8b5cf6' }}>
            {filteredArticles.filter(a => a.sentiment === 'neutral').length}
          </p>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-container">
          <h3>ESG Category Distribution</h3>
          {esgData.some(d => d.value > 0) ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={esgData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {esgData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p>No data available</p>
          )}
        </div>

        <div className="chart-container">
          <h3>Sentiment Distribution</h3>
          {sentimentData.some(d => d.value > 0) ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={sentimentData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#8884d8">
                  {sentimentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p>No data available</p>
          )}
        </div>

        <div className="chart-container">
          <h3>Top Companies by Article Count</h3>
          {topCompanies.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topCompanies}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p>No data available</p>
          )}
        </div>
      </div>

      <div className="articles-section">
        <h3>All News ({filteredArticles.length})</h3>
        <div className="articles-list">
          {filteredArticles.length > 0 ? (
            filteredArticles.map(article => (
              <ArticleCard key={article._id} article={article} />
            ))
          ) : (
            <p>No articles found</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
