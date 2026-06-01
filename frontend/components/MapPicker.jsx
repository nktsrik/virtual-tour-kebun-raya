'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

export default function MapPicker({ value, onChange }) {
  const [marker, setMarker] = useState(
    value?.x && value?.y ? { x: value.x, y: value.y } : null
  );
  const [isEditing, setIsEditing] = useState(!value?.x || !value?.y);
  const imgRef = useRef(null);

  // Sinkronkan saat value dari luar berubah (misal setelah fetch data edit)
  useEffect(() => {
    if (value?.x && value?.y) {
      setMarker({ x: value.x, y: value.y });
      setIsEditing(false); // Sudah ada koordinat → kunci peta
    }
  }, [value?.x, value?.y]);

  const handleClick = (e) => {
    if (!isEditing) return;
    const rect = imgRef.current.getBoundingClientRect();
    const x = parseFloat(((e.clientX - rect.left) / rect.width * 100).toFixed(2));
    const y = parseFloat(((e.clientY - rect.top) / rect.height * 100).toFixed(2));
    setMarker({ x, y });
    onChange({ x, y });
  };

  const handleReset = () => {
    setMarker(null);
    setIsEditing(true);
    onChange({ x: null, y: null });
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  return (
    <div className="space-y-2">
      <p className="text-xs text-gray-500">
        {isEditing
          ? 'Klik pada gambar peta untuk menentukan titik lokasi.'
          : 'Titik lokasi sudah ditentukan. Klik "Edit Titik" untuk mengubah posisi.'}
      </p>

      <div
        className={`relative w-full border-2 rounded-lg overflow-hidden transition-colors ${
          isEditing
            ? 'border-green-400 cursor-crosshair hover:border-green-600'
            : 'border-gray-300 cursor-not-allowed'
        }`}
        style={{ aspectRatio: '1757/1375' }}
      >
        <Image
          ref={imgRef}
          src="/peta-kebun-raya-bali.jpg"
          alt="Peta Kebun Raya"
          fill
          className="object-contain pointer-events-none select-none"
          priority
        />

        {/* Overlay clickable hanya saat editing */}
        <div
          className="absolute inset-0"
          onClick={handleClick}
        />

        {/* Overlay non-editable */}
        {!isEditing && (
          <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
            <span className="bg-white/90 text-gray-600 text-xs px-3 py-1.5 rounded-full shadow font-medium">
              🔒 Klik "Edit Titik" untuk mengubah posisi
            </span>
          </div>
        )}

        {/* Marker */}
        {marker && (
          <div
            style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          >
            <span className="absolute inset-0 rounded-full bg-red-400 animate-ping opacity-75" />
            <span className="relative flex items-center justify-center w-6 h-6 rounded-full bg-red-600 border-2 border-white shadow-lg">
              <span className="w-2 h-2 bg-white rounded-full" />
            </span>
          </div>
        )}
      </div>

      {/* Koordinat & Tombol */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 text-xs text-gray-600 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 flex-1">
          {marker ? (
            <>
              <span className="text-green-600 font-semibold">✓ Titik dipilih:</span>
              <span>X: <b>{marker.x}%</b></span>
              <span>Y: <b>{marker.y}%</b></span>
            </>
          ) : (
            <span className="text-gray-400">Belum ada titik — klik peta di atas</span>
          )}
        </div>
        {marker && !isEditing && (
          <button
            type="button"
            onClick={handleEdit}
            className="text-xs text-blue-600 hover:text-blue-800 border border-blue-200 hover:border-blue-400 px-3 py-2 rounded-lg transition-colors"
          >
            Edit Titik
          </button>
        )}
        {marker && isEditing && (
          <button
            type="button"
            onClick={handleReset}
            className="text-xs text-red-500 hover:text-red-700 border border-red-200 hover:border-red-400 px-3 py-2 rounded-lg transition-colors"
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
