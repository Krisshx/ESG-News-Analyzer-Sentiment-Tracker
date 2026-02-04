import React from 'react';
import '../styles/ArticleCard.css';

function ArticleCard({ article }) {
  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'positive':
        return '#10b981';
      case 'negative':
        return '#ef4444';
      case 'neutral':
        return '#8b5cf6';
      default:
        return '#6b7280';
    }
  };

  const getSentimentEmoji = (sentiment) => {
    switch (sentiment) {
      case 'positive':
        return '👍';
      case 'negative':
        return '👎';
      case 'neutral':
        return '➖';
      default:
        return '❓';
    }
  };

  const getCategoryEmoji = (category) => {
    switch (category) {
      case 'Environmental':
        return '🌱';
      case 'Social':
        return '👥';
      case 'Governance':
        return '⚖️';
      default:
        return '📋';
    }
  };

  return (
    <div className="article-card">
      <div className="article-header">
        <h3 className="article-title">{article.title}</h3>
        <div className="article-meta">
          <span className="article-date">
            {new Date(article.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>

      <div className="article-body">
        <p className="article-description">{article.description}</p>

        <div className="article-tags">
          <span className="tag category-tag">
            {getCategoryEmoji(article.mainCategory)} {article.mainCategory}
          </span>
          <span
            className="tag sentiment-tag"
            style={{ backgroundColor: getSentimentColor(article.sentiment) }}
          >
            {getSentimentEmoji(article.sentiment)} {article.sentiment.toUpperCase()}
          </span>
          <span className="tag score-tag">
            Score: {(article.sentimentScore * 100).toFixed(0)}%
          </span>
        </div>

        {article.aiSummary && (
          <div className="article-summary">
            <h4>AI Summary:</h4>
            <p>{article.aiSummary}</p>
          </div>
        )}

        {article.keyPoints && article.keyPoints.length > 0 && (
          <div className="key-points">
            <h4>Key Points:</h4>
            <ul>
              {article.keyPoints.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </div>
        )}

        {article.source && (
          <p className="article-source">Source: {article.source}</p>
        )}
      </div>
    </div>
  );
}

export default ArticleCard;
