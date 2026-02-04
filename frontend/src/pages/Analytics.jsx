import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import '../styles/Analytics.css';

function Analytics({ companies }) {
  const [selectedCompany, setSelectedCompany] = useState('');
  const [sentimentTrends, setSentimentTrends] = useState([]);
  const [trendingTopics, setTrendingTopics] = useState([]);
  const [companySummary, setCompanySummary] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (companies.length > 0 && !selectedCompany) {
      setSelectedCompany(companies[0].name);
    }
  }, [companies]);

  useEffect(() => {
    if (selectedCompany) {
      fetchAnalytics();
    }
  }, [selectedCompany]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const [trendsRes, topicsRes, summaryRes] = await Promise.all([
        fetch(`http://localhost:5000/api/analytics/sentiment-trends?company=${selectedCompany}`),
        fetch(`http://localhost:5000/api/analytics/trending-topics?company=${selectedCompany}&limit=10`),
        fetch(`http://localhost:5000/api/summaries/company/${selectedCompany}`)
      ]);

      const trends = await trendsRes.json();
      const topics = await topicsRes.json();
      const summary = await summaryRes.json();

      setSentimentTrends(trends || []);
      setTrendingTopics(topics || []);
      setCompanySummary(summary || null);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching analytics:', error);
      setLoading(false);
    }
  };

  return (
    <div className="analytics">
      <div className="analytics-header">
        <h1>ESG Analytics & Insights</h1>
        <select
          value={selectedCompany}
          onChange={(e) => setSelectedCompany(e.target.value)}
          className="company-select"
        >
          {companies.map(c => (
            <option key={c._id} value={c.name}>{c.name}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="loading">Loading analytics...</div>
      ) : (
        <>
          {companySummary && (
            <div className="summary-card">
              <h2>{companySummary.company} - ESG Summary</h2>
              <div className="summary-grid">
                <div className="summary-item">
                  <span className="label">Total Articles</span>
                  <span className="value">{companySummary.totalArticles}</span>
                </div>
                <div className="summary-item">
                  <span className="label">Avg Sentiment Score</span>
                  <span className="value">{(companySummary.averageSentimentScore * 100).toFixed(1)}%</span>
                </div>
                <div className="summary-item">
                  <span className="label">Top Category</span>
                  <span className="value">
                    {companySummary.esgBreakdown.Environmental > companySummary.esgBreakdown.Social
                      ? companySummary.esgBreakdown.Environmental > companySummary.esgBreakdown.Governance
                        ? '🌱 Environmental'
                        : '⚖️ Governance'
                      : companySummary.esgBreakdown.Social > companySummary.esgBreakdown.Governance
                        ? '👥 Social'
                        : '⚖️ Governance'}
                  </span>
                </div>
              </div>

              <div className="sentiment-breakdown">
                <div className="breakdown-item">
                  <span>Positive</span>
                  <div className="bar">
                    <div className="fill positive" style={{ width: `${(companySummary.sentimentBreakdown.positive / companySummary.totalArticles * 100)}%` }}></div>
                  </div>
                  <span>{companySummary.sentimentBreakdown.positive}</span>
                </div>
                <div className="breakdown-item">
                  <span>Negative</span>
                  <div className="bar">
                    <div className="fill negative" style={{ width: `${(companySummary.sentimentBreakdown.negative / companySummary.totalArticles * 100)}%` }}></div>
                  </div>
                  <span>{companySummary.sentimentBreakdown.negative}</span>
                </div>
                <div className="breakdown-item">
                  <span>Neutral</span>
                  <div className="bar">
                    <div className="fill neutral" style={{ width: `${(companySummary.sentimentBreakdown.neutral / companySummary.totalArticles * 100)}%` }}></div>
                  </div>
                  <span>{companySummary.sentimentBreakdown.neutral}</span>
                </div>
              </div>
            </div>
          )}

          <div className="analytics-grid">
            <div className="chart-section">
              <h3>Sentiment Trends</h3>
              {sentimentTrends.length > 0 ? (
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={sentimentTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="positive" stroke="#10b981" strokeWidth={2} />
                    <Line type="monotone" dataKey="negative" stroke="#ef4444" strokeWidth={2} />
                    <Line type="monotone" dataKey="neutral" stroke="#8b5cf6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <p>No trend data available</p>
              )}
            </div>

            <div className="topics-section">
              <h3>Trending Topics</h3>
              {trendingTopics.length > 0 ? (
                <div className="topics-list">
                  {trendingTopics.map((topic, idx) => (
                    <div key={idx} className="topic-item">
                      <span className="topic-badge">{idx + 1}</span>
                      <div className="topic-info">
                        <span className="topic-name">{topic.topic}</span>
                        <div className="topic-bar">
                          <div className="topic-fill" style={{ width: `${Math.min(topic.count * 10, 100)}%` }}></div>
                        </div>
                      </div>
                      <span className="topic-count">{topic.count}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p>No topic data available</p>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Analytics;
