import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!image) return alert("Select a crop image first!");
    setLoading(true);
    
    const formData = new FormData();
    formData.append('cropImage', image);

    try {
      const res = await axios.post('http://localhost:5000/api/diagnose', formData);
      setResult(res.data.diagnosis);
    } catch (err) {
      alert("Error connecting to backend.");
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto', fontFamily: 'sans-serif' }}>
      <h1 style={{ color: '#4CAF50' }}>🌱 AI Crop Doctor</h1>
      <p>Upload a photo of your crop to get an instant diagnosis.</p>
      
      <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f0f0f0', borderRadius: '8px' }}>
        <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
        <button 
          onClick={handleUpload} 
          disabled={loading} 
          style={{ marginLeft: '10px', padding: '8px 15px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px' }}>
          {loading ? "Analyzing AI..." : "Diagnose"}
        </button>
      </div>

      {result && (
        <div style={{ padding: '20px', border: '2px solid #4CAF50', borderRadius: '8px', backgroundColor: '#f9fff9' }}>
          <h3>🦠 Detected: {result.disease}</h3>
          <p><strong>AI Confidence Score:</strong> {result.confidence * 100}%</p>
          <hr />
          <h4>💊 Recommended Actions:</h4>
          <ul style={{ lineHeight: '1.8' }}>
            <li><strong>Chemical:</strong> {result.recommendations.chemical}</li>
            <li><strong>Organic:</strong> {result.recommendations.organic}</li>
            <li><strong>Preventive:</strong> {result.recommendations.preventive}</li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;