'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { galeriService } from '../lib/services/galeri';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';

const stripHtml = (html) => {
  if (!html) return '';
  return html.replace(/<[^>]*>/g, '').trim();
};

const formatDate = (dateStr) => {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

export default function GaleriPreview() {
  const [galeriItems, setGaleriItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadGaleri();
  }, []);

  const loadGaleri = async () => {
    try {
      const response = await galeriService.getPublishedGaleri();
      const data = Array.isArray(response) ? response : (response.data || []);
      setGaleriItems(data);
    } catch (error) {
      console.error('Error loading galeri:', error);
    } finally {
      setLoading(false);
    }
  };

  const featuredItem = galeriItems.find(item => item.is_featured);
  const regularItems = galeriItems.filter(item => !item.is_featured);

  if (loading) {
    return (
      <div className="w-full bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-4 flex justify-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-4 border-green-600"></div>
        </div>
      </div>
    );
  }

  if (galeriItems.length === 0) return null;

  return (
    <div id="galeri" className="w-full bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-4">

        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <span className="w-8 h-1 bg-green-600 rounded"></span>
            <h2 className="text-2xl font-bold text-gray-800">Galeri & Artikel</h2>
          </div>
        </div>

        {/* Featured Article */}
        {featuredItem && (
          <div className="mb-8">
            <Link href={`/galeri/${featuredItem.id}`}>
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer">
                <div className="md:flex">
                  <div className="md:w-1/2 relative overflow-hidden">
                    <img
                      src={`${API_URL}${featuredItem.file_path}`}
                      alt={featuredItem.judul}
                      className="w-full h-64 md:h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-4 left-4 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full">
                      ⭐ Unggulan
                    </span>
                  </div>
                  <div className="md:w-1/2 p-8 flex flex-col justify-center">
                    {featuredItem.lokasi_nama && (
                      <span className="text-green-600 text-sm font-medium mb-2">
                        📍 {featuredItem.lokasi_nama}
                      </span>
                    )}
                    <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-green-700 transition-colors">
                      {featuredItem.judul}
                    </h3>
                    {featuredItem.deskripsi && (
                      <p className="text-gray-500 leading-relaxed mb-4 line-clamp-3 text-sm">
                        {stripHtml(featuredItem.deskripsi)}
                      </p>
                    )}
                    <div className="flex items-center justify-between mt-auto">
                      <span className="text-xs text-gray-400">
                        {formatDate(featuredItem.created_at)}
                      </span>
                      <span className="text-green-600 font-semibold text-sm group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                        Baca Selengkapnya →
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        )}

        {/* Regular Articles Grid */}
        {regularItems.length > 0 && (
          <>
            {featuredItem && (
              <div className="flex items-center gap-2 mb-5">
                <span className="w-6 h-1 bg-green-600 rounded"></span>
                <span className="text-green-700 font-semibold text-sm uppercase tracking-wide">Artikel Lainnya</span>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularItems.map((item) => (
                <Link key={item.id} href={`/galeri/${item.id}`}>
                  <div className="bg-white rounded-xl shadow overflow-hidden hover:shadow-lg transition-all duration-300 group cursor-pointer h-full flex flex-col">
                    <div className="relative overflow-hidden">
                      <img
                        src={`${API_URL}${item.file_path}`}
                        alt={item.judul}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {item.lokasi_nama && (
                        <span className="absolute bottom-3 left-3 bg-black/50 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
                          📍 {item.lokasi_nama}
                        </span>
                      )}
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="font-bold text-gray-800 text-base mb-2 group-hover:text-green-700 transition-colors line-clamp-2">
                        {item.judul}
                      </h3>
                      {item.deskripsi && (
                        <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 flex-1">
                          {stripHtml(item.deskripsi)}
                        </p>
                      )}
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                        <span className="text-xs text-gray-400">
                          {formatDate(item.created_at)}
                        </span>
                        <span className="text-green-600 text-sm font-medium group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                          Baca →
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
