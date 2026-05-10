import { GAME_CONFIG } from './gameConfig';
import { calculateLevel } from './gameUtils';

export type Rarity = 'common' | 'uncommon' | 'rare' | 'epic';

export type Animal = {
  id: string;
  name: string;
  emoji: string;
  xp: number;
  rarity?: Rarity;
};

export type Achievement = {
  id: string;
  name: string;
  description: string;
  icon: string;
  requirement: number;
  xpReward: number;
};

export type DailyChallenge = {
  id: string;
  name: string;
  description: string;
  target: number;
  reward: number;
  icon: string;
};

export function getLevelFromXp(xp: number) {
  return calculateLevel(xp);
}

export function getAnimalById(animalId: string) {
  return GAME_CONFIG.ANIMALS.find((a) => a.id === animalId) ?? null;
}

export function computeAchievementUnlocks(params: {
  discoveredCount: number;
  completedQuizzesCount: number;
  streak: number;
}) {
  const { discoveredCount, completedQuizzesCount, streak } = params;

  return GAME_CONFIG.ACHIEVEMENTS.filter((a) => {
    switch (a.id) {
      case 'first_discovery':
      case 'collector':
        return discoveredCount >= a.requirement;
      case 'quiz_master':
      case 'level_5':
        return completedQuizzesCount >= a.requirement;
      case 'streak_7':
        return streak >= a.requirement;
      default:
        return discoveredCount >= a.requirement;
    }
  });
}

export function getDailyChallenge() {
  const challenges = GAME_CONFIG.DAILY_CHALLENGES;
  return challenges[Math.floor(Math.random() * challenges.length)];
}

