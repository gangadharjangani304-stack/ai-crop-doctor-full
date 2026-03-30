import React from 'react';

const Dashboard = () => {
    return (
        <div style={{ padding: '20px' }}>
            <h2>🧑‍🌾 Farmer Dashboard</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
                    <h3>New Diagnosis</h3>
                    <p>Upload a photo to check for diseases.</p>
                    <button>Go to Camera</button>
                </div>
                <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
                    <h3>Crop History</h3>
                    <p>View your past scans and treatments.</p>
                    <button>View History</button>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;