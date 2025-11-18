// Riot Games API Wrapper
// Valorant API endpoints and utilities

export interface ValorantPlayer {
  puuid: string;
  gameName: string;
  tagLine: string;
  region: string;
}

export interface ValorantProfile {
  puuid: string;
  gameName: string;
  tagLine: string;
  region: string;
  accountLevel: number;
  card: {
    small: string;
    large: string;
    wide: string;
  };
  lastUpdate: string;
}

export interface ValorantMatch {
  matchInfo: {
    matchId: string;
    mapId: string;
    gamePodId: string;
    gameMode: string;
    gameName: string;
    gameVersion: string;
    gameStartTime: number;
    gameLengthMillis: number;
    queueId: string;
    isCompleted: boolean;
    customGameName: string;
    seasonId: string;
    matchmakingData: {
      queueId: string;
      isRanked: boolean;
    };
  };
  players: ValorantMatchPlayer[];
  teams: ValorantMatchTeam[];
  roundResults: ValorantRoundResult[];
}

export interface ValorantMatchPlayer {
  puuid: string;
  gameName: string;
  tagLine: string;
  teamId: string;
  partyId: string;
  characterId: string;
  playerCard: string;
  playerTitle: string;
  accountLevel: number;
  competitiveTier: number;
  stats: {
    score: number;
    roundsPlayed: number;
    kills: number;
    deaths: number;
    assists: number;
    playtimeMillis: number;
    abilityCasts: {
      grenadeCasts: number;
      ability1Casts: number;
      ability2Casts: number;
      ultimateCasts: number;
    };
  };
}

export interface ValorantMatchTeam {
  teamId: string;
  won: boolean;
  roundsPlayed: number;
  roundsWon: number;
  numPoints: number;
}

export interface ValorantRoundResult {
  roundNum: number;
  roundResult: string;
  roundCeremony: string;
  winningTeam: string;
  bombPlanter: string;
  bombDefuser: string;
  plantRoundTime: number;
  plantPlayerLocations: any[];
  plantLocation: {
    x: number;
    y: number;
  };
  site: string;
  defuseRoundTime: number;
  defusePlayerLocations: any[];
  defuseLocation: {
    x: number;
    y: number;
  };
  playerStats: any[];
  roundResultCode: string;
}

// Riot API Configuration
const RIOT_API_CONFIG = {
  regions: {
    na: 'americas',
    eu: 'europe',
    ap: 'asia-pacific',
    kr: 'asia',
    br: 'americas',
    latam: 'americas'
  },
  baseUrls: {
    valorant: 'https://{region}.api.riotgames.com/val',
    account: 'https://{region}.api.riotgames.com/riot/account/v1',
    summoner: 'https://{region}.api.riotgames.com/lol/summoner/v4'
  }
};

// Get Riot API key from environment
function getRiotApiKey(): string {
  const apiKey = process.env.RIOT_API_KEY;
  if (!apiKey) {
    throw new Error('RIOT_API_KEY environment variable is required');
  }
  return apiKey;
}

// Get region-specific base URL
function getRegionUrl(region: string, service: 'valorant' | 'account' | 'summoner'): string {
  const baseUrl = RIOT_API_CONFIG.baseUrls[service];
  const regionMapping = RIOT_API_CONFIG.regions[region as keyof typeof RIOT_API_CONFIG.regions] || region;
  return baseUrl.replace('{region}', regionMapping);
}

// Generic Riot API request function
async function riotApiRequest<T>(url: string, apiKey?: string): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (apiKey) {
    headers['X-Riot-Token'] = apiKey;
  }

  const response = await fetch(url, { headers });

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error('Rate limit exceeded');
    }
    if (response.status === 403) {
      throw new Error('Invalid API key');
    }
    throw new Error(`Riot API error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

// Valorant API Functions

// Get player account info by Riot ID
export async function getValorantAccount(gameName: string, tagLine: string, region: string = 'na'): Promise<ValorantPlayer> {
  const url = `${getRegionUrl(region, 'account')}/accounts/by-riot-id/${gameName}/${tagLine}`;
  return riotApiRequest<ValorantPlayer>(url, getRiotApiKey());
}

// Get player profile by PUUID
export async function getValorantProfile(puuid: string, region: string = 'na'): Promise<ValorantProfile> {
  const url = `${getRegionUrl(region, 'valorant')}/player/v2/by-puuid/${puuid}`;
  return riotApiRequest<ValorantProfile>(url, getRiotApiKey());
}

// Get player match history
export async function getValorantMatchHistory(puuid: string, region: string = 'na', startIndex: number = 0, endIndex: number = 20): Promise<{ history: string[] }> {
  const url = `${getRegionUrl(region, 'valorant')}/match/v1/recent-matches/by-queue/competitive?startIndex=${startIndex}&endIndex=${endIndex}`;
  return riotApiRequest<{ history: string[] }>(url, getRiotApiKey());
}

// Get match details by match ID
export async function getValorantMatch(matchId: string, region: string = 'na'): Promise<ValorantMatch> {
  const url = `${getRegionUrl(region, 'valorant')}/match/v1/matches/${matchId}`;
  return riotApiRequest<ValorantMatch>(url, getRiotApiKey());
}

// Get player MMR (rank) information
export async function getValorantMMR(puuid: string, region: string = 'na'): Promise<any> {
  const url = `${getRegionUrl(region, 'valorant')}/mmr/v1/by-puuid/${puuid}`;
  return riotApiRequest(url, getRiotApiKey());
}

// Get player loadout (agents, skins, etc.)
export async function getValorantLoadout(puuid: string, region: string = 'na'): Promise<any> {
  const url = `${getRegionUrl(region, 'valorant')}/personalization/v2/players/${puuid}/loadout`;
  return riotApiRequest(url, getRiotApiKey());
}

// Get player store
export async function getValorantStore(puuid: string, region: string = 'na'): Promise<any> {
  const url = `${getRegionUrl(region, 'valorant')}/store/v2/offers/by-puuid/${puuid}`;
  return riotApiRequest(url, getRiotApiKey());
}

// Get player wallet
export async function getValorantWallet(puuid: string, region: string = 'na'): Promise<any> {
  const url = `${getRegionUrl(region, 'valorant')}/store/v1/wallet/${puuid}`;
  return riotApiRequest(url, getRiotApiKey());
}

// Get player progression
export async function getValorantProgression(puuid: string, region: string = 'na'): Promise<any> {
  const url = `${getRegionUrl(region, 'valorant')}/account/xp/v1/players/${puuid}`;
  return riotApiRequest(url, getRiotApiKey());
}

// Utility Functions

// Parse Riot ID (gameName#tagLine)
export function parseRiotId(riotId: string): { gameName: string; tagLine: string } | null {
  const parts = riotId.split('#');
  if (parts.length !== 2) return null;
  
  return {
    gameName: parts[0],
    tagLine: parts[1]
  };
}

// Format Riot ID
export function formatRiotId(gameName: string, tagLine: string): string {
  return `${gameName}#${tagLine}`;
}

// Get region from PUUID (first 2 characters)
export function getRegionFromPuuid(puuid: string): string {
  const regionMap: Record<string, string> = {
    'na': 'na',
    'eu': 'eu',
    'ap': 'ap',
    'kr': 'kr',
    'br': 'br',
    'la': 'latam'
  };
  
  const prefix = puuid.substring(0, 2);
  return regionMap[prefix] || 'na';
}

// Rate limiting helper
export class RiotApiRateLimiter {
  private requests: number[] = [];
  private maxRequests: number;
  private timeWindow: number;

  constructor(maxRequests: number = 100, timeWindow: number = 120000) {
    this.maxRequests = maxRequests;
    this.timeWindow = timeWindow;
  }

  async checkRateLimit(): Promise<boolean> {
    const now = Date.now();
    this.requests = this.requests.filter(time => now - time < this.timeWindow);
    
    if (this.requests.length >= this.maxRequests) {
      return false;
    }
    
    this.requests.push(now);
    return true;
  }

  getRemainingRequests(): number {
    const now = Date.now();
    this.requests = this.requests.filter(time => now - time < this.timeWindow);
    return Math.max(0, this.maxRequests - this.requests.length);
  }
} 