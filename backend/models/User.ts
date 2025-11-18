import mongoose from 'mongoose';

//neden const oldu? (+)
let userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: false, // Riot OAuth2 kullanıcıları için opsiyonel
  },
  name: {
    type: String,
    required: false,
  },
  // Riot OAuth2 Integration Fields
  riotId: {
    type: String,
    required: false,
    unique: true,
    sparse: true, // Allow multiple null values
  },
  riotPuuid: {
    type: String,
    required: false,
    unique: true,
    sparse: true,
  },
  riotRegion: {
    type: String,
    required: false,
    enum: ['na', 'eu', 'ap', 'kr', 'br', 'latam'],
  },
  riotTokens: {
    accessToken: {
      type: String,
      required: false,
    },
    refreshToken: {
      type: String,
      required: false,
    },
    idToken: {
      type: String,
      required: false,
    },
    expiresAt: {
      type: Date,
      required: false,
    },
  },
  // Authentication Method
  authMethod: {
    type: String,
    required: true,
    enum: ['local', 'riot', 'hybrid'],
    default: 'local',
  },
  // Profile Information
  profile: {
    avatar: {
      type: String,
      required: false,
    },
    rank: {
      type: String,
      required: false,
    },
    tier: {
      type: Number,
      required: false,
    },
    level: {
      type: Number,
      required: false,
    },
  },
  // Account Status
  isActive: {
    type: Boolean,
    default: true,
  },
  lastLogin: {
    type: Date,
    default: Date.now,
  },
}, {
  timestamps: true
});

// Index for faster queries
userSchema.index({ riotId: 1 });
userSchema.index({ riotPuuid: 1 });
userSchema.index({ email: 1 });

// Virtual for checking if user has Riot account
userSchema.virtual('hasRiotAccount').get(function() {
  return !!(this.riotId && this.riotPuuid);
});

// Method to update last login
userSchema.methods.updateLastLogin = function() {
  this.lastLogin = new Date();
  return this.save();
};

// Method to check if Riot token is expired
userSchema.methods.isRiotTokenExpired = function() {
  if (!this.riotTokens?.expiresAt) return true;
  return new Date() > this.riotTokens.expiresAt;
};

export const User = mongoose.models.User || mongoose.model('User', userSchema); 