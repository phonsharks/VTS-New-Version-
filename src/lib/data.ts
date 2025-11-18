// TEMPORARY DATA

export const role = "admin"; // Available roles: "admin", "player", "coach"

export const playersData = [
  {
    id: "1",
    username: "ValorantPro",
    name: "Ahmet Yılmaz",
    email: "ahmet@example.com",
    rank: "Immortal",
    tier: 3,
    avatarUrl: "https://example.com/avatar1.png",
    stats: {
      kills: 2500,
      deaths: 1500,
      assists: 800,
      winRate: 65,
      headshots: 1200,
      accuracy: 45.5
    }
  },
  {
    id: "2",
    username: "AimMaster",
    name: "Mehmet Demir",
    email: "mehmet@example.com",
    rank: "Diamond",
    tier: 2,
    avatarUrl: "https://example.com/avatar2.png",
    stats: {
      kills: 2000,
      deaths: 1800,
      assists: 600,
      winRate: 55,
      headshots: 900,
      accuracy: 42.0
    }
  }
];

export const teamsData = [
  {
    id: "1",
    name: "Team Alpha",
    tag: "ALPHA",
    logo: "https://example.com/team1.png",
    players: ["1", "2"],
    tournaments: ["1"]
  },
  {
    id: "2",
    name: "Team Beta",
    tag: "BETA",
    logo: "https://example.com/team2.png",
    players: ["3", "4"],
    tournaments: ["1"]
  }
];

export const tournamentsData = [
  {
    id: "1",
    name: "VTS Championship 2024",
    startDate: "2024-02-01",
    endDate: "2024-02-15",
    prize: 10000,
    teams: ["1", "2"],
    status: "UPCOMING"
  }
];

export const calendarEvents = [
  {
    id: '1',
    title: 'VTS Championship 2024',
    start: new Date('2024-02-01'),
    end: new Date('2024-02-15'),
    type: 'tournament'
  },
  {
    id: '2',
    title: 'Team Practice',
    start: new Date('2024-01-25T14:00:00'),
    end: new Date('2024-01-25T16:00:00'),
    type: 'practice'
  },
  {
    id: '3',
    title: 'Strategy Meeting',
    start: new Date('2024-01-26T10:00:00'),
    end: new Date('2024-01-26T11:30:00'),
    type: 'meeting'
  },
  {
    id: '4',
    title: 'Scrim vs Team Beta',
    start: new Date('2024-01-27T15:00:00'),
    end: new Date('2024-01-27T18:00:00'),
    type: 'scrim'
  }
]; 