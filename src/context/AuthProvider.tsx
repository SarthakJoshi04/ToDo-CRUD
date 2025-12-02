import type { FC, ReactNode } from "react";
import { useState, useMemo, useCallback } from "react";
import type { User } from "../types/user.model";
import { AuthContext } from "./AuthContext";
import { loginUser } from "../api/userApi";
import { useNavigate } from "react-router-dom";

type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider: FC<AuthProviderProps> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const navigate = useNavigate();

  const login = useCallback(async (
    username: string,
    password: string
  ): Promise<User | void> => {
    try {
      const users: User[] = await loginUser(username, password);

      if (users.length > 0) {
        const user = users[0];
        setCurrentUser(user);

        localStorage.setItem("userID", user.id);
        localStorage.setItem("username", user.username);

        return user;
      } else {
        throw new Error("Invalid username or password");
      }
    } catch (error) {
      setCurrentUser(null);
      throw error;
    }
  }, [setCurrentUser]);

  const logout = useCallback(() => {
    
    localStorage.removeItem("userID");
    localStorage.removeItem("username");

    setCurrentUser(null);

    navigate("/")
  }, [navigate, setCurrentUser]);

  const contextValue = useMemo(
    () => ({
      user: currentUser,
      login,
      logout,
    }),
    [currentUser, login, logout]
  );
  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};
