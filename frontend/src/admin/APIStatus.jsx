import React, { useEffect, useState } from 'react';
import axios from 'axios';

const APIStatus = () => {
  const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1';
  const [status, setStatus] = useState({ ok: false, message: 'Checking...', latencyMs: null });

  useEffect(() => {
    const t0 = performance.now();
    axios.get(`${baseURL}/health`).then(() => {
      setStatus({ ok: true, message: 'Healthy', latencyMs: Math.round(performance.now() - t0) });
    }).catch(async () => {
      // Fallback: try farmers endpoint
      try {
        const t1 = performance.now();
        await axios.get(`${baseURL}/farmers`);
        setStatus({ ok: true, message: 'Healthy (fallback)', latencyMs: Math.round(performance.now() - t1) });
      } catch (e) {
        setStatus({ ok: false, message: 'Unreachable', latencyMs: null });
      }
    });
  }, [baseURL]);

  return (
    <div className="bg-white rounded-xl shadow-sm p-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-gray-600">API Base URL</div>
          <div className="font-semibold text-gray-900 break-all">{baseURL}</div>
          <div className="text-xs text-gray-600 mt-1">Latency: {status.latencyMs !== null ? `${status.latencyMs} ms` : '—'}</div>
        </div>
        <div>
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${status.ok ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {status.message}
          </span>
        </div>
      </div>
    </div>
  );
};

export default APIStatus;
