import { createContext } from "react";
import type { FollowUserType } from "@/types/follows";

export type FollowContextType = {
  followers: FollowUserType[];
  following: FollowUserType[];
  suggested: FollowUserType[];
  loading: boolean;
  loadFollowers: () => Promise<void>;
  loadFollowing: () => Promise<void>;
  loadSuggested: () => Promise<void>;
  toggleFollow: (userId: number, isCurrentlyFollowing: boolean) => Promise<void>;
};

export const FollowContext = createContext<FollowContextType | null>(null);