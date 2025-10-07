import React from 'react';
import { Link } from 'react-router-dom'; 
import './Style.css';

function Home() {
  return (
    <div className="home-page">
      <div className="home-content">
        <h2>Welcome to AgriHortiWise! </h2>
        <p>
          Making your agri-decisions smarter and greener, one click at a time.
        </p>
      </div>

      <hr className="divider" />

      <div className="feature-section">
        {/* Weather */}
        <Link to="/weather" className="feature-container">
          <h4>Weather</h4>
          <p>Get real-time weather updates for your region.</p>
        </Link>

        {/* Crop Prediction */}
<Link to="/recommend-crop" className="feature-container">
  <h4>Crop Prediction</h4>
  <p>Receive crop recommendations based on soil and weather conditions.</p>
</Link>

        {/* Market Price Prediction */}
        <Link to="/market-price" className="feature-container">
          <h4>Market Price Prediction</h4>
          <p>Estimate market prices for crops to make better selling decisions.</p>
        </Link>
      </div>
      <div className="about-section" id="about">
  <h3>About AgriHortiWise</h3>
  <p>
    Welcome to the AgriHortiWise Decision Support System (DSS) — a smart companion for every farmer and agricultural enthusiast. 
    This platform leverages cutting-edge data science to empower users with insights that matter most — what to grow, how to grow, 
    and when to grow it. By intelligently analyzing weather patterns, soil composition, and historical agri-horticultural data, 
    our DSS tailors recommendations that suit your specific region and conditions.
  </p>
  <p>
    Whether it's choosing the most profitable crop for the season, selecting the optimal fertilizer blend, 
    predicting yield outcomes, or tracking current market prices — this DSS transforms raw data into 
    practical, actionable guidance. No guesswork. Just science, statistics, and sustainability working in harmony.
  </p>
  <p>
    It’s more than just a tool — it’s your field’s silent advisor, helping you make informed decisions, reduce risk, 
    and harvest prosperity with confidence.
  </p>
</div>

    </div>
  );
}

export default Home;
