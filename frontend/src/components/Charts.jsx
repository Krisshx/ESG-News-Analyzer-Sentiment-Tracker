import React, { useState, useEffect } from 'react';
import {
  PieChart,
  Pie,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell
} from 'recharts';
import '../styles/Charts.css';

function Charts({ company }) {
  const [sentimentTrends, setSentimentTrends] = useState([]);
  const [esgDistribution, setEsgDistribution] = useState([]);
  const [sentimentDistribution, setSentimentDistribution] = useState([]);
  const [topIssues, setTopIssues] = useState([]);

  useEffect(() => {
    if (company) {
      fetchChartData();
    }
  }, [company]);

  const fetchChartData = async () => {
    try {
      const [trends, esg, sentiment, issues] = await Promise.all([
        fetch(`http://localhost:5000/api/analytics/sentiment-trends?company=${company}`).then(r => r.json()),
        fetch(`http://localhost:5000/api/analytics/esg-distribution?company=${company}`).then(r => r.json()),
        fetch(`http://localhost:5000/api/analytics/sentiment-distribution?company=${company}`).then(r => r.json()),
        fetch(`http://localhost:5000/api/analytics/top-issues?company=${company}`).then(r => r.json())
      ]);

      setSentimentTrends(trends);
      setEsgDistribution([
        { name: 'Environmental', value: esg.Environmental, fill: '#10b981' },
        { name: 'Social', value: esg.Social, fill: '#3b82f6' },
        { name: 'Governance', value: esg.Governance, fill: '#f59e0b' }
      ]);
      setSentimentDistribution([
        { name: 'Positive', value: sentiment.positive, fill: '#10b981' },
        { name: 'Negative', value: sentiment.negative, fill: '#ef4444' },
        { name: 'Neutral', value: sentiment.neutral, fill: '#8b5cf6' }
      ]);
      setTopIssues(issues);
    } catch (error) {
      console.error('Error fetching chart data:', error);
    }
  };

  const COLORS = ['#10b981', '#ef4444', '#8b5cf6'];

  return (
    <div className="charts-container">
      <div className="chart-section">
        <h3>Sentiment Trends Over Time</h3>
        {sentimentTrends.length > 0 && (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={sentimentTrends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="positive" stroke="#10b981" />
              <Line type="monotone" dataKey="negative" stroke="#ef4444" />
              <Line type="monotone" dataKey="neutral" stroke="#8b5cf6" />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="charts-row">
        <div className="chart-section">
          <h3>ESG Category Distribution</h3>
          {esgDistribution.length > 0 && (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={esgDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {esgDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="chart-section">
          <h3>Sentiment Distribution</h3>
          {sentimentDistribution.length > 0 && (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={sentimentDistribution}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#8884d8">
                  {sentimentDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}

export default Charts;
