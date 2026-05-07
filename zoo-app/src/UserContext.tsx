import React, { createContext, useState, useContext, ReactNode } from 'react';

// 1. Define the shape of our User data
export type UserData = {
  name: string;
  age: string;
  gender: 'boy' | 'girl' | '';
  xp: number;
  discoveredAnimals: string[];
};

// 2. Define what the Context provides (Added level and progress)
interface UserContextType {
  user: UserData;
  setUser: React.Dispatch<React.SetStateAction<UserData>>;
  addXP: (amount: number) => void;
  userLevel: number;
  xpProgress: number;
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
  });

  const addXP = (amount: number) => {
    setUser(prev => ({ ...prev, xp: prev.xp + amount }));
  };

  // --- NEW LOGIC FOR LEVELING ---
  // Every 500 XP is a new level. 
  // Math.floor(0/500) + 1 = Level 1
  // Math.floor(500/500) + 1 = Level 2
  const userLevel = Math.floor(user.xp / 500) + 1;

  // This calculates the percentage for your progress bar (0.0 to 1.0)
  const xpProgress = (user.xp % 500) / 500; 

  return (
    <UserContext.Provider value={{ 
      user, 
      setUser, 
      addXP, 
      userLevel,   // Pass Level to the whole app
      xpProgress   // Pass Progress to the whole app
    }}>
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