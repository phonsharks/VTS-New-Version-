import { NextResponse } from 'next/server';

const agents = [
  {
    id: "jett",
    name: "Jett",
    role: "Duelist",
    abilities: [
      {
        name: "Updraft",
        description: "Anında yukarı doğru yükselir.",
        type: "Basic"
      },
      {
        name: "Tailwind",
        description: "Hareket yönünde hızlıca ilerler.",
        type: "Signature"
      },
      {
        name: "Cloudburst",
        description: "Duman bombası fırlatır.",
        type: "Basic"
      },
      {
        name: "Blade Storm",
        description: "Hassas bıçaklar kuşanır.",
        type: "Ultimate"
      }
    ],
    pickRate: 65,
    winRate: 52,
    totalMatches: 1500
  },
  {
    id: "raze",
    name: "Raze",
    role: "Duelist",
    abilities: [
      {
        name: "Blast Pack",
        description: "Patlayıcı paket fırlatır.",
        type: "Basic"
      },
      {
        name: "Paint Shells",
        description: "El bombası fırlatır.",
        type: "Signature"
      },
      {
        name: "Boom Bot",
        description: "Patlayıcı robot gönderir.",
        type: "Basic"
      },
      {
        name: "Showstopper",
        description: "Roket fırlatıcı kuşanır.",
        type: "Ultimate"
      }
    ],
    pickRate: 45,
    winRate: 49,
    totalMatches: 1200
  },
  {
    id: "sage",
    name: "Sage",
    role: "Sentinel",
    abilities: [
      {
        name: "Slow Orb",
        description: "Yavaşlatıcı orb fırlatır.",
        type: "Basic"
      },
      {
        name: "Healing Orb",
        description: "Dost birimleri iyileştirir.",
        type: "Signature"
      },
      {
        name: "Barrier Orb",
        description: "Buz duvarı oluşturur.",
        type: "Basic"
      },
      {
        name: "Resurrection",
        description: "Ölen takım arkadaşını diriltir.",
        type: "Ultimate"
      }
    ],
    pickRate: 75,
    winRate: 55,
    totalMatches: 2000
  }
];

export async function GET() {
  try {
    return NextResponse.json(agents);
  } catch (error) {
    console.error('Ajan verileri alınırken hata oluştu:', error);
    return NextResponse.json(
      { error: 'Sunucu hatası' },
      { status: 500 }
    );
  }
} 