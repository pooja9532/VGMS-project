'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api/axios';
import { GatePass } from '@/types';

export default function GatePassPage() {
  const [passes, setPasses] = useState<GatePass[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedQR, setSelectedQR] = useState<string | null>(null);

  const fetchPasses = () => {
    api.get('/gatepass')
      .then((res: any) => setPasses(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchPasses(); }, []);

  const handleApprove = async (id: string) => {
    try { await api.put('/gatepass/' + id + '/approve'); fetchPasses(); }
    catch { alert('Failed to approve'); }
  };

  const handleReject = async (id: string) => {
    const remarks = prompt('Enter rejection reason:');
    if (!remarks) return;
    try { await api.put('/gatepass/' + id + '/reject', { remarks }); fetchPasses(); }
    catch { alert('Failed to reject'); }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Gate Passes</h1>
          <p className="text-gray-400 mt-1">{passes.filter((p: any) => p.status === 'pending').length} pending approval</p>
        </div>
        <button onClick={fetchPasses} className="bg-gray-800 hover:bg-gray-700 text-gray-300 px-4 py-2 rounded-lg transition text-sm">Refresh</button>
      </div>
      {selectedQR && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" onClick={() => setSelectedQR(null)}>
          <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8 max-w-sm w-full text-center" onClick={e => e.stopPropagation()}>
            <h3 className="text-white font-semibold text-lg mb-4">Gate Pass QR Code</h3>
            <img src={selectedQR} alt="QR Code" className="w-48 h-48 mx-auto rounded-lg" />
            <p className="text-gray-400 text-sm mt-4">Scan this QR at the gate</p>
            <button onClick={() => setSelectedQR(null)} className="mt-4 bg-gray-800 hover:bg-gray-700 text-white px-6 py-2 rounded-lg text-sm transition">Close</button>
          </div>
        </div>
      )}
      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-800">
              <th className="text-left text-gray-400 text-xs px-6 py-4 uppercase">Pass ID</th>
              <th className="text-left text-gray-400 text-xs px-6 py-4 uppercase">Status</th>
              <th className="text-left text-gray-400 text-xs px-6 py-4 uppercase">Expires</th>
              <th className="text-left text-gray-400 text-xs px-6 py-4 uppercase">QR</th>
              <th className="text-left text-gray-400 text-xs px-6 py-4 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={5} className="text-center py-8 text-gray-500">Loading...</td></tr>
            ) : passes.length === 0 ? (
              <tr><td colSpan={5} className="text-center py-8 text-gray-500">No gate passes found</td></tr>
            ) : (
              passes.map((pass: any) => (
                <tr key={pass.id} className="border-b border-gray-800/50 hover:bg-gray-800/30">
                  <td className="px-6 py-4 text-gray-400 text-xs font-mono">{String(pass.id).slice(0, 8)}...</td>
                  <td className="px-6 py-4">
                    <span className={'px-2 py-1 rounded-full text-xs ' + (pass.status === 'approved' ? 'bg-green-500/10 text-green-400' : pass.status === 'rejected' ? 'bg-red-500/10 text-red-400' : 'bg-yellow-500/10 text-yellow-400')}>
                      {pass.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-300 text-sm">{pass.qrExpiresAt ? new Date(pass.qrExpiresAt).toLocaleString() : '-'}</td>
                  <td className="px-6 py-4">
                    {pass.qrCode ? (
                      <button onClick={() => setSelectedQR(pass.qrCode)} className="bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-500/20 px-3 py-1 rounded-lg text-xs transition">View QR</button>
                    ) : <span className="text-gray-600 text-xs">No QR</span>}
                  </td>
                  <td className="px-6 py-4">
                    {pass.status === 'pending' && (
                      <div className="flex gap-2">
                        <button onClick={() => handleApprove(pass.id)} className="bg-green-500/10 hover:bg-green-500/20 text-green-400 border border-green-500/20 px-2.5 py-1 rounded-lg text-xs transition">Approve</button>
                        <button onClick={() => handleReject(pass.id)} className="bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 px-2.5 py-1 rounded-lg text-xs transition">Reject</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
