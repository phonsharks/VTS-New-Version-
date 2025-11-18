import { NextResponse, NextRequest } from 'next/server';

const maps = ["Ascent", "Bind", "Haven", "Split", "Icebox", "Breeze", "Pearl", "Lotus"];
const modes = ["Competitive", "Unrated", "Spike Rush", "Deathmatch"];
const agents = ["Jett", "Raze", "Breach", "Omen", "Brimstone", "Phoenix", "Sage", "Sova", "Viper", "Cypher"];

function generateMatch(id: number) {
  return {
    id,
    map: maps[Math.floor(Math.random() * maps.length)],
    mode: modes[Math.floor(Math.random() * modes.length)],
    score: `${Math.floor(Math.random() * 13)}-${Math.floor(Math.random() * 13)}`,
    agent: agents[Math.floor(Math.random() * agents.length)],
    kda: `${Math.floor(Math.random() * 30)}/${Math.floor(Math.random() * 20)}/${Math.floor(Math.random() * 15)}`,
    result: Math.random() > 0.5 ? "win" : "loss",
    date: new Date(Date.now() - Math.floor(Math.random() * 10) * 24 * 60 * 60 * 1000).toLocaleDateString(),
    duration: `${Math.floor(Math.random() * 30) + 15}:${Math.floor(Math.random() * 60).toString().padStart(2, "0")}`,
  };
}

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');

    const matches = Array.from({ length: limit }, (_, index) =>
      generateMatch((page - 1) * limit + index + 1)
    );

    return NextResponse.json(matches);
  } catch (error) {
    console.error('Maç verileri alınırken hata oluştu:', error);
    return NextResponse.json(
      { error: 'Sunucu hatası' },
      { status: 500 }
    );
  }
} 