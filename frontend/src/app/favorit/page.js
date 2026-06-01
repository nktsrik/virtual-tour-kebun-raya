'use client';
import { useState, useEffect, useCallback } from 'react';
import Navbar from '@/components/Navbar';
import Link from 'next/link';
import { getUserFromCookies } from '../../../lib/utils/auth';
import { rencanaKunjunganService } from '../../../lib/services/rencanaKunjungan';
import VisitPlanModal from '../../../components/VisitPlanModal';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';

export default function RencanaPage() {
  const [user, setUser] = useState(null);
  const [rencana, setRencana] = useState([]);
  const [selectedForPlan, setSelectedForPlan] = useState([]);
  const [showPlanModal, setShowPlanModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRencana = useCallback(async () => {
    try {
      setLoading(true);
      const res = await rencanaKunjunganService.getDraft();
      const draft = res.data;
      const list = draft ? (typeof draft.lokasi_list === 'string' ? JSON.parse(draft.lokasi_list) : (draft.lokasi_list || [])) : [];
      setRencana(list);
      setSelectedForPlan(list); // default semua terpilih
    } catch (err) {
      setError('Gagal memuat rencana kunjungan');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const currentUser = getUserFromCookies();
    setUser(currentUser);
    if (currentUser) fetchRencana();
    else setLoading(false);
  }, [fetchRencana]);

  const handleRemove = async (lokasiId) => {
    try {
      await rencanaKunjunganService.removeLokasi(lokasiId);
      setRencana(prev => prev.filter(r => r.lokasiId !== lokasiId));
      setSelectedForPlan(prev => prev.filter(r => r.lokasiId !== lokasiId));
    } catch {
      setError('Gagal menghapus lokasi');
    }
  };

  const toggleSelect = (item) => {
    setSelectedForPlan(prev =>
      prev.find(r => r.lokasiId === item.lokasiId)
        ? prev.filter(r => r.lokasiId !== item.lokasiId)
        : [...prev, item]
    );
  };

  const isSelected = (lokasiId) => selectedForPlan.some(r => r.lokasiId === lokasiId);

  if (!user) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
          <div className="text-center">
            <svg className="w-24 h-24 text-gray-400 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <h1 className="text-3xl font-bold text-gray-800 mb-4">Silakan Login</h1>
            <p className="text-gray-600 mb-8">Anda harus login untuk melihat rencana kunjungan</p>
            <div className="flex gap-4 justify-center">
              <Link href="/login" className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors">Login</Link>
              <Link href="/" className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition-colors">Kembali ke Beranda</Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4">

          {/* Header */}
          <div className="mb-8 flex items-start justify-between gap-4 flex-wrap">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
                Rencana Kunjungan
              </h1>
              <p className="text-gray-600 mt-2">Lokasi yang ingin Anda kunjungi ({rencana.length} lokasi)</p>
              {rencana.length > 0 && (
                <p className="text-sm text-green-700 mt-1">✅ Centang lokasi yang ingin dimasukkan ke rencana, lalu klik <strong>Generate Rencana</strong></p>
              )}
            </div>
            {selectedForPlan.length > 0 && (
              <button
                onClick={() => setShowPlanModal(true)}
                className="flex items-center gap-2 px-5 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition-colors shadow-md"
              >
                📋 Generate Rencana ({selectedForPlan.length} dipilih)
              </button>
            )}
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">{error}</div>
          )}

          {loading ? (
            <div className="flex justify-center py-20">
              <svg className="animate-spin h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            </div>
          ) : rencana.length === 0 ? (
            <div className="bg-white rounded-xl shadow-md p-12 text-center">
              <svg className="w-24 h-24 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <h2 className="text-xl font-semibold text-gray-700 mb-2">Belum Ada Rencana</h2>
              <p className="text-gray-500 mb-6">Tambahkan lokasi dari Virtual Tour atau Peta Interaktif</p>
              <div className="flex gap-3 justify-center flex-wrap">
                <Link href="/virtual-tour" className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors">
                  🌐 Jelajahi Virtual Tour
                </Link>
                <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition-colors">
                  🗺️ Lihat Peta
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rencana.map((loc) => (
                <div
                  key={loc.lokasiId}
                  className={`bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all relative ${
                    isSelected(loc.lokasiId) ? 'ring-2 ring-green-500' : ''
                  }`}
                >
                  {/* Thumbnail */}
                  <div className="relative h-48 overflow-hidden bg-gray-200">
                    {loc.thumbnail ? (
                      <img
                        src={loc.thumbnail.startsWith('/') ? `${API_URL}${loc.thumbnail}` : loc.thumbnail}
                        alt={loc.name}
                        className="w-full h-full object-cover"
                        onError={(e) => { e.target.onerror = null; e.target.src = '/placeholder-360.jpg'; }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-green-50">
                        <svg className="w-16 h-16 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        </svg>
                      </div>
                    )}

                    {/* Checkbox pilih */}
                    <button
                      onClick={() => toggleSelect(loc)}
                      className={`absolute top-3 left-3 w-7 h-7 rounded-full border-2 flex items-center justify-center shadow-lg transition-all z-10 group/chk ${
                        isSelected(loc.lokasiId)
                          ? 'bg-green-600 border-green-600 text-white hover:bg-red-500 hover:border-red-500'
                          : 'bg-white border-gray-300 text-transparent hover:border-green-500'
                      }`}
                    >
                      {isSelected(loc.lokasiId) ? (
                        <>
                          <svg className="w-4 h-4 group-hover/chk:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                          <svg className="w-4 h-4 hidden group-hover/chk:block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </>
                      ) : (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>

                    <div className="absolute top-3 right-3 px-2 py-1 bg-green-600 rounded-full shadow">
                      <span className="text-white text-xs font-bold">360°</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-gray-800 mb-1">{loc.name}</h3>
                    {loc.gate && <p className="text-gray-400 text-xs mb-1">📍 {loc.gate}</p>}
                    {loc.deskripsi && (
                      <p className="text-gray-500 text-sm mb-3 line-clamp-2">{loc.deskripsi}</p>
                    )}

                    <div className="flex gap-2 mt-3">
                      {loc.virtualTourId && (
                        <Link
                          href={`/virtual-tour?tour_id=${loc.virtualTourId}`}
                          className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors text-center text-sm font-medium"
                        >
                          ▶ Lihat Tour
                        </Link>
                      )}
                      <button
                        onClick={() => handleRemove(loc.lokasiId)}
                        className="px-4 py-2 bg-red-100 hover:bg-red-600 text-red-600 hover:text-white rounded-lg transition-all text-sm"
                        title="Hapus dari Rencana"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {showPlanModal && selectedForPlan.length > 0 && (
        <VisitPlanModal
          locations={selectedForPlan.map(l => ({ ...l, id: l.lokasiId }))}
          onClose={() => setShowPlanModal(false)}
        />
      )}
    </>
  );
}
