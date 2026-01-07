import type { ReactNode } from "react";
import { useState, useEffect } from "react";
import { SearchContext } from "./SearchContext";
import { searchUsersService } from "@/services/search";
import type { SearchUserType } from "@/types/search";
import { followUserService, unfollowUserService } from "@/services/follows";

interface Props {
  children: ReactNode;
}

export function SearchProvider({ children }: Props) {
  const [users, setUsers] = useState<SearchUserType[]>([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(false);

  // debounce
  useEffect(() => {
    if (!keyword.trim()) {
      setUsers([]);
      return;
    }

    const delay = setTimeout(() => {
      search(keyword);
    }, 400);

    return () => clearTimeout(delay);
  }, [keyword]);

  async function search(text: string) {
    setLoading(true);
    try {
      const result = await searchUsersService(text);
      setUsers(result);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }

  async function toggleFollow(userId: number, isFollowing: boolean) {
    try {
      if (isFollowing) {
        await unfollowUserService(userId);
      } else {
        await followUserService(userId);
      }

      // update status local
      setUsers((prev) =>
        prev.map((u) =>
          u.id === userId ? { ...u, is_following: !isFollowing } : u
        )
      );
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <SearchContext.Provider
      value={{
        users,
        loading,
        keyword,
        setKeyword,
        search,
        toggleFollow
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}
