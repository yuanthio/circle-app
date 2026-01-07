import { createContext } from "react";
import type { ProfileType } from "@/types/profile";

export interface ProfileContextType {
  profile: ProfileType | null;
  loading: boolean;
  error: string | null;
  fetchProfile: () => void;
  updateProfile: (data: FormData) => void;
  threads: any[]; 
}

export const ProfileContext = createContext<ProfileContextType | null>(null);
