"use client";

import { useEffect, useState } from "react";

interface DamageStats {
  head: number;
  body: number;
  leg: number;
}

interface WeaponStats {
  damage: DamageStats;
  fireRate: number;
  magazineSize: number;
  reloadTime: number;
  wallPenetration: string;
  zoomMultiplier: number;
}

interface AgentPerformance {
  agent: string;
  pickRate: number;
  winRate: number;
}

interface WeaponPerformance {
  pickRate: number;
  winRate: number;
  headshotPercentage: number;
  averageDamagePerRound: number;
  killsPerMatch: number;
}

interface Weapon {
  id: string;
  name: string;
  type: string;
  price: number;
  stats: WeaponStats;
  performance: WeaponPerformance;
  popularWith: AgentPerformance[];
  totalMatches: number;
}

export default function WeaponPerformancePage() {
  const [weapons, setWeapons] = useState<Weapon[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeapons = async () => {
      try {
        const response = await fetch("/api/weapons");
        const data = await response.json();
        setWeapons(data);
        setLoading(false);
      } catch (error) {
        console.error("Silahlar yüklenirken hata oluştu:", error);
        setLoading(false);
      }
    };

    fetchWeapons();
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
      <h1 className="text-2xl font-bold mb-6">Silah Performansı</h1>
      <div className="space-y-6">
        {weapons.map((weapon) => (
          <div key={weapon.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-4 bg-gradient-to-r from-red-500 to-red-600">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold text-white">{weapon.name}</h2>
                  <span className="text-sm text-white/80">{weapon.type} - {weapon.price} Kredi</span>
                </div>
                <div className="text-right">
                  <p className="text-sm text-white/80">Seçilme Oranı</p>
                  <p className="text-lg font-semibold text-white">{weapon.performance.pickRate}%</p>
                </div>
              </div>
            </div>
            
            <div className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-800">Silah İstatistikleri</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <h4 className="text-sm font-medium text-gray-800 mb-2">Hasar</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Kafa:</span>
                          <span className="font-medium">{weapon.stats.damage.head}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Vücut:</span>
                          <span className="font-medium">{weapon.stats.damage.body}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Bacak:</span>
                          <span className="font-medium">{weapon.stats.damage.leg}</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <h4 className="text-sm font-medium text-gray-800 mb-2">Diğer</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Ateş Hızı:</span>
                          <span className="font-medium">{weapon.stats.fireRate}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Şarjör:</span>
                          <span className="font-medium">{weapon.stats.magazineSize}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Yenileme:</span>
                          <span className="font-medium">{weapon.stats.reloadTime}s</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-800">Performans Metrikleri</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <div className="space-y-2">
                        <div>
                          <p className="text-sm text-gray-600">Kazanma Oranı</p>
                          <p className="text-lg font-bold text-gray-800">{weapon.performance.winRate}%</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Kafadan Vuruş</p>
                          <p className="text-lg font-bold text-gray-800">{weapon.performance.headshotPercentage}%</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <div className="space-y-2">
                        <div>
                          <p className="text-sm text-gray-600">Ortalama Hasar</p>
                          <p className="text-lg font-bold text-gray-800">{weapon.performance.averageDamagePerRound}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Öldürme/Maç</p>
                          <p className="text-lg font-bold text-gray-800">{weapon.performance.killsPerMatch}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-gray-800">En Çok Kullanan Ajanlar</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {weapon.popularWith.map((agent) => (
                    <div key={agent.agent} className="p-3 bg-gray-50 rounded-lg">
                      <h4 className="font-medium text-gray-800 mb-2">{agent.agent}</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Seçilme:</span>
                          <span className="font-medium">{agent.pickRate}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Kazanma:</span>
                          <span className="font-medium">{agent.winRate}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 text-center text-sm text-gray-600">
                Son {weapon.totalMatches.toLocaleString()} maç verisi baz alınmıştır
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 