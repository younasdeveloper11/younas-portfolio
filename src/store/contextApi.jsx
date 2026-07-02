import { createContext, useContext } from "react";

export const AuthContext = createContext();

// Provider component for portfolio context
export const AuthProvider = ({ children }) => {
  // Portfolio site - no authentication needed
  
  return (
    <AuthContext.Provider value={{}}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const authContextValue = useContext(AuthContext);
  if (!authContextValue) {
    throw new Error("useAuth used outside of the provider");
  }

  return authContextValue;
};
