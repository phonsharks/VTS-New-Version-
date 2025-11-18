"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Team {
  id: number;
  title: string;
  memberCount: number;
  winRate: number;
  region: string;
  tournaments: string[];
}

export default function TeamProfilesPage() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Örnek veri
    const mockTeams: Team[] = [
      {
        id: 1,
        title: "id labore ex et quam laborum",
        memberCount: 5,
        winRate: 75,
        region: "TR",
        tournaments: ["VCT 2024", "Red Bull Campus Clutch"]
      },
      {
        id: 2,
        title: "quo vero reiciendis velit similique earum",
        memberCount: 5,
        winRate: 68,
        region: "EU",
        tournaments: ["VCT 2024", "VRL 2023"]
      },
      {
        id: 3,
        title: "odio adipisci rerum aut animi",
        memberCount: 5,
        winRate: 82,
        region: "NA",
        tournaments: ["VCT 2024"]
      },
      {
        id: 4,
        title: "alias odio sit",
        memberCount: 5,
        winRate: 71,
        region: "TR",
        tournaments: ["Red Bull Campus Clutch"]
      },
      {
        id: 5,
        title: "vero eaque aliquid doloribus et culpa",
        memberCount: 5,
        winRate: 65,
        region: "EU",
        tournaments: ["VCT 2024", "VRL 2023"]
      },
      {
        id: 6,
        title: "et fugit eligendi deleniti quidem qui sint nihil autem",
        memberCount: 5,
        winRate: 79,
        region: "NA",
        tournaments: ["VCT 2024"]
      }
    ];

    setTeams(mockTeams);
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-red-500 text-xl">{error}</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Takım Profilleri</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teams.map((team) => (
          <Card key={team.id} className="relative">
            <div className="absolute top-4 right-4 w-8 h-8 bg-purple-100 rounded-full"></div>
            <CardContent className="pt-6">
              <h2 className="text-xl font-semibold mb-4">{team.title}</h2>
              <div className="space-y-2 text-gray-600">
                <div className="flex justify-between">
                  <span>Üye Sayısı</span>
                  <span>{team.memberCount}</span>
                </div>
                <div className="flex justify-between">
                  <span>Kazanma Oranı</span>
                  <span>%{team.winRate}</span>
                </div>
                <div className="flex justify-between">
                  <span>Bölge</span>
                  <span>{team.region}</span>
                </div>
                <div className="flex justify-between">
                  <span>Katıldığı Turnuvalar</span>
                  <span>{team.tournaments.length}</span>
                </div>
              </div>
              <div className="mt-6 flex gap-2">
                <Button variant="default" className="flex-1 bg-red-500 hover:bg-red-600 text-white">
                  Detaylar
                </Button>
                <Button variant="outline" className="flex-1">
                  Üyeler
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
} 