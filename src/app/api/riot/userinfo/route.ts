import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../../../lib/auth';
import { getValorantProfile, getValorantMMR } from '../../../../lib/riot-api';
import { User } from '../../../../../backend/models/User';
import connectDB from '../../../../lib/mongodb';

export async function GET(request: NextRequest) {
  try {
    // Check authentication
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Check if user has Riot account
    if (!session.user.riotId || !session.user.puuid) {
      return NextResponse.json(
        { error: 'Riot account not linked' },
        { status: 400 }
      );
    }

    await connectDB();

    // Get user from database
    const user = await User.findById(session.user.id);
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Get Valorant profile data
    const [profile, mmr] = await Promise.all([
      getValorantProfile(user.riotPuuid, user.riotRegion),
      getValorantMMR(user.riotPuuid, user.riotRegion)
    ]);

    // Update user profile with latest data
    user.profile = {
      ...user.profile,
      avatar: profile.card?.large || user.profile?.avatar,
      level: profile.accountLevel,
      rank: mmr?.currenttierpatched || user.profile?.rank,
      tier: mmr?.currenttier || user.profile?.tier,
    };

    await user.save();

    return NextResponse.json({
      success: true,
      data: {
        profile,
        mmr,
        user: {
          id: user._id,
          email: user.email,
          name: user.name,
          riotId: user.riotId,
          puuid: user.riotPuuid,
          region: user.riotRegion,
          authMethod: user.authMethod,
          profile: user.profile,
          lastLogin: user.lastLogin,
        }
      }
    });

  } catch (error) {
    console.error('Riot userinfo error:', error);
    
    if (error instanceof Error) {
      if (error.message.includes('Rate limit')) {
        return NextResponse.json(
          { error: 'Rate limit exceeded. Please try again later.' },
          { status: 429 }
        );
      }
      if (error.message.includes('Invalid API key')) {
        return NextResponse.json(
          { error: 'API configuration error' },
          { status: 500 }
        );
      }
    }

    return NextResponse.json(
      { error: 'Failed to fetch user information' },
      { status: 500 }
    );
  }
} 