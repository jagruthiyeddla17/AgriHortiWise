import React, { useState } from 'react';
import './Style.css';

function CropRecommendationPage() {
  const [formData, setFormData] = useState({
    Temparature: '',
    Humidity: '',
    Moisture: '',
    Nitrogen: '',
    Phosphorous: '',
    Potassium: ''
  });

  const [result, setResult] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult('');

    const response = await fetch('http://localhost:8000/recommend_crop', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        Temparature: parseFloat(formData.Temparature),
        Humidity: parseFloat(formData.Humidity),
        Moisture: parseFloat(formData.Moisture),
        Nitrogen: parseFloat(formData.Nitrogen),
        Phosphorous: parseFloat(formData.Phosphorous),
        Potassium: parseFloat(formData.Potassium)
      })
    });

    const data = await response.json();
    setResult(data.recommended_crop);
  };

  
  const inputConfig = {
    Temparature: { min: 10, max: 50, placeholder: 'Enter between 10°C and 50°C' },
    Humidity: { min: 10, max: 100, placeholder: 'Enter between 10% and 100%' },
    Moisture: { min: 0, max: 100, placeholder: 'Enter between 0% and 100%' },
    Nitrogen: { min: 0, max: 140, placeholder: 'Enter between 0 and 140' },
    Phosphorous: { min: 5, max: 145, placeholder: 'Enter between 5 and 145' },
    Potassium: { min: 5, max: 205, placeholder: 'Enter between 5 and 205' }
  };

  return (
    <div className="crop-container">
      <h2> Crop Recommendation System</h2>
      <form onSubmit={handleSubmit}>
        {Object.keys(formData).map((field) => (
          <div key={field}>
            <label>{field}</label>
            <input
              type="number"
              name={field}
              value={formData[field]}
              onChange={handleChange}
              min={inputConfig[field].min}
              max={inputConfig[field].max}
              placeholder={inputConfig[field].placeholder}
              step="any"
              required
            />
          </div>
        ))}
        <button type="submit">Get Recommendation</button>
      </form>

      {result && (
        <div className="result">
          <h3> Recommended Crop: <span>{result}</span></h3>
        </div>
      )}
    </div>
  );
}

export default CropRecommendationPage;
