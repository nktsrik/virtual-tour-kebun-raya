'use client';
import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';
import Swal from 'sweetalert2';

export default function ProfilPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  
  // Lazy initialization untuk userData
  const [userData, setUserData] = useState(() => {
    if (typeof window !== 'undefined') {
      const userDataStr = Cookies.get('user');
      if (userDataStr) {
        try {
          return JSON.parse(userDataStr);
        } catch (e) {
          console.error('Error parsing user data:', e);
        }
      }
    }
    return null;
  });

  // Lazy initialization untuk formData
  const [formData, setFormData] = useState(() => {
    if (typeof window !== 'undefined') {
      const userDataStr = Cookies.get('user');
      if (userDataStr) {
        try {
          const user = JSON.parse(userDataStr);
          return {
            nama: user.nama || '',
            email: user.email || '',
            no_telepon: user.no_telepon || '',
          };
        } catch (e) {
          console.error('Error parsing user data:', e);
        }
      }
    }
    return {
      nama: '',
      email: '',
      no_telepon: '',
    };
  });

  useEffect(() => {
    // Check authentication
    const token = Cookies.get('token');
    const userDataStr = Cookies.get('user');
    
    if (!token || !userDataStr) {
      router.push('/login');
      return;
    }

    try {
      const user = JSON.parse(userDataStr);
      const role = user.role_name || user.role || 'visitor';
      
      // Only visitor can access this page
      if (role !== 'visitor') {
        router.push('/');
        return;
      }

      // Use setTimeout to avoid cascading render warning
      const timer = setTimeout(() => setIsLoading(false), 0);
      return () => clearTimeout(timer);
    } catch (e) {
      console.error('Error:', e);
      router.push('/login');
    }
  }, [router]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // TODO: Implement API call to update profile
      // const response = await fetch('/api/profil', {
      //   method: 'PUT',
      //   headers: {
      //     'Authorization': `Bearer ${Cookies.get('token')}`,
      //     'Content-Type': 'application/json'
      //   },
      //   body: JSON.stringify(formData)
      // });
      
      // Update user data in cookies
      const updatedUser = { ...userData, ...formData };
      Cookies.set('user', JSON.stringify(updatedUser));
      setUserData(updatedUser);
      
      await Swal.fire({
        icon: 'success',
        title: 'Berhasil!',
        text: 'Profil Anda telah diperbarui',
        confirmButtonColor: '#7ca94f',
      });
      
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
      await Swal.fire({
        icon: 'error',
        title: 'Gagal!',
        text: 'Terjadi kesalahan saat memperbarui profil',
        confirmButtonColor: '#dc2626',
      });
    }
  };

  if (isLoading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Memuat...</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
              <svg className="w-8 h-8 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
              Profil Saya
            </h1>
            <p className="text-gray-600 mt-2">Kelola informasi profil Anda</p>
          </div>

          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            {/* Header Card */}
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-8 text-white">
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-4xl font-bold text-indigo-600">
                  {userData?.nama?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div>
                  <h2 className="text-2xl font-bold">{userData?.nama || 'User'}</h2>
                  <p className="text-indigo-100 mt-1">
                    <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                      Visitor
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="p-8">
              <form onSubmit={handleSubmit}>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Nama Lengkap
                    </label>
                    <input
                      type="text"
                      name="nama"
                      value={formData.nama}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 disabled:bg-gray-50 disabled:text-gray-600"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 disabled:bg-gray-50 disabled:text-gray-600"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      No. Telepon
                    </label>
                    <input
                      type="tel"
                      name="no_telepon"
                      value={formData.no_telepon}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 disabled:bg-gray-50 disabled:text-gray-600"
                    />
                  </div>

                  <div className="flex gap-4 pt-4">
                    {!isEditing ? (
                      <button
                        type="button"
                        onClick={() => setIsEditing(true)}
                        className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors flex items-center gap-2"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                        </svg>
                        Edit Profil
                      </button>
                    ) : (
                      <>
                        <button
                          type="submit"
                          className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center gap-2"
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          Simpan
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setIsEditing(false);
                            setFormData({
                              nama: userData.nama || '',
                              email: userData.email || '',
                              no_telepon: userData.no_telepon || '',
                            });
                          }}
                          className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-400 transition-colors"
                        >
                          Batal
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
