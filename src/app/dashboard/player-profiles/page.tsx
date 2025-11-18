"use client";

import { useState, useEffect } from "react";

interface ValorantPlayer {
  id: string;
  name: string;
  tag: string;
  rank: string;
  level: number;
  winRate: number;
  nationality: 'turkish' | 'foreign';
}

const RIOT_API_KEY = process.env.NEXT_PUBLIC_RIOT_API_KEY;
const REGION = 'europe'; // EMEA bölgesi için doğru kod

export default function PlayerProfilesPage() {
  const [players, setPlayers] = useState<ValorantPlayer[]>([]);
  const [sortBy, setSortBy] = useState<'level' | 'winRate'>('level');
  const [filterNationality, setFilterNationality] = useState<'all' | 'turkish' | 'foreign'>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPlayers = async () => {
      try {
        setLoading(true);
        setError(null);

        // Önce içerik API'sini kontrol edelim
        const contentResponse = await fetch(`https://${REGION}.api.riotgames.com/val/content/v1/contents`, {
          headers: {
            'X-Riot-Token': RIOT_API_KEY || '',
            'Origin': 'https://developer.riotgames.com',
            'Accept-Language': 'tr-TR,tr;q=0.9',
            'Accept-Charset': 'application/x-www-form-urlencoded; charset=UTF-8'
          }
        });

        if (!contentResponse.ok) {
          const errorText = await contentResponse.text();
          throw new Error(`API bağlantı hatası: ${contentResponse.status} - ${errorText}`);
        }

        const contentData = await contentResponse.json();
        const currentAct = contentData.acts.find((act: any) => act.isActive && act.type === "act");
        
        if (!currentAct) {
          throw new Error('Aktif sezon bulunamadı');
        }

        // Şimdi sıralama verilerini çekelim
        const rankResponse = await fetch(`https://${REGION}.api.riotgames.com/val/ranked/v1/leaderboards/by-act/${currentAct.id}?size=20&startIndex=0`, {
          headers: {
            'X-Riot-Token': RIOT_API_KEY || '',
            'Origin': 'https://developer.riotgames.com',
            'Accept-Language': 'tr-TR,tr;q=0.9',
            'Accept-Charset': 'application/x-www-form-urlencoded; charset=UTF-8'
          }
        });

        if (!rankResponse.ok) {
          const errorText = await rankResponse.text();
          throw new Error(`Sıralama verileri alınamadı: ${rankResponse.status} - ${errorText}`);
        }

        const data = await rankResponse.json();
        
        if (!data.players || !Array.isArray(data.players)) {
          throw new Error('Geçersiz API yanıtı: Oyuncu verisi bulunamadı');
        }

        // API'den gelen verileri dönüştür
        const transformedPlayers: ValorantPlayer[] = data.players.map((player: any) => ({
          id: player.puuid || player.gameName,
          name: player.gameName || 'İsimsiz Oyuncu',
          tag: player.tagLine || '#0000',
          rank: player.rankedRating >= 500 ? 'Radiant' : 'Immortal',
          level: Math.max(1, player.numberOfWins + (player.numberOfGames || 0)),
          winRate: player.numberOfWins && player.numberOfGames 
            ? Math.round((player.numberOfWins / player.numberOfGames) * 100)
            : 0,
          nationality: player.tagLine?.toLowerCase().includes('tr') ? 'turkish' : 'foreign'
        }));

        setPlayers(transformedPlayers);
      } catch (error) {
        console.error('Veri yükleme hatası:', error);
        setError(`${error instanceof Error ? error.message : 'Bilinmeyen hata'}. 
                 Lütfen API anahtarınızı kontrol edin ve sayfayı yenileyin.`);
      } finally {
        setLoading(false);
      }
    };

    loadPlayers();
  }, []);

  const sortedAndFilteredPlayers = players
    .filter(player => {
      if (filterNationality === 'all') return true;
      return player.nationality === filterNationality;
    })
    .sort((a, b) => {
      if (sortBy === 'level') {
        return b.level - a.level;
      }
      return b.winRate - a.winRate;
    });

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {loading && (
          <div className="text-center py-10">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-red-500"></div>
            <p className="mt-2 text-gray-600">Veriler yükleniyor...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && (
          <>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
              <h1 className="text-3xl font-bold text-gray-800">Oyuncu Profilleri</h1>
              <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                <select
                  className="px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  value={filterNationality}
                  onChange={(e) => setFilterNationality(e.target.value as 'all' | 'turkish' | 'foreign')}
                >
                  <option value="all">Tüm Oyuncular</option>
                  <option value="turkish">Türk Oyuncular</option>
                  <option value="foreign">Yabancı Oyuncular</option>
                </select>
                <select
                  className="px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'level' | 'winRate')}
                >
                  <option value="level">Seviyeye Göre Sırala</option>
                  <option value="winRate">Kazanma Oranına Göre Sırala</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedAndFilteredPlayers.map((player) => (
                <div
                  key={player.id}
                  className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden border border-gray-100"
                >
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="space-y-1">
                        <h2 className="text-xl font-semibold text-gray-800 line-clamp-1">{player.name}</h2>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm text-gray-500">{player.tag}</span>
                          <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                            player.nationality === 'turkish' 
                              ? 'bg-red-50 text-red-700 border border-red-100' 
                              : 'bg-blue-50 text-blue-700 border border-blue-100'
                          }`}>
                            {player.nationality === 'turkish' ? '🇹🇷 Türk' : '🌍 Yabancı'}
                          </span>
                        </div>
                      </div>
                      <div>
                        <span className={`px-3 py-1.5 rounded-full text-sm font-medium ${
                          player.rank === 'Radiant' ? 'bg-gradient-to-r from-red-500 to-purple-500 text-white' :
                          player.rank === 'Immortal' ? 'bg-purple-100 text-purple-700' :
                          player.rank === 'Diamond' ? 'bg-blue-100 text-blue-700' :
                          player.rank === 'Platinum' ? 'bg-teal-100 text-teal-700' :
                          player.rank === 'Gold' ? 'bg-yellow-100 text-yellow-700' :
                          player.rank === 'Silver' ? 'bg-gray-100 text-gray-700' :
                          'bg-orange-100 text-orange-700'
                        }`}>
                          {player.rank}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Seviye</span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-blue-500 rounded-full"
                              style={{ width: `${(player.level / 300) * 100}%` }}
                            />
                          </div>
                          <span className="font-semibold text-gray-800">{player.level}</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Kazanma Oranı</span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-green-500 rounded-full"
                              style={{ width: `${player.winRate}%` }}
                            />
                          </div>
                          <span className="font-semibold text-gray-800">{player.winRate}%</span>
                        </div>
                      </div>
                      <button className="mt-4 w-full bg-red-500 text-white py-2.5 px-4 rounded-lg hover:bg-red-600 transition-colors duration-200 font-medium">
                        Profili Görüntüle
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
} 