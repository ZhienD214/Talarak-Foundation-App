// Game Configuration and Constants
export const GAME_CONFIG = {
  // XP System
  XP_PER_LEVEL: 500,
  BASE_ANIMAL_XP: 150,
  QUIZ_REWARD: 80,
  STEP_REWARD: 5,
  DAILY_CHALLENGE_BONUS: 200,

  // Streaks
  STREAK_BONUS_MULTIPLIER: 1.5,
  STREAK_RESET_HOURS: 24,

  // Achievements
  TOTAL_ANIMALS: 5,
  TOTAL_QUIZZES: 8,
  MAX_STREAK_DAYS: 30,

  // Colors - Zoo Atmosphere Theme
  PRIMARY_GREEN: '#1B5E20',
  SECONDARY_GREEN: '#2D5A27',
  ACCENT_BROWN: '#6D4C41',
  LIGHT_WOOD: '#8D6E63',
  EARTH_TONE: '#A1887F',
  GRASS_GREEN: '#7CB342',
  WATER_BLUE: '#0277BD',
  SAND_BEIGE: '#D7CCC8',

  // Animals Data
  ANIMALS: [
    {
      id: 'warty_pig',
      name: 'Visayan Warty Pig',
      emoji: '🐗',
      xp: 150,
      rarity: 'common',
      habitat: 'Forest Floor',
      status: 'Critically Endangered',
      fact: 'These pigs are unique to the Philippine island of Panay. Their warts help them identify each other.',
    },
    {
      id: 'spotted_deer',
      name: 'Philippine Spotted Deer',
      emoji: '🦌',
      xp: 200,
      rarity: 'rare',
      habitat: 'Grassland',
      status: 'Endangered',
      fact: 'Also known as the Philippine Hog Deer, they are one of the rarest deer species in the world.',
    },
    {
      id: 'hornbill',
      name: 'Writhed Hornbill',
      emoji: '🦅',
      xp: 180,
      rarity: 'uncommon',
      habitat: 'Canopy',
      status: 'Vulnerable',
      fact: 'Hornbills can live up to 50 years in the wild and mate for life.',
    },
    {
      id: 'dove',
      name: 'Negros Bleeding-heart Dove',
      emoji: '🕊️',
      xp: 190,
      rarity: 'rare',
      habitat: 'Forest Floor',
      status: 'Critically Endangered',
      fact: 'This rare dove has a distinctive red patch on its chest that looks like a bleeding heart.',
    },
    {
      id: 'tarsier',
      name: 'Visayan Tarctic Hornbill',
      emoji: '🦁',
      xp: 220,
      rarity: 'epic',
      habitat: 'Tree Canopy',
      status: 'Endangered',
      fact: 'One of the smallest primate species, tarsiers can rotate their heads 180 degrees.',
    },
  ],

  // Achievements
  ACHIEVEMENTS: [
    {
      id: 'first_discovery',
      name: 'Curious Explorer',
      description: 'Discover your first animal',
      icon: '🔍',
      requirement: 1,
      xpReward: 50,
    },
    {
      id: 'collector',
      name: 'Animal Collector',
      description: 'Discover all animals in the sanctuary',
      icon: '🏆',
      requirement: 5,
      xpReward: 500,
    },
    {
      id: 'quiz_master',
      name: 'Quiz Master',
      description: 'Complete 5 quizzes',
      icon: '🧠',
      requirement: 5,
      xpReward: 300,
    },
    {
      id: 'level_5',
      name: 'Sanctuary Guardian',
      description: 'Reach Level 5',
      icon: '⭐',
      requirement: 5,
      xpReward: 200,
    },
    {
      id: 'streak_7',
      name: 'Dedicated Explorer',
      description: 'Maintain a 7-day streak',
      icon: '🔥',
      requirement: 7,
      xpReward: 300,
    },
  ],

  // Daily Challenges
  DAILY_CHALLENGES: [
    {
      id: 'discover_animal',
      name: 'Discover an Animal',
      description: 'Find and collect any animal',
      target: 1,
      reward: 150,
      icon: '🦁',
    },
    {
      id: 'complete_quiz',
      name: 'Quiz Challenge',
      description: 'Complete 1 quiz correctly',
      target: 1,
      reward: 100,
      icon: '🧩',
    },
    {
      id: 'walk_steps',
      name: 'Explorer Steps',
      description: 'Take 50 steps in the sanctuary',
      target: 50,
      reward: 200,
      icon: '🚶',
    },
  ],
};

export type GameConfigType = typeof GAME_CONFIG;
