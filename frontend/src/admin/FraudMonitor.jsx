import React from 'react';

const FraudMonitor = () => {
  return (
    <div className="analytics-section">
      <h2>Fraud Detection & Security</h2>
      <div className="analytics-grid">
        <div className="analytics-card">
          <h3>🚨 Active Alerts</h3>
          <ul>
            <li>Duplicate Application — High — Investigating</li>
            <li>Document Mismatch — High — Pending Review</li>
            <li>Suspicious Location — Medium — Resolved</li>
          </ul>
        </div>
        <div className="analytics-card">
          <h3>🧾 KYC & Identity</h3>
          <p>Onfido/Rekognition status: Connected</p>
          <button onClick={() => alert('Re-run KYC (mock).')}>🔁 Re-run KYC</button>
        </div>
        <div className="analytics-card">
          <h3>⛓️ Blockchain Records</h3>
          <p>Chainstack/Polygon testnet: Enabled</p>
          <button onClick={() => alert('Open fraud dashboard (mock).')}>📊 Open Fraud Dashboard</button>
        </div>
      </div>
    </div>
  );
};

export default FraudMonitor;
