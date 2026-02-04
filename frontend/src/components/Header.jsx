import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Header.css';

function Header({ companies }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (value.trim().length > 0) {
      const results = companies.filter(c =>
        c.name.toLowerCase().includes(value.toLowerCase())
      );
      setSearchResults(results);
      setShowDropdown(true);
    } else {
      setSearchResults([]);
      setShowDropdown(false);
    }
  };

  const handleSelectCompany = (company) => {
    navigate(`/company/${company._id}`);
    setSearchQuery('');
    setShowDropdown(false);
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          🌍 ESG Analyzer
        </Link>
        
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/analytics">Analytics</Link>
        </nav>

        <div className="search-container">
          <input
            type="text"
            placeholder="Search companies..."
            value={searchQuery}
            onChange={handleSearch}
            className="search-input"
          />
          {showDropdown && searchResults.length > 0 && (
            <div className="search-dropdown">
              {searchResults.map(company => (
                <div
                  key={company._id}
                  className="search-result"
                  onClick={() => handleSelectCompany(company)}
                >
                  {company.name}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
