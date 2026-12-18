import React, { createContext, useState, useContext } from 'react';

type PremiumContextType = {
  isPremium: boolean;
  unlockPremium: () => Promise<void>;
};

const PremiumContext = createContext<PremiumContextType>({
  isPremium: false,
  unlockPremium: async () => {},
});

export const PremiumProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Pro / IAP is temporarily disabled until Google Play Billing is enabled
  const [isPremium] = useState(false);

  const unlockPremium = async () => {
    // Disabled temporarily
  };

  return (
    <PremiumContext.Provider value={{ isPremium, unlockPremium }}>
      {children}
    </PremiumContext.Provider>
  );
};

export const usePremium = () => useContext(PremiumContext);
