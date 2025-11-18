"use client";

import { useEffect, useState } from "react";

interface Match {
  id: number;
  map: string;
  mode: string;
  score: string;
  agent: string;
  kda: string;
  result: "win" | "loss";
  date: string;
  duration: string;
}

export default function MatchHistoryPage() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const response = await fetch("/api/matches");
        const data = await response.json();
        setMatches(data);
        setLoading(false);
      } catch (error) {
        console.error("Maçlar yüklenirken hata oluştu:", error);
        setLoading(false);
      }
    };

    fetchMatches();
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
      <h1 className="text-2xl font-bold mb-6">Maç Geçmişi</h1>
      <div className="space-y-4">
        {matches.map((match) => (
          <div
            key={match.id}
            className={`bg-white rounded-lg shadow-md p-4 border-l-4 ${
              match.result === "win" ? "border-green-500" : "border-red-500"
            }`}
          >
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 items-center">
              <div>
                <h3 className="font-semibold">{match.map}</h3>
                <p className="text-sm text-gray-600">{match.mode}</p>
              </div>
              <div>
                <p className="font-semibold">{match.score}</p>
                <p className="text-sm text-gray-600">{match.result === "win" ? "Zafer" : "Mağlubiyet"}</p>
              </div>
              <div>
                <p className="font-semibold">{match.agent}</p>
                <p className="text-sm text-gray-600">K/D/A: {match.kda}</p>
              </div>
              <div>
                <p className="font-semibold">{match.duration}</p>
                <p className="text-sm text-gray-600">Süre</p>
              </div>
              <div>
                <p className="font-semibold">{match.date}</p>
                <p className="text-sm text-gray-600">Tarih</p>
              </div>
              <div className="flex justify-end">
                <button className="px-4 py-2 bg-gray-100 text-gray-800 rounded-md hover:bg-gray-200 transition-colors">
                  Detaylar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 