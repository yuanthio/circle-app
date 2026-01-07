import { createContext } from "react";
import type { SearchUserType } from "@/types/search";

export interface SearchContextType {
  users: SearchUserType[];
  loading: boolean;
  keyword: string;
  setKeyword: (text: string) => void;
  search: (text: string) => void;
  toggleFollow: (userId: number, isFollowing: boolean) => void; // ⬅️ TAMBAH INI
}

export const SearchContext = createContext<SearchContextType | null>(null);