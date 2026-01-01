import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import Map from '../components/Map';
import './Home.css';

const Home = () => {
  const { logout, user } = useAuth();
  const [geoData, setGeoData] = useState(null);
  const [searchIp, setSearchIp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [selectedHistory, setSelectedHistory] = useState([]);
  const [isUserIp, setIsUserIp] = useState(true);

  const addToHistory = (data) => {
    const historyItem = {
      ...data,
      timestamp: new Date().toISOString()
    };

    const newHistory = [historyItem, ...history.filter(item => item.ip !== data.ip)];
    // Keep only last 20 items
    const limitedHistory = newHistory.slice(0, 20);
    setHistory(limitedHistory);
    localStorage.setItem('ipHistory', JSON.stringify(limitedHistory));
  };

  const fetchGeoData = async (ip, isUserIpAddress = false) => {
    setLoading(true);
    setError('');
    setIsUserIp(isUserIpAddress);
    
    try {
      // Using ipinfo.io API - correct format is /{ip}/json
      const response = await axios.get(`https://ipinfo.io/${ip}/json`);
      
      const data = {
        ip: response.data.ip || ip,
        city: response.data.city || 'N/A',
        region: response.data.region || 'N/A',
        country: response.data.country || 'N/A',
        loc: response.data.loc || 'N/A',
        org: response.data.org || 'N/A',
        postal: response.data.postal || 'N/A',
        timezone: response.data.timezone || 'N/A'
      };
      
      setGeoData(data);

      // Add to history if it's a search (not user's own IP)
      if (!isUserIpAddress) {
        addToHistory(data);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch geolocation data. Please check the IP address and try again.');
      setGeoData(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserIpGeo = async () => {
    setLoading(true);
    setError('');
    try {
      // Get user's IP first
      const ipResponse = await axios.get('https://api.ipify.org?format=json');
      const userIp = ipResponse.data.ip;
      
      // Get geolocation for user's IP
      await fetchGeoData(userIp, true);
    } catch (err) {
      setError('Failed to fetch your IP address. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Load history from localStorage
    const savedHistory = localStorage.getItem('ipHistory');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }

    // Fetch user's current IP geolocation
    fetchUserIpGeo();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const validateIp = (ip) => {
    const ipv4Regex = /^(\d{1,3}\.){3}\d{1,3}$/;
    const ipv6Regex = /^([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/;
    
    if (ipv4Regex.test(ip)) {
      const parts = ip.split('.');
      return parts.every(part => {
        const num = parseInt(part, 10);
        return num >= 0 && num <= 255;
      });
    }
    
    // Simplified IPv6 validation
    return ipv6Regex.test(ip);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    
    if (!searchIp.trim()) {
      setError('Please enter an IP address');
      return;
    }

    if (!validateIp(searchIp.trim())) {
      setError('Invalid IP address format');
      return;
    }

    fetchGeoData(searchIp.trim(), false);
    setSearchIp('');
  };

  const handleClear = () => {
    setSearchIp('');
    setError('');
    fetchUserIpGeo();
  };

  const handleHistoryClick = (item) => {
    setSearchIp('');
    setError('');
    fetchGeoData(item.ip, false);
  };

  const handleHistoryCheckbox = (item) => {
    setSelectedHistory(prev => {
      if (prev.includes(item.ip)) {
        return prev.filter(ip => ip !== item.ip);
      } else {
        return [...prev, item.ip];
      }
    });
  };

  const handleDeleteSelected = () => {
    const newHistory = history.filter(item => !selectedHistory.includes(item.ip));
    setHistory(newHistory);
    setSelectedHistory([]);
    localStorage.setItem('ipHistory', JSON.stringify(newHistory));
  };

  const [lat, lon] = geoData?.loc ? geoData.loc.split(',').map(Number) : [null, null];

  return (
    <div className="home-container">
      <header className="home-header">
        <h1>IP Geolocation</h1>
        <div className="header-actions">
          <span className="user-email">{user?.email}</span>
          <button onClick={logout} className="logout-button">Logout</button>
        </div>
      </header>

      <main className="home-main">
        <div className="search-section">
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              value={searchIp}
              onChange={(e) => {
                setSearchIp(e.target.value);
                setError('');
              }}
              placeholder="Enter IP address (e.g., 8.8.8.8)"
              className="search-input"
            />
            <button type="submit" disabled={loading} className="search-button">
              Search
            </button>
            <button type="button" onClick={handleClear} className="clear-button">
              Clear
            </button>
          </form>
          {error && <div className="error-message">{error}</div>}
        </div>

        {loading && !geoData && (
          <div className="loading">Loading geolocation data...</div>
        )}

        {geoData && (
          <div className="geo-section">
            <div className="geo-header">
              <h2>Geolocation Information</h2>
              {isUserIp && <span className="badge">Your IP</span>}
            </div>
            
            <div className="geo-grid">
              <div className="geo-card">
                <label>IP Address</label>
                <div className="geo-value">{geoData.ip}</div>
              </div>
              <div className="geo-card">
                <label>City</label>
                <div className="geo-value">{geoData.city}</div>
              </div>
              <div className="geo-card">
                <label>Region</label>
                <div className="geo-value">{geoData.region}</div>
              </div>
              <div className="geo-card">
                <label>Country</label>
                <div className="geo-value">{geoData.country}</div>
              </div>
              <div className="geo-card">
                <label>Postal Code</label>
                <div className="geo-value">{geoData.postal}</div>
              </div>
              <div className="geo-card">
                <label>Timezone</label>
                <div className="geo-value">{geoData.timezone}</div>
              </div>
              <div className="geo-card">
                <label>Organization</label>
                <div className="geo-value">{geoData.org}</div>
              </div>
              <div className="geo-card">
                <label>Coordinates</label>
                <div className="geo-value">{geoData.loc}</div>
              </div>
            </div>

            {lat && lon && (
              <div className="map-container">
                <h3>Location Map</h3>
                <Map 
                  lat={lat} 
                  lon={lon} 
                  city={geoData.city}
                  country={geoData.country}
                />
              </div>
            )}
          </div>
        )}

        <div className="history-section">
          <div className="history-header">
            <h2>Search History</h2>
            {selectedHistory.length > 0 && (
              <button onClick={handleDeleteSelected} className="delete-button">
                Delete Selected ({selectedHistory.length})
              </button>
            )}
          </div>
          
          {history.length === 0 ? (
            <div className="no-history">No search history yet</div>
          ) : (
            <div className="history-list">
              {history.map((item, index) => (
                <div
                  key={`${item.ip}-${index}`}
                  className={`history-item ${selectedHistory.includes(item.ip) ? 'selected' : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={selectedHistory.includes(item.ip)}
                    onChange={() => handleHistoryCheckbox(item)}
                    className="history-checkbox"
                  />
                  <div
                    className="history-content"
                    onClick={() => handleHistoryClick(item)}
                  >
                    <div className="history-ip">{item.ip}</div>
                    <div className="history-details">
                      {item.city}, {item.region}, {item.country}
                    </div>
                    <div className="history-time">
                      {new Date(item.timestamp).toLocaleString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Home;
