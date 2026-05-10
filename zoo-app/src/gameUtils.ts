// Game utility functions
import { GAME_CONFIG } from './gameConfig';

export const calculateLevel = (xp: number): number => {
  return Math.floor(xp / GAME_CONFIG.XP_PER_LEVEL) + 1;
};

export const calculateXpProgress = (xp: number): number => {
  return (xp % GAME_CONFIG.XP_PER_LEVEL) / GAME_CONFIG.XP_PER_LEVEL;
};

export const getXpToNextLevel = (xp: number): number => {
  return GAME_CONFIG.XP_PER_LEVEL - (xp % GAME_CONFIG.XP_PER_LEVEL);
};

export const getRarityColor = (rarity: string): string => {
  switch (rarity) {
    case 'epic':
      return '#FFD700';
    case 'rare':
      return '#9C27B0';
    case 'uncommon':
      return '#2196F3';
    default:
      return '#4CAF50';
  }
};

export const getRarityLabel = (rarity: string): string => {
  const labels: { [key: string]: string } = {
    common: 'Common',
    uncommon: 'Uncommon',
    rare: 'Rare',
    epic: 'Epic',
  };
  return labels[rarity] || 'Unknown';
};

export const calculateStreakBonus = (streak: number): number => {
  if (streak < 3) return 1;
  if (streak < 7) return 1.25;
  if (streak < 14) return 1.5;
  return 2;
};

export const formatNumber = (num: number): string => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
};

export const getRandomChallenge = () => {
  const challenges = GAME_CONFIG.DAILY_CHALLENGES;
  return challenges[Math.floor(Math.random() * challenges.length)];
};

export const isStreakActive = (lastActiveDate: string | null): boolean => {
  if (!lastActiveDate) return false;
  const lastDate = new Date(lastActiveDate);
  const today = new Date();
  const diffTime = Math.abs(today.getTime() - lastDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays <= 1;
};

export const getNextStreakResetTime = (): Date => {
  const now = new Date();
  const nextReset = new Date(now);
  nextReset.setDate(nextReset.getDate() + 1);
  nextReset.setHours(0, 0, 0, 0);
  return nextReset;
};
