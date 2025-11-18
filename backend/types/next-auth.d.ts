import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      email?: string | null;
      name?: string | null;
      image?: string | null;
      // Riot-specific fields
      riotId?: string;
      puuid?: string;
      region?: string;
      provider?: string;
    }
  }

  interface User {
    id: string;
    email?: string | null;
    name?: string | null;
    image?: string | null;
    // Riot-specific fields
    riotId?: string;
    puuid?: string;
    region?: string;
    provider?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    // Riot-specific fields
    riotId?: string;
    puuid?: string;
    region?: string;
    provider?: string;
  }
} 