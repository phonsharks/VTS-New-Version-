import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcrypt";
import { User } from "../../backend/models/User";
import connectDB from "./mongodb";
import { 
  generateRiotAuthUrl, 
  exchangeCodeForTokens, 
  getRiotUserInfo,
  validateRiotIdToken,
  type RiotTokens,
  type RiotUserInfo
} from "./riot-auth";

// Custom Riot Provider
const RiotProvider = {
  id: "riot",
  name: "Riot Games",
  type: "oauth",
  wellKnown: null,
  authorization: {
    url: "https://auth.riotgames.com/authorize",
    params: {
      scope: "openid",
      response_type: "code",
    },
  },
  token: "https://auth.riotgames.com/token",
  userinfo: "https://auth.riotgames.com/userinfo",
  clientId: process.env.RIOT_CLIENT_ID,
  clientSecret: process.env.RIOT_CLIENT_SECRET,
  profile(profile: RiotUserInfo) {
    return {
      id: profile.sub,
      name: profile.name || profile.sub,
      email: profile.email,
      image: profile.picture,
      riotId: profile.sub,
      puuid: profile.puuid,
      region: profile.region,
    };
  },
};

export const authOptions: NextAuthOptions = {
  providers: [
    // Riot OAuth2 Provider
    {
      id: "riot",
      name: "Riot Games",
      type: "oauth",
      authorization: {
        url: "https://auth.riotgames.com/authorize",
        params: {
          scope: "openid",
          response_type: "code",
        },
      },
      token: "https://auth.riotgames.com/token",
      userinfo: "https://auth.riotgames.com/userinfo",
      clientId: process.env.RIOT_CLIENT_ID,
      clientSecret: process.env.RIOT_CLIENT_SECRET,
      profile(profile: RiotUserInfo) {
        return {
          id: profile.sub,
          name: profile.name || profile.sub,
          email: profile.email,
          image: profile.picture,
          riotId: profile.sub,
          puuid: profile.puuid,
          region: profile.region,
        };
      },
    },
    // Existing Credentials Provider
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Email ve şifre gerekli');
        }

        await connectDB();
        
        const user = await User.findOne({ email: credentials.email });

        if (!user) {
          throw new Error('Kullanıcı bulunamadı');
        }

        const passwordMatch = await bcrypt.compare(credentials.password, user.password);

        if (!passwordMatch) {
          throw new Error('Hatalı şifre');
        }

        return {
          id: user._id.toString(),
          email: user.email,
          name: user.name
        };
      }
    })
  ],
  session: {
    strategy: "jwt"
  },
  pages: {
    signIn: "/sign-in",
  },
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider === "riot") {
        try {
          await connectDB();
          
          // Check if user exists with Riot ID
          let dbUser = await User.findOne({ riotId: user.riotId });
          
          if (!dbUser) {
            // Check if user exists with email (for linking accounts)
            if (user.email) {
              dbUser = await User.findOne({ email: user.email });
            }
            
            if (dbUser) {
              // Link existing account with Riot
              dbUser.riotId = user.riotId;
              dbUser.riotPuuid = user.puuid;
              dbUser.riotRegion = user.region;
              dbUser.authMethod = 'hybrid';
              await dbUser.save();
            } else {
              // Create new user with Riot account
              dbUser = await User.create({
                email: user.email || `${user.riotId}@riot.local`,
                name: user.name,
                riotId: user.riotId,
                riotPuuid: user.puuid,
                riotRegion: user.region,
                authMethod: 'riot',
                profile: {
                  avatar: user.image,
                }
              });
            }
          }
          
          // Update last login
          await dbUser.updateLastLogin();
          
          return true;
        } catch (error) {
          console.error('Riot sign in error:', error);
          return false;
        }
      }
      
      return true;
    },
    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id;
        
        // Add Riot-specific data to token
        if (account?.provider === "riot") {
          token.riotId = user.riotId;
          token.puuid = user.puuid;
          token.region = user.region;
          token.provider = "riot";
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        
        // Add Riot data to session
        if (token.provider === "riot") {
          session.user.riotId = token.riotId as string;
          session.user.puuid = token.puuid as string;
          session.user.region = token.region as string;
          session.user.provider = "riot";
        }
      }
      return session;
    }
  }
}; 