import React, { useState, useEffect } from "react";
import './Style.css';

function MarketPrice() {
  const [formData, setFormData] = useState({
    state: "",
    district: "",
    market: "",
    commodity: "",
    variety: "",
  });

  const [predictedPrice, setPredictedPrice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dropdownData, setDropdownData] = useState({
    states: [],
    districts: [],
    markets: [],
    commodities: [],
    varieties: [],
  });

  useEffect(() => {
    // Fetching dropdown data 
    async function fetchDropdownData() {
      try {
        const response = await fetch("http://localhost:8000/get_dropdown_data");
        const data = await response.json();
        setDropdownData(data);
      } catch (error) {
        console.error("Error fetching dropdown data:", error);
      }
    }

    fetchDropdownData();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setPredictedPrice(null);
    try {
      const res = await fetch("http://localhost:8000/predict_price", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      setPredictedPrice(data.predicted_modal_price);
    } catch (err) {
      console.error("Prediction error:", err);
      setPredictedPrice("Error fetching prediction");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="market-price-container">
      <h2>Market Price Prediction</h2>
      <form onSubmit={handleSubmit} className="market-form">
        
        <div className="form-group">
          <label>State</label>
          <select
            name="state"
            value={formData.state}
            onChange={handleChange}
            required
          >
            <option value="">Select State</option>
            {dropdownData.states.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </div>

        
        <div className="form-group">
          <label>District</label>
          <select
            name="district"
            value={formData.district}
            onChange={handleChange}
            required
          >
            <option value="">Select District</option>
            {dropdownData.districts.map((district) => (
              <option key={district} value={district}>
                {district}
              </option>
            ))}
          </select>
        </div>

        
        <div className="form-group">
          <label>Market</label>
          <select
            name="market"
            value={formData.market}
            onChange={handleChange}
            required
          >
            <option value="">Select Market</option>
            {dropdownData.markets.map((market) => (
              <option key={market} value={market}>
                {market}
              </option>
            ))}
          </select>
        </div>

        
        <div className="form-group">
          <label>Commodity</label>
          <select
            name="commodity"
            value={formData.commodity}
            onChange={handleChange}
            required
          >
            <option value="">Select Commodity</option>
            {dropdownData.commodities.map((commodity) => (
              <option key={commodity} value={commodity}>
                {commodity}
              </option>
            ))}
          </select>
        </div>

        
        <div className="form-group">
          <label>Variety</label>
          <select
            name="variety"
            value={formData.variety}
            onChange={handleChange}
            required
          >
            <option value="">Select Variety</option>
            {dropdownData.varieties.map((variety) => (
              <option key={variety} value={variety}>
                {variety}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Predicting..." : "Predict Price"}
        </button>
      </form>

      {predictedPrice !== null && (
        <div className="result">
          <h3>Predicted Modal Price: ₹{predictedPrice} </h3>
        </div>
      )}
    </div>
  );
}

export default MarketPrice;
