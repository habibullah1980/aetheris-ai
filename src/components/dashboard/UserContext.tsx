"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type UserState = {
  name: string;
  email: string;
  image: string | null;
};

type UserContextType = UserState & {
  updateUser: (data: Partial<UserState>) => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children, initialUser }: { children: ReactNode, initialUser: UserState }) {
  const [user, setUser] = useState<UserState>(initialUser);

  const updateUser = (data: Partial<UserState>) => {
    setUser((prev) => ({ ...prev, ...data }));
  };

  return (
    <UserContext.Provider value={{ ...user, updateUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}
