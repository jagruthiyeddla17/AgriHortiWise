import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { FaHome } from 'react-icons/fa'; 
import './App.css';
import logo from './AgriHortiWise_Logo.png';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import WeatherPage from './pages/WeatherPage';
import CropRecommendationPage from './pages/CropRecommendationPage';
import MarketPrice from "./pages/MarketPrice";
import FertilizerRecommendation from './pages/FertilizerRecommendation';

function Header() {
  const navigate = useNavigate();
  return (
    <header className="app-header">
      <img src={logo} alt="AgriHortiWise Logo" className="logo" />
      <h1 className="title">AgriHortiWise</h1>

      
      <button
  className="home-icon-button"
  onClick={() => navigate('/')}
  title="Go to Home"
  aria-label="Home"
>
  <FaHome size={18} color="black" />
</button>

    </header>
  );
}

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const toggleSidebar = () => {
    setIsSidebarOpen((prevState) => !prevState);
  };

  return (
    <Router>
      <div className={`app ${isSidebarOpen ? 'sidebar-open' : ''}`}>
        <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

        <div className={`main-content ${isSidebarOpen ? 'shifted' : ''}`}>
          <Header /> 
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/weather" element={<WeatherPage />} />
            <Route path="/recommend-crop" element={<CropRecommendationPage />} />
            <Route path="/market-price" element={<MarketPrice />} />
            <Route path="/fertilizer-recommendation" element={<FertilizerRecommendation />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
