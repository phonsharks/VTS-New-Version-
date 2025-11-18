'use client'

import { useState, useEffect } from 'react'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Loader2 } from "lucide-react"

interface Comment {
    postId: number
    id: number
    name: string
    email: string
    body: string
}

interface Player {
    id: string
    name: string
    country: string
    rank: string
    stats: {
        headshot: number
        kd: number
        winRate: number
        accuracy: number
    }
}

// API'den gelen yorum verilerini oyuncu verilerine dönüştüren yardımcı fonksiyon
const transformCommentToPlayer = (comment: Comment): Player => {
    // Rastgele ülke seçimi için
    const countries = ['Türkiye', 'Almanya', 'Fransa', 'İspanya', 'İtalya', 'İngiltere']
    const ranks = ['Demir', 'Bronz', 'Gümüş', 'Altın', 'Platin', 'Elmas', 'Ölümsüzlük', 'Radiant']
    
    return {
        id: comment.id.toString(),
        name: comment.name.split(' ')[0], // İlk kelimeyi kullanıcı adı olarak al
        country: countries[Math.floor(Math.random() * countries.length)],
        rank: ranks[Math.floor(Math.random() * ranks.length)],
        stats: {
            headshot: Math.floor(Math.random() * 50) + 20, // 20-70 arası
            kd: Number((Math.random() * 2 + 0.5).toFixed(2)), // 0.5-2.5 arası
            winRate: Math.floor(Math.random() * 40) + 40, // 40-80 arası
            accuracy: Math.floor(Math.random() * 30) + 40 // 40-70 arası
        }
    }
}

const Page = () => {
    const [players, setPlayers] = useState<Player[]>([])
    const [loading, setLoading] = useState(true)
    const [selectedCountry, setSelectedCountry] = useState<string>('all')
    const [sortBy, setSortBy] = useState<string>('kd')
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/comments')
                const comments: Comment[] = await response.json()
                
                // İlk 20 yorumu al ve oyuncu verilerine dönüştür
                const transformedPlayers = comments
                    .slice(0, 20)
                    .map(transformCommentToPlayer)
                
                setPlayers(transformedPlayers)
                setLoading(false)
            } catch (err) {
                setError('Veri yüklenirken bir hata oluştu.')
                setLoading(false)
            }
        }

        fetchData()
    }, [])

    const filteredPlayers = players
        .filter(player => selectedCountry === 'all' || player.country === selectedCountry)
        .sort((a, b) => {
        switch (sortBy) {
            case 'kd':
                return b.stats.kd - a.stats.kd
            case 'headshot':
                return b.stats.headshot - a.stats.headshot
            case 'winRate':
                return b.stats.winRate - a.stats.winRate
            case 'accuracy':
                return b.stats.accuracy - a.stats.accuracy
            default:
                return 0
        }
    })

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <Loader2 className="w-8 h-8 animate-spin" />
            </div>
        )
    }

    if (error) {
        return (
            <div className="p-8 text-red-500">
                {error}
            </div>
        )
    }

    const uniqueCountries = Array.from(new Set(players.map(p => p.country)))

    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-6">Valorant Oyuncu Sıralamaları</h1>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-6 bg-gray-50 p-4 rounded-lg">
                <div className="flex-1 max-w-xs">
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                        Ülke Filtresi
                    </label>
                    <Select onValueChange={setSelectedCountry} defaultValue="all">
                        <SelectTrigger className="w-full bg-white border-gray-200 hover:bg-gray-50 transition-colors">
                            <SelectValue placeholder="Ülke Seçin" />
                        </SelectTrigger>
                        <SelectContent className="bg-white">
                            <SelectItem value="all" className="hover:bg-gray-100">Tüm Ülkeler</SelectItem>
                            {uniqueCountries.map(country => (
                                <SelectItem 
                                    key={country} 
                                    value={country}
                                    className="hover:bg-gray-100"
                                >
                                    {country}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
            </div>
            
                <div className="flex-1 max-w-xs">
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                        Sıralama Kriteri
                    </label>
                    <Select onValueChange={setSortBy} defaultValue="kd">
                        <SelectTrigger className="w-full bg-white border-gray-200 hover:bg-gray-50 transition-colors">
                            <SelectValue placeholder="Sıralama Kriteri" />
                        </SelectTrigger>
                        <SelectContent className="bg-white">
                            <SelectItem value="kd" className="hover:bg-gray-100">K/D Oranı</SelectItem>
                            <SelectItem value="headshot" className="hover:bg-gray-100">Headshot Oranı</SelectItem>
                            <SelectItem value="winRate" className="hover:bg-gray-100">Kazanma Oranı</SelectItem>
                            <SelectItem value="accuracy" className="hover:bg-gray-100">İsabet Oranı</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="rounded-lg border bg-white shadow-sm">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-gray-50">
                            <TableHead className="font-semibold text-gray-900">Sıra</TableHead>
                            <TableHead className="font-semibold text-gray-900">Oyuncu</TableHead>
                            <TableHead className="font-semibold text-gray-900">Ülke</TableHead>
                            <TableHead className="font-semibold text-gray-900">Rank</TableHead>
                            <TableHead className="font-semibold text-gray-900">Headshot %</TableHead>
                            <TableHead className="font-semibold text-gray-900">K/D</TableHead>
                            <TableHead className="font-semibold text-gray-900">Kazanma %</TableHead>
                            <TableHead className="font-semibold text-gray-900">İsabet %</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredPlayers.map((player, index) => (
                            <TableRow 
                                key={player.id}
                                className="hover:bg-gray-50 transition-colors"
                            >
                                <TableCell className="font-medium">{index + 1}</TableCell>
                                <TableCell className="font-medium text-blue-600">{player.name}</TableCell>
                                <TableCell>{player.country}</TableCell>
                                <TableCell>
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                        {player.rank}
                                    </span>
                                </TableCell>
                                <TableCell>{player.stats.headshot}%</TableCell>
                                <TableCell>{player.stats.kd}</TableCell>
                                <TableCell>{player.stats.winRate}%</TableCell>
                                <TableCell>{player.stats.accuracy}%</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}

export default Page