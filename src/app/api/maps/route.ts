import { NextResponse } from 'next/server';

const maps = [
  {
    id: "ascent",
    name: "Ascent",
    location: "İtalya",
    stats: {
      attackWinRate: 48,
      defenseWinRate: 52,
      playRate: 35,
      averageMatchDuration: "38:45"
    },
    topAgents: [
      {
        name: "Sova",
        pickRate: 68,
        winRate: 53
      },
      {
        name: "Omen",
        pickRate: 62,
        winRate: 51
      },
      {
        name: "Killjoy",
        pickRate: 45,
        winRate: 54
      }
    ],
    siteStats: {
      a: {
        attackWinRate: 46,
        defenseWinRate: 54,
        plantRate: 42
      },
      b: {
        attackWinRate: 51,
        defenseWinRate: 49,
        plantRate: 58
      }
    },
    totalMatches: 25000
  },
  {
    id: "bind",
    name: "Bind",
    location: "Fas",
    stats: {
      attackWinRate: 47,
      defenseWinRate: 53,
      playRate: 30,
      averageMatchDuration: "37:20"
    },
    topAgents: [
      {
        name: "Viper",
        pickRate: 72,
        winRate: 55
      },
      {
        name: "Raze",
        pickRate: 65,
        winRate: 52
      },
      {
        name: "Cypher",
        pickRate: 48,
        winRate: 53
      }
    ],
    siteStats: {
      a: {
        attackWinRate: 48,
        defenseWinRate: 52,
        plantRate: 45
      },
      b: {
        attackWinRate: 49,
        defenseWinRate: 51,
        plantRate: 55
      }
    },
    totalMatches: 22000
  },
  {
    id: "haven",
    name: "Haven",
    location: "Bhutan",
    stats: {
      attackWinRate: 51,
      defenseWinRate: 49,
      playRate: 28,
      averageMatchDuration: "39:15"
    },
    topAgents: [
      {
        name: "Breach",
        pickRate: 58,
        winRate: 54
      },
      {
        name: "Sage",
        pickRate: 75,
        winRate: 52
      },
      {
        name: "Omen",
        pickRate: 62,
        winRate: 50
      }
    ],
    siteStats: {
      a: {
        attackWinRate: 52,
        defenseWinRate: 48,
        plantRate: 35
      },
      b: {
        attackWinRate: 50,
        defenseWinRate: 50,
        plantRate: 30
      },
      c: {
        attackWinRate: 49,
        defenseWinRate: 51,
        plantRate: 35
      }
    },
    totalMatches: 20000
  }
];

export async function GET() {
  try {
    return NextResponse.json(maps);
  } catch (error) {
    console.error('Harita verileri alınırken hata oluştu:', error);
    return NextResponse.json(
      { error: 'Sunucu hatası' },
      { status: 500 }
    );
  }
} 