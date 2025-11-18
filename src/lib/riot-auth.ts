// Riot OAuth2 Configuration
export const RIOT_CONFIG = {
  clientId: process.env.RIOT_CLIENT_ID || '',
  clientSecret: process.env.RIOT_CLIENT_SECRET || '',
  redirectUri: process.env.RIOT_REDIRECT_URI || 'http://localhost:3000/api/auth/callback/riot',
  authorizationUrl: 'https://auth.riotgames.com/authorize',
  tokenUrl: 'https://auth.riotgames.com/token',
  userInfoUrl: 'https://auth.riotgames.com/userinfo',
  jwksUrl: 'https://auth.riotgames.com/jwks.json',
  scope: 'openid'
};

// Riot OAuth2 Token Interface
export interface RiotTokens {
  access_token: string;
  refresh_token: string;
  id_token: string;
  token_type: string;
  expires_in: number;
}

// Riot User Info Interface
export interface RiotUserInfo {
  sub: string; // Riot ID
  email?: string;
  email_verified?: boolean;
  name?: string;
  picture?: string;
  region?: string;
  puuid?: string;
}

// Generate Riot OAuth2 Authorization URL
export function generateRiotAuthUrl(state?: string): string {
  const params = new URLSearchParams({
    client_id: RIOT_CONFIG.clientId,
    redirect_uri: RIOT_CONFIG.redirectUri,
    response_type: 'code',
    scope: RIOT_CONFIG.scope,
    ...(state && { state })
  });

  return `${RIOT_CONFIG.authorizationUrl}?${params.toString()}`;
}

// Exchange authorization code for tokens
export async function exchangeCodeForTokens(code: string): Promise<RiotTokens> {
  const response = await fetch(RIOT_CONFIG.tokenUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      client_id: RIOT_CONFIG.clientId,
      client_secret: RIOT_CONFIG.clientSecret,
      code,
      redirect_uri: RIOT_CONFIG.redirectUri,
    }),
  });

  if (!response.ok) {
    throw new Error(`Token exchange failed: ${response.statusText}`);
  }

  return response.json();
}

// Get user info from Riot
export async function getRiotUserInfo(accessToken: string): Promise<RiotUserInfo> {
  const response = await fetch(RIOT_CONFIG.userInfoUrl, {
    headers: {
      'Authorization': `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to get user info: ${response.statusText}`);
  }

  return response.json();
}

// Refresh access token
export async function refreshRiotToken(refreshToken: string): Promise<RiotTokens> {
  const response = await fetch(RIOT_CONFIG.tokenUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      client_id: RIOT_CONFIG.clientId,
      client_secret: RIOT_CONFIG.clientSecret,
      refresh_token: refreshToken,
    }),
  });

  if (!response.ok) {
    throw new Error(`Token refresh failed: ${response.statusText}`);
  }

  return response.json();
}

// Validate Riot ID Token (basic validation)
export function validateRiotIdToken(idToken: string): boolean {
  try {
    // Basic JWT structure validation
    const parts = idToken.split('.');
    if (parts.length !== 3) {
      return false;
    }

    // Decode payload (base64url decode)
    const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString());
    
    // Check if token is not expired
    const now = Math.floor(Date.now() / 1000);
    if (payload.exp && payload.exp < now) {
      return false;
    }

    // Check issuer
    if (payload.iss && !payload.iss.includes('riotgames.com')) {
      return false;
    }

    return true;
  } catch (error) {
    console.error('ID token validation error:', error);
    return false;
  }
} 