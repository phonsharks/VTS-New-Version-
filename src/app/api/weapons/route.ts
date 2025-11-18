import { NextResponse } from 'next/server';

const weapons = [
  {
    id: "vandal",
    name: "Vandal",
    type: "Tüfek",
    price: 2900,
    stats: {
      damage: {
        head: 160,
        body: 40,
        leg: 34
      },
      fireRate: 9.75,
      magazineSize: 25,
      reloadTime: 2.5,
      wallPenetration: "Orta",
      zoomMultiplier: 1.25
    },
    performance: {
      pickRate: 42,
      winRate: 51,
      headshotPercentage: 28,
      averageDamagePerRound: 152,
      killsPerMatch: 16.8
    },
    popularWith: [
      {
        agent: "Jett",
        pickRate: 65,
        winRate: 53
      },
      {
        agent: "Reyna",
        pickRate: 58,
        winRate: 52
      },
      {
        agent: "Raze",
        pickRate: 45,
        winRate: 50
      }
    ],
    totalMatches: 35000
  },
  {
    id: "phantom",
    name: "Phantom",
    type: "Tüfek",
    price: 2900,
    stats: {
      damage: {
        head: 140,
        body: 35,
        leg: 30
      },
      fireRate: 11,
      magazineSize: 30,
      reloadTime: 2.5,
      wallPenetration: "Orta",
      zoomMultiplier: 1.25
    },
    performance: {
      pickRate: 38,
      winRate: 49,
      headshotPercentage: 25,
      averageDamagePerRound: 145,
      killsPerMatch: 15.9
    },
    popularWith: [
      {
        agent: "Omen",
        pickRate: 62,
        winRate: 51
      },
      {
        agent: "Viper",
        pickRate: 55,
        winRate: 50
      },
      {
        agent: "Cypher",
        pickRate: 48,
        winRate: 49
      }
    ],
    totalMatches: 32000
  },
  {
    id: "operator",
    name: "Operator",
    type: "Keskin Nişancı",
    price: 4700,
    stats: {
      damage: {
        head: 255,
        body: 150,
        leg: 127
      },
      fireRate: 0.6,
      magazineSize: 5,
      reloadTime: 3.7,
      wallPenetration: "Yüksek",
      zoomMultiplier: 2.5
    },
    performance: {
      pickRate: 15,
      winRate: 54,
      headshotPercentage: 12,
      averageDamagePerRound: 185,
      killsPerMatch: 12.5
    },
    popularWith: [
      {
        agent: "Jett",
        pickRate: 75,
        winRate: 56
      },
      {
        agent: "Chamber",
        pickRate: 68,
        winRate: 55
      },
      {
        agent: "Sova",
        pickRate: 35,
        winRate: 52
      }
    ],
    totalMatches: 28000
  }
];

export async function GET() {
  try {
    return NextResponse.json(weapons);
  } catch (error) {
    console.error('Silah verileri alınırken hata oluştu:', error);
    return NextResponse.json(
      { error: 'Sunucu hatası' },
      { status: 500 }
    );
  }
} 