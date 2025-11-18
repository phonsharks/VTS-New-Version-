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
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line, Bar, Pie } from 'react-chartjs-2';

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

// Chart.js kayıt işlemi
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const Page = () => {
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
        
        // API'dan gelen veriyi PlayerStats interface'ine uygun hale getirme
        const transformedData: PlayerStats[] = data.map((user: any) => ({
          id: user.id.toString(),
          playerName: user.name,
          kills: Math.floor(Math.random() * 100), // Örnek veri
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
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>KDA Oranları</CardTitle>
          </CardHeader>
          <CardContent>
            <Bar
              data={{
                labels: stats.map(player => player.playerName),
                datasets: [{
                  label: 'KDA',
                  data: stats.map(player => player.kda),
                  backgroundColor: 'rgba(75, 192, 192, 0.6)',
                }],
              }}
              options={{
                responsive: true,
                plugins: {
                  legend: {
                    position: 'top' as const,
                  },
                },
              }}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Kazanma Oranları</CardTitle>
          </CardHeader>
          <CardContent>
            <Pie
              data={{
                labels: stats.map(player => player.playerName),
                datasets: [{
                  data: stats.map(player => player.winRate * 100),
                  backgroundColor: [
                    'rgba(255, 99, 132, 0.6)',
                    'rgba(54, 162, 235, 0.6)',
                    'rgba(255, 206, 86, 0.6)',
                    'rgba(75, 192, 192, 0.6)',
                    'rgba(153, 102, 255, 0.6)',
                  ],
                }],
              }}
            />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Öldürme/Ölüm/Asist İstatistikleri</CardTitle>
        </CardHeader>
        <CardContent>
          <Line
            data={{
              labels: stats.map(player => player.playerName),
              datasets: [
                {
                  label: 'Öldürme',
                  data: stats.map(player => player.kills),
                  borderColor: 'rgb(255, 99, 132)',
                  backgroundColor: 'rgba(255, 99, 132, 0.5)',
                },
                {
                  label: 'Ölüm',
                  data: stats.map(player => player.deaths),
                  borderColor: 'rgb(53, 162, 235)',
                  backgroundColor: 'rgba(53, 162, 235, 0.5)',
                },
                {
                  label: 'Asist',
                  data: stats.map(player => player.assists),
                  borderColor: 'rgb(75, 192, 192)',
                  backgroundColor: 'rgba(75, 192, 192, 0.5)',
                },
              ],
            }}
            options={{
              responsive: true,
              plugins: {
                legend: {
                  position: 'top' as const,
                },
              },
            }}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Oyuncu İstatistikleri Tablosu</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Oyuncu</TableHead>
                <TableHead>
                  <Button
                    
                    className="hover:bg-transparent"
                    onClick={() => handleSort('kills')}
                  >
                    Öldürme
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead>
                  <Button
                    
                    className="hover:bg-transparent"
                    onClick={() => handleSort('deaths')}
                  >
                    Ölüm
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead>
                  <Button
                    
                    className="hover:bg-transparent"
                    onClick={() => handleSort('assists')}
                  >
                    Asist
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead>
                  <Button
                    
                    className="hover:bg-transparent"
                    onClick={() => handleSort('kda')}
                  >
                    KDA
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead>
                  <Button
                    
                    className="hover:bg-transparent"
                    onClick={() => handleSort('winRate')}
                  >
                    Kazanma Oranı
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead>
                  <Button
                    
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
};

export default Page;