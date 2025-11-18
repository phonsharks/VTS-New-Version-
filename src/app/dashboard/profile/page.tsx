"use client";

import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";
import Image from "next/image";

interface RiotUserData {
  profile: any;
  mmr: any;
  user: {
    id: string;
    email: string;
    name: string;
    riotId: string;
    puuid: string;
    region: string;
    authMethod: string;
    profile: {
      avatar?: string;
      level?: number;
      rank?: string;
      tier?: number;
    };
    lastLogin: string;
  };
}

export default function ProfilePage() {
  const { data: session } = useSession();
  const [riotData, setRiotData] = useState<RiotUserData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchRiotData = async () => {
    if (!session?.user?.riotId) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/riot/userinfo');
      const data = await response.json();

      if (data.success) {
        setRiotData(data.data);
      } else {
        setError(data.error || 'Failed to fetch Riot data');
      }
    } catch (err) {
      setError('Failed to fetch Riot data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (session?.user?.riotId) {
      fetchRiotData();
    }
  }, [session]);

  if (!session) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Giriş Yapın</h2>
          <p className="text-gray-600">Profil bilgilerinizi görüntülemek için giriş yapın.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Profil</h1>

        {/* User Basic Info */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center space-x-6">
            <div className="relative">
              {riotData?.user.profile.avatar ? (
                <Image
                  src={riotData.user.profile.avatar}
                  alt="Profile"
                  width={80}
                  height={80}
                  className="rounded-full"
                />
              ) : (
                <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center">
                  <span className="text-2xl text-gray-600">
                    {session.user.name?.[0] || session.user.email?.[0] || '?'}
                  </span>
                </div>
              )}
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-800">
                {session.user.name || session.user.email}
              </h2>
              <p className="text-gray-600">{session.user.email}</p>
              {session.user.provider === 'riot' && (
                <p className="text-sm text-green-600 mt-1">
                  ✓ Riot hesabı bağlı
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Riot Account Info */}
        {session.user.riotId && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Riot Hesap Bilgileri
            </h3>
            
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
                <span className="ml-3 text-gray-600">Veriler yükleniyor...</span>
              </div>
            ) : error ? (
              <div className="bg-red-50 border border-red-200 rounded-md p-4">
                <p className="text-red-800">{error}</p>
                <button
                  onClick={fetchRiotData}
                  className="mt-2 text-sm text-red-600 hover:text-red-800 underline"
                >
                  Tekrar dene
                </button>
              </div>
            ) : riotData ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-700 mb-2">Valorant Bilgileri</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Riot ID:</span>
                      <span className="font-medium">{riotData.user.riotId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">PUUID:</span>
                      <span className="font-medium text-sm">{riotData.user.puuid}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Bölge:</span>
                      <span className="font-medium uppercase">{riotData.user.region}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Seviye:</span>
                      <span className="font-medium">{riotData.user.profile.level || 'N/A'}</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-700 mb-2">Rank Bilgileri</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Mevcut Rank:</span>
                      <span className="font-medium">{riotData.user.profile.rank || 'Unranked'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tier:</span>
                      <span className="font-medium">{riotData.user.profile.tier || 'N/A'}</span>
                    </div>
                    {riotData.mmr && (
                      <>
                        <div className="flex justify-between">
                          <span className="text-gray-600">RR:</span>
                          <span className="font-medium">{riotData.mmr.ranking_in_tier || 0}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Toplam Maç:</span>
                          <span className="font-medium">{riotData.mmr.games_played || 0}</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-600 mb-4">Riot verileri henüz yüklenmedi</p>
                <button
                  onClick={fetchRiotData}
                  className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
                >
                  Verileri Yükle
                </button>
              </div>
            )}
          </div>
        )}

        {/* Account Settings */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Hesap Ayarları
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-medium text-gray-700">Kimlik Doğrulama Yöntemi</h4>
                <p className="text-sm text-gray-600">
                  {session.user.provider === 'riot' ? 'Riot OAuth2' : 'Email/Şifre'}
                </p>
              </div>
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                {session.user.provider === 'riot' ? 'Riot' : 'Local'}
              </span>
            </div>
            
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-medium text-gray-700">Son Giriş</h4>
                <p className="text-sm text-gray-600">
                  {riotData?.user.lastLogin ? 
                    new Date(riotData.user.lastLogin).toLocaleString('tr-TR') : 
                    'Bilinmiyor'
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}