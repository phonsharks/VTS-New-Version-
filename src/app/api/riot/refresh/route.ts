import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../../../lib/auth';
import { refreshRiotToken } from '../../../../lib/riot-auth';
import { User } from '../../../../../backend/models/User';
import connectDB from '../../../../lib/mongodb';

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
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

    // Check if user has Riot tokens
    if (!user.riotTokens?.refreshToken) {
      return NextResponse.json(
        { error: 'No refresh token available' },
        { status: 400 }
      );
    }

    // Check if token is expired
    if (!user.isRiotTokenExpired()) {
      return NextResponse.json(
        { error: 'Token is still valid' },
        { status: 400 }
      );
    }

    // Refresh the token
    const newTokens = await refreshRiotToken(user.riotTokens.refreshToken);

    // Update user tokens
    user.riotTokens = {
      accessToken: newTokens.access_token,
      refreshToken: newTokens.refresh_token || user.riotTokens.refreshToken, // Keep old refresh token if new one not provided
      idToken: newTokens.id_token,
      expiresAt: new Date(Date.now() + newTokens.expires_in * 1000),
    };

    await user.save();

    return NextResponse.json({
      success: true,
      message: 'Tokens refreshed successfully',
      data: {
        expiresAt: user.riotTokens.expiresAt,
        isExpired: user.isRiotTokenExpired(),
      }
    });

  } catch (error) {
    console.error('Token refresh error:', error);
    
    if (error instanceof Error) {
      if (error.message.includes('Token refresh failed')) {
        return NextResponse.json(
          { error: 'Invalid refresh token. Please re-authenticate.' },
          { status: 401 }
        );
      }
    }

    return NextResponse.json(
      { error: 'Failed to refresh tokens' },
      { status: 500 }
    );
  }
}

// GET endpoint to check token status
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

    await connectDB();

    // Get user from database
    const user = await User.findById(session.user.id);
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        hasRiotTokens: !!user.riotTokens?.accessToken,
        isExpired: user.isRiotTokenExpired(),
        expiresAt: user.riotTokens?.expiresAt,
        authMethod: user.authMethod,
        riotId: user.riotId,
        puuid: user.riotPuuid,
        region: user.riotRegion,
      }
    });

  } catch (error) {
    console.error('Token status check error:', error);
    return NextResponse.json(
      { error: 'Failed to check token status' },
      { status: 500 }
    );
  }
} 