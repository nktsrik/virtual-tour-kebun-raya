'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FaUserCircle } from 'react-icons/fa';
import { MdMap, MdImage, MdAdminPanelSettings, MdApproval } from 'react-icons/md';
import Cookies from 'js-cookie';
import { authService } from '../../../lib/services/auth';

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const token = Cookies.get('token');
      const userCookie = Cookies.get('user');
      
      console.log('🔍 Admin Layout - Checking auth...');
      console.log('Token exists:', !!token);
      console.log('User cookie:', userCookie);
      
      if (!token) {
        console.log('❌ No token, redirecting to login');
        router.push('/login');
        return;
      }
      
      try {
        // Coba ambil user dari cookie dulu
        let userData = null;
        let userRole = null;
        
        if (userCookie) {
          try {
            userData = JSON.parse(userCookie);
            userRole = userData.role_name || userData.role || userData.role_id;
            console.log('📦 User from cookie:', userData);
            console.log('👤 Role from cookie:', userRole);
          } catch (e) {
            console.error('Failed to parse user cookie:', e);
          }
        }
        
        // Jika tidak ada di cookie atau gagal parse, ambil dari API
        if (!userData) {
          console.log('📡 Fetching profile from API...');
          const profileData = await authService.getProfile();
          console.log('📡 Profile response:', profileData);
          
          // Handle berbagai format response dari backend
          userData = profileData.data || profileData.user || profileData;
          userRole = userData.role_name || userData.role || userData.role_id;
          
          console.log('👤 User data:', userData);
          console.log('👤 Role extracted:', userRole);
        }
        
        // Check role - bisa berupa string 'admin' atau angka 1
        const isAdmin = userRole === 'admin' || userRole === 1 || userRole === '1';
        
        console.log('🔐 Is Admin?', isAdmin);
        
        if (!isAdmin) {
          console.log('❌ Not admin, redirecting to login');
          router.push('/login');
          return;
        }
        
        console.log('✅ Auth successful, showing admin dashboard');
        setIsAuthenticated(true);
      } catch (error) {
        console.error('❌ Auth check failed:', error);
        console.error('Error details:', error.response?.data || error.message);
        Cookies.remove('token');
        Cookies.remove('user');
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };
    
    checkAuth();
  }, [router]);

  const handleLogout = () => {
    authService.logout();
    router.push('/login');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-lg">Memuat...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  // Menu sama seperti pengelola, ditambah menu approval VR khusus admin
  const menu = [
    { name: 'Profil', path: '/admin/profil', icon: <FaUserCircle size={20} /> },
    { name: 'Lokasi', path: '/admin/lokasi', icon: <MdMap size={20} /> },
    { name: 'Galeri Media', path: '/admin/galeri', icon: <MdImage size={20} /> },
    { name: 'Virtual Tour', path: '/admin/virtual', icon: <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v2h-2zm0 4h2v6h-2z"/><path d="M7.5 12.5c0-1.1.45-2.1 1.17-2.83L7.25 8.25C6.17 9.33 5.5 10.84 5.5 12.5c0 1.66.67 3.17 1.75 4.25l1.42-1.42C7.95 14.6 7.5 13.6 7.5 12.5zm9 0c0 1.1-.45 2.1-1.17 2.83l1.42 1.42c1.08-1.08 1.75-2.59 1.75-4.25 0-1.66-.67-3.17-1.75-4.25l-1.42 1.42c.72.73 1.17 1.73 1.17 2.83z"/></svg> },
    { name: 'Approval VR', path: '/admin/approval', icon: <MdApproval size={20} /> }, // Menu khusus admin
    { name: 'Akses Pengelola', path: '/admin/akses', icon: <MdAdminPanelSettings size={20} /> },
  ];

  return (
    <div className="flex h-screen">
      {/* SIDEBAR */}
      <div className="w-64 bg-[#f7f7f7] flex flex-col">
        {/* Sidebar Top — logo */}
        <div className="h-16 bg-[#13511E] flex items-center px-4">
          <Image src="/logo.jpeg" alt="Kebun Raya Logo" width={150} height={150} className="mr-2" />
        </div>

        {/* Menu */}
        <div className="p-5 pt-6 text-[#16341B] flex-1">
          <ul className="space-y-3">
            {menu.map((item) => {
              const active = pathname === item.path;
              return (
                <li key={item.path}>
                  <Link
                    href={item.path}
                    className={`flex items-center gap-3 p-3 rounded-lg transition cursor-pointer 
                      ${active ? 'bg-[#e0e9e3] font-semibold' : 'hover:bg-gray-200'}`}
                  >
                    <span className="text-[#16341B]">{item.icon}</span>
                    <span className="text-[#16341B]">{item.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Logout di bawah sidebar */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 p-3 rounded-lg text-red-600 hover:bg-red-50 transition"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span className="font-medium text-sm">Logout</span>
          </button>
        </div>
      </div>

      {/* PAGE CONTENT */}
      <main className="flex-1 p-6 overflow-auto bg-white text-[#16341B]">{children}</main>
    </div>
  );
}
