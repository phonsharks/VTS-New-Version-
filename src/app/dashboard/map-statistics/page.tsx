"use client";

import { useEffect, useState } from "react";

interface TopAgent {
  name: string;
  pickRate: number;
  winRate: number;
}

interface SiteStats {
  attackWinRate: number;
  defenseWinRate: number;
  plantRate: number;
}

interface MapStats {
  attackWinRate: number;
  defenseWinRate: number;
  playRate: number;
  averageMatchDuration: string;
}

interface Map {
  id: string;
  name: string;
  location: string;
  stats: MapStats;
  topAgents: TopAgent[];
  siteStats: {
    a: SiteStats;
    b: SiteStats;
    c?: SiteStats;
  };
  totalMatches: number;
}

export default function MapStatisticsPage() {
  const [maps, setMaps] = useState<Map[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMaps = async () => {
      try {
        const response = await fetch("/api/maps");
        const data = await response.json();
        setMaps(data);
        setLoading(false);
      } catch (error) {
        console.error("Haritalar yüklenirken hata oluştu:", error);
        setLoading(false);
      }
    };

    fetchMaps();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-500"></div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-6">Harita İstatistikleri</h1>
      <div className="space-y-6">
        {maps.map((map) => (
          <div key={map.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-4 bg-gradient-to-r from-red-500 to-red-600">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold text-white">{map.name}</h2>
                  <span className="text-sm text-white/80">{map.location}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm text-white/80">Oynanma Süresi</p>
                  <p className="text-lg font-semibold text-white">{map.stats.averageMatchDuration}</p>
                </div>
              </div>
            </div>
            
            <div className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-800">Genel İstatistikler</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-gray-50 rounded-lg text-center">
                      <p className="text-sm text-gray-600">Saldırı Kazanma</p>
                      <p className="text-lg font-bold text-gray-800">{map.stats.attackWinRate}%</p>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg text-center">
                      <p className="text-sm text-gray-600">Savunma Kazanma</p>
                      <p className="text-lg font-bold text-gray-800">{map.stats.defenseWinRate}%</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-800">En Çok Seçilen Ajanlar</h3>
                  <div className="space-y-2">
                    {map.topAgents.map((agent) => (
                      <div key={agent.name} className="flex justify-between items-center p-2 bg-gray-50 rounded-md">
                        <span className="font-medium text-gray-800">{agent.name}</span>
                        <div className="text-sm">
                          <span className="text-blue-600">{agent.pickRate}% seçilme</span>
                          <span className="mx-2">|</span>
                          <span className="text-green-600">{agent.winRate}% kazanma</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-gray-800">Bölge İstatistikleri</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <h4 className="font-medium text-gray-800 mb-2">A Bölgesi</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Saldırı Kazanma:</span>
                        <span className="font-medium">{map.siteStats.a.attackWinRate}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Savunma Kazanma:</span>
                        <span className="font-medium">{map.siteStats.a.defenseWinRate}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Bomba Kurulma:</span>
                        <span className="font-medium">{map.siteStats.a.plantRate}%</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-gray-50 rounded-lg">
                    <h4 className="font-medium text-gray-800 mb-2">B Bölgesi</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Saldırı Kazanma:</span>
                        <span className="font-medium">{map.siteStats.b.attackWinRate}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Savunma Kazanma:</span>
                        <span className="font-medium">{map.siteStats.b.defenseWinRate}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Bomba Kurulma:</span>
                        <span className="font-medium">{map.siteStats.b.plantRate}%</span>
                      </div>
                    </div>
                  </div>

                  {map.siteStats.c && (
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <h4 className="font-medium text-gray-800 mb-2">C Bölgesi</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Saldırı Kazanma:</span>
                          <span className="font-medium">{map.siteStats.c.attackWinRate}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Savunma Kazanma:</span>
                          <span className="font-medium">{map.siteStats.c.defenseWinRate}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Bomba Kurulma:</span>
                          <span className="font-medium">{map.siteStats.c.plantRate}%</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4 text-center text-sm text-gray-600">
                Son {map.totalMatches.toLocaleString()} maç verisi baz alınmıştır
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 