import type { User } from "./user.model";

export interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<User | void>;
  logout: () => void;
}

export const AUTH_CONTEXT_DEFAULTS: AuthContextType = {
  user: null,
  login: async () => {},
  logout: () => {},
};
