import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './styles/App.css';
import Header from './components/Header';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import CompanyNews from './pages/CompanyNews';
import Analytics from './pages/Analytics';

function App() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/companies');
      const data = await response.json();
      setCompanies(data);
    } catch (error) {
      console.error('Error fetching companies:', error);
    }
  };

  return (
    <BrowserRouter>
      <div className="app">
        <Header companies={companies} />
        <Routes>
          <Route path="/" element={<Home companies={companies} />} />
          <Route path="/dashboard" element={<Dashboard companies={companies} />} />
          <Route path="/company/:id" element={<CompanyNews companies={companies} />} />
          <Route path="/analytics" element={<Analytics companies={companies} />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
