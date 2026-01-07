import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { FollowContext } from "./FollowContext";
import type { FollowUserType } from "@/types/follows";
import {
  getFollowers,
  getFollowing,
  followUserService,
  unfollowUserService,
  getSuggestedFollows,
} from "@/services/follows";
import { socket } from "@/services/socket";

export default function FollowProvider({ children }: { children: ReactNode }) {
  const [followers, setFollowers] = useState<FollowUserType[]>([]);
  const [following, setFollowing] = useState<FollowUserType[]>([]);
  const [suggested, setSuggested] = useState<FollowUserType[]>([]);
  const [loading, setLoading] = useState(false);

  async function loadFollowers() {
    setLoading(true);
    const res = await getFollowers();
    setFollowers(res);
    setLoading(false);
  }

  async function loadFollowing() {
    setLoading(true);
    const res = await getFollowing();
    setFollowing(res);
    setLoading(false);
  }

  async function toggleFollow(userId: number, isCurrentlyFollowing: boolean) {
    setLoading(true);

    if (isCurrentlyFollowing) {
      setFollowing((prev) => prev.filter((u) => u.id !== userId));
      setFollowers((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, is_following: false } : u))
      );

      await unfollowUserService(userId);
    } else {
      setFollowing((prev) => [
        ...prev,
        followers.find((u) => u.id === userId) || {
          id: userId,
          username: "",
          name: "",
          avatar: "",
          is_following: true,
        },
      ]);

      setFollowers((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, is_following: true } : u))
      );

      await followUserService(userId);
    }

    await loadFollowers();
    await loadFollowing();

    setLoading(false);
  }

  async function loadSuggested() {
    setLoading(true);
    const res = await getSuggestedFollows();
    setSuggested(res);
    setLoading(false);
  }

  useEffect(() => {
    socket.on("follow:update", () => {
      loadFollowers();
      loadFollowing();
      loadSuggested(); // Tambahkan supaya suggested update realtime
    });

    loadFollowers();
    loadFollowing();
    loadSuggested(); // Load suggested saat mount

    return () => {
      socket.off("follow:update");
    };
  }, []);

  return (
    <FollowContext.Provider
      value={{
        followers,
        following,
        suggested,
        loading,
        loadFollowers,
        loadFollowing,
        loadSuggested,
        toggleFollow,
      }}
    >
      {children}
    </FollowContext.Provider>
  );
}
