import React, { createContext, useState, useContext, ReactNode } from 'react';
import { GAME_CONFIG } from './gameConfig';
import { calculateLevel, calculateXpProgress, isStreakActive } from './gameUtils';

// 1. Define the shape of our User data
export type UserData = {
  name: string;
  age: string;
  gender: 'boy' | 'girl' | '';
  xp: number;
  discoveredAnimals: string[];
  completedQuizzes: string[];
  unlockedAchievements: string[];
  currentStreak: number;
  lastActiveDate: string | null;
  totalSteps: number;
  dailyChallengesCompleted: string[];
  totalPlayTime: number; // in minutes
};

// 2. Define what the Context provides
interface UserContextType {
  user: UserData;
  setUser: React.Dispatch<React.SetStateAction<UserData>>;
  addXP: (amount: number) => void;
  discoverAnimal: (animalId: string) => void;
  completeQuiz: (quizId: string) => void;
  unlockAchievement: (achievementId: string) => void;
  addSteps: (steps: number) => void;
  completeDailyChallenge: (challengeId: string) => void;
  updateStreak: () => void;
  userLevel: number;
  xpProgress: number;
  completionPercentage: number;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

// 3. The Provider Component
export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserData>({
    name: '',
    age: '',
    gender: '',
    xp: 0,
    discoveredAnimals: [],
    completedQuizzes: [],
    unlockedAchievements: [],
    currentStreak: 0,
    lastActiveDate: null,
    totalSteps: 0,
    dailyChallengesCompleted: [],
    totalPlayTime: 0,
  });

  const addXP = (amount: number) => {
    setUser(prev => ({ ...prev, xp: prev.xp + amount }));
  };

  const discoverAnimal = (animalId: string) => {
    setUser(prev => ({
      ...prev,
      discoveredAnimals: [...new Set([...prev.discoveredAnimals, animalId])],
    }));
  };

  const completeQuiz = (quizId: string) => {
    setUser(prev => ({
      ...prev,
      completedQuizzes: [...new Set([...prev.completedQuizzes, quizId])],
    }));
  };

  const unlockAchievement = (achievementId: string) => {
    setUser(prev => ({
      ...prev,
      unlockedAchievements: [...new Set([...prev.unlockedAchievements, achievementId])],
    }));
  };

  const addSteps = (steps: number) => {
    setUser(prev => ({
      ...prev,
      totalSteps: prev.totalSteps + steps,
      xp: prev.xp + steps * GAME_CONFIG.STEP_REWARD,
    }));
  };

  const completeDailyChallenge = (challengeId: string) => {
    setUser(prev => ({
      ...prev,
      dailyChallengesCompleted: [...new Set([...prev.dailyChallengesCompleted, challengeId])],
      xp: prev.xp + GAME_CONFIG.DAILY_CHALLENGE_BONUS,
    }));
  };

  const updateStreak = () => {
    setUser(prev => {
      const streakActive = isStreakActive(prev.lastActiveDate);
      const newStreak = streakActive ? prev.currentStreak + 1 : 1;
      return {
        ...prev,
        currentStreak: newStreak,
        lastActiveDate: new Date().toISOString(),
      };
    });
  };

  const userLevel = calculateLevel(user.xp);
  const xpProgress = calculateXpProgress(user.xp);
  const completionPercentage =
    (user.discoveredAnimals.length / GAME_CONFIG.TOTAL_ANIMALS) * 100;

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        addXP,
        discoverAnimal,
        completeQuiz,
        unlockAchievement,
        addSteps,
        completeDailyChallenge,
        updateStreak,
        userLevel,
        xpProgress,
        completionPercentage,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

// 4. The Hook to use the data
export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};