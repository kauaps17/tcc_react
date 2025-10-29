import React, { createContext, useState } from 'react';

export const ThemeContext = createContext();

export const Provider = ({children}) => {
  const [colorBlindMode, setColorBlindMode] = useState(false);
  const [largeText, setLargeText] = useState(false);

  return (
    <ThemeContext.Provider value={{colorBlindMode, setColorBlindMode, largeText, setLargeText}}>
      {children}
    </ThemeContext.Provider>
  );
};
