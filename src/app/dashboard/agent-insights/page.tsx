"use client";

import { useEffect, useState } from "react";

interface Ability {
  name: string;
  description: string;
  type: "Signature" | "Basic" | "Ultimate";
}

interface Agent {
  id: string;
  name: string;
  role: string;
  abilities: Ability[];
  pickRate: number;
  winRate: number;
  totalMatches: number;
}

export default function AgentInsightsPage() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAgents = async () => {
      try {
        const response = await fetch("/api/agents");
        const data = await response.json();
        setAgents(data);
        setLoading(false);
      } catch (error) {
        console.error("Ajanlar yüklenirken hata oluştu:", error);
        setLoading(false);
      }
    };

    fetchAgents();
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
      <h1 className="text-2xl font-bold mb-6">Ajan Bilgileri</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {agents.map((agent) => (
          <div key={agent.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-4 bg-gradient-to-r from-red-500 to-red-600">
              <h2 className="text-xl font-bold text-white">{agent.name}</h2>
              <span className="inline-block px-3 py-1 mt-2 bg-white/20 rounded-full text-sm text-white">
                {agent.role}
              </span>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Seçilme Oranı</p>
                  <p className="text-lg font-bold text-gray-800">{agent.pickRate}%</p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Kazanma Oranı</p>
                  <p className="text-lg font-bold text-gray-800">{agent.winRate}%</p>
                </div>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold text-gray-800">Yetenekler</h3>
                {agent.abilities.map((ability, index) => (
                  <div key={index} className="p-2 bg-gray-50 rounded-md">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-800">{ability.name}</span>
                      <span className="text-xs px-2 py-1 bg-red-100 text-red-800 rounded-full">
                        {ability.type}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{ability.description}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-center text-sm text-gray-600">
                Toplam {agent.totalMatches.toLocaleString()} maçta seçildi
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 