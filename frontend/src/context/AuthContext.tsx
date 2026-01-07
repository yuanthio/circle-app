import { createContext } from "react";

export interface User {
  id: number;
  username: string;
  email: string;
  full_name?: string;
  photo_profile?: string;
  cover_photo?: string;
  bio?: string;
}

export interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;

  login: (token: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);
