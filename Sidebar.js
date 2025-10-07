import React from 'react';
import './Sidebar.css';
import {
  FaChevronRight,
  FaChevronLeft,
  FaHome,
  FaCloudSun,
  FaSeedling,
  FaRupeeSign,
  //FaLeaf 
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

function Sidebar({ isOpen = true, toggleSidebar = () => {} }) {
  const navigate = useNavigate();

  const handleNavigation = (path) => {
    navigate(path);
    toggleSidebar(); 
  };

  return (
    <div className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <div className="toggle-container" onClick={toggleSidebar}>
        {isOpen ? <FaChevronLeft /> : <FaChevronRight />}
      </div>

      {isOpen && (
        <div className="sidebar-content">
          <div className="menu-item" onClick={() => handleNavigation('/')}>
            <FaHome /> Home
          </div>
          <div className="menu-item" onClick={() => handleNavigation('/weather')}>
            <FaCloudSun /> Weather
          </div>
          <div className="menu-item" onClick={() => handleNavigation('/recommend-crop')}>
            <FaSeedling /> Crop Reco
          </div>
          <div className="menu-item" onClick={() => handleNavigation('/market-price')}>
            <FaRupeeSign /> Market Price
          </div>
      
        </div>
      )}
    </div>
  );
}

export default Sidebar;
