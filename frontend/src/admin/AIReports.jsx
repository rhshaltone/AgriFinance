import React from 'react';

const AIReports = () => {
  return (
    <div className="analytics-card">
      <h3>📄 AI Explainability Reports</h3>
      <p>View and export explanations of recent AI loan decisions.</p>
      <button onClick={() => alert('Exported (mock).')}>⬇️ Export PDF</button>
    </div>
  );
};

export default AIReports;
