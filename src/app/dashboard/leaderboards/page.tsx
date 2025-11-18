'use client';

import { useState, useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";

interface PlayerStats {
  id: string;
  playerName: string;
  kills: number;
  deaths: number;
  assists: number;
  kda: number;
  winRate: number;
  matchesPlayed: number;
}

export default function LeaderboardsPage() {
  const [stats, setStats] = useState<PlayerStats[]>([]);
  const [sortConfig, setSortConfig] = useState<{
    key: keyof PlayerStats;
    direction: 'asc' | 'desc';
  } | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();
        
        const transformedData: PlayerStats[] = data.map((user: any) => ({
          id: user.id.toString(),
          playerName: user.name,
          kills: Math.floor(Math.random() * 100),
          deaths: Math.floor(Math.random() * 50),
          assists: Math.floor(Math.random() * 75),
          kda: Math.random() * 5,
          winRate: Math.random(),
          matchesPlayed: Math.floor(Math.random() * 200)
        }));
        
        setStats(transformedData);
      } catch (error) {
        console.error('Veri çekme hatası:', error);
      }
    };

    fetchData();
  }, []);

  const handleSort = (key: keyof PlayerStats) => {
    let direction: 'asc' | 'desc' = 'asc';

    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }

    setSortConfig({ key, direction });

    const sortedStats = [...stats].sort((a, b) => {
      if (a[key] < b[key]) return direction === 'asc' ? -1 : 1;
      if (a[key] > b[key]) return direction === 'asc' ? 1 : -1;
      return 0;
    });

    setStats(sortedStats);
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Sıralama Tablosu</h1>
      <Card>
        <CardHeader>
          <CardTitle>Oyuncu İstatistikleri</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Oyuncu</TableHead>
                <TableHead>
                  <Button
                    variant="ghost"
                    className="hover:bg-transparent"
                    onClick={() => handleSort('kills')}
                  >
                    Öldürme
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead>
                  <Button
                    variant="ghost"
                    className="hover:bg-transparent"
                    onClick={() => handleSort('deaths')}
                  >
                    Ölüm
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead>
                  <Button
                    variant="ghost"
                    className="hover:bg-transparent"
                    onClick={() => handleSort('assists')}
                  >
                    Asist
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead>
                  <Button
                    variant="ghost"
                    className="hover:bg-transparent"
                    onClick={() => handleSort('kda')}
                  >
                    KDA
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead>
                  <Button
                    variant="ghost"
                    className="hover:bg-transparent"
                    onClick={() => handleSort('winRate')}
                  >
                    Kazanma Oranı
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead>
                  <Button
                    variant="ghost"
                    className="hover:bg-transparent"
                    onClick={() => handleSort('matchesPlayed')}
                  >
                    Oynanan Maç
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stats.map((player) => (
                <TableRow key={player.id}>
                  <TableCell>{player.playerName}</TableCell>
                  <TableCell>{player.kills}</TableCell>
                  <TableCell>{player.deaths}</TableCell>
                  <TableCell>{player.assists}</TableCell>
                  <TableCell>{player.kda.toFixed(2)}</TableCell>
                  <TableCell>{(player.winRate * 100).toFixed(1)}%</TableCell>
                  <TableCell>{player.matchesPlayed}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
} 