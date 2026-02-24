import React from 'react';

const DocumentsPanel = () => {
  const docs = [
    { id: 'DOC-001', user: 'John Kamau', type: 'ID Card', status: 'Pending', uploaded: '2024-10-28' },
    { id: 'DOC-002', user: 'Mary Wanjiku', type: 'Land Title', status: 'Pending', uploaded: '2024-10-29' },
    { id: 'DOC-003', user: 'Peter Omondi', type: 'Receipts', status: 'Flagged', uploaded: '2024-10-27' },
  ];

  return (
    <div className="analytics-section">
      <h2>Data & Document Oversight</h2>
      <div className="bg-white rounded-xl shadow-sm p-4">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left px-4 py-2 text-xs font-semibold text-gray-600 uppercase">Doc ID</th>
              <th className="text-left px-4 py-2 text-xs font-semibold text-gray-600 uppercase">User</th>
              <th className="text-left px-4 py-2 text-xs font-semibold text-gray-600 uppercase">Type</th>
              <th className="text-left px-4 py-2 text-xs font-semibold text-gray-600 uppercase">Uploaded</th>
              <th className="text-left px-4 py-2 text-xs font-semibold text-gray-600 uppercase">Status</th>
              <th className="text-left px-4 py-2 text-xs font-semibold text-gray-600 uppercase">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {docs.map(d => (
              <tr key={d.id}>
                <td className="px-4 py-2 text-sm">{d.id}</td>
                <td className="px-4 py-2 text-sm">{d.user}</td>
                <td className="px-4 py-2 text-sm">{d.type}</td>
                <td className="px-4 py-2 text-sm">{d.uploaded}</td>
                <td className="px-4 py-2 text-sm">
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${
                    d.status === 'Pending' ? 'bg-amber-100 text-amber-700' : d.status === 'Flagged' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                  }`}>{d.status}</span>
                </td>
                <td className="px-4 py-2 text-sm flex gap-2">
                  <button className="px-3 py-1 border rounded">View</button>
                  <button className="px-3 py-1 bg-green-600 text-white rounded">Approve</button>
                  <button className="px-3 py-1 bg-red-600 text-white rounded">Reject</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DocumentsPanel;
