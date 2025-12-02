import { createContext } from "react";
import type { AuthContextType } from "../types/auth.model";
import { AUTH_CONTEXT_DEFAULTS } from "../types/auth.model";

export const AuthContext = createContext<AuthContextType>(
  AUTH_CONTEXT_DEFAULTS
);