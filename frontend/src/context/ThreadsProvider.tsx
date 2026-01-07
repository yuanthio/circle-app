import { useEffect, useState } from "react";
import { ThreadsContext } from "./ThreadsContext";
import { getThreads, likeThread, unlikeThread } from "@/services/threads";
import { socket } from "@/services/socket";
import type { ThreadType } from "@/types/thread";
import { useAuth } from "@/hooks/useAuth";

export function ThreadsProvider({ children }: { children: React.ReactNode }) {
  const { token, loading: authLoading } = useAuth();

  const [threads, setThreads] = useState<ThreadType[]>([]);
  const [loading, setLoading] = useState(true);

  async function refreshThreads() {
    if (!token) return; // prevent unauthorized call
    const data = await getThreads();
    setThreads(data);
    setLoading(false);
  }

  useEffect(() => {
    // WAIT UNTIL AUTH READY
    if (authLoading) return;
    if (!token) return;

    refreshThreads();

    socket.on("thread:new", (newThread) => {
      setThreads((prev) => [newThread, ...prev]);
    });

    socket.on("thread:liked", ({ threadId }) => {
      setThreads((prev) =>
        prev.map((t) =>
          t.id === threadId ? { ...t, likes_count: t.likes_count + 1 } : t
        )
      );
    });

    socket.on("thread:unliked", ({ threadId }) => {
      setThreads((prev) =>
        prev.map((t) =>
          t.id === threadId ? { ...t, likes_count: t.likes_count - 1 } : t
        )
      );
    });

    socket.on("reply:new", ({ threadId }) => {
      setThreads((prev) =>
        prev.map((t) =>
          t.id === threadId ? { ...t, replies_count: t.replies_count + 1 } : t
        )
      );
    });

    return () => {
      socket.off("thread:new");
      socket.off("thread:liked");
      socket.off("thread:unliked");
      socket.off("reply:new");
    };
  }, [authLoading, token]);

  return (
    <ThreadsContext.Provider
      value={{
        threads,
        loading,
        refreshThreads,
        like: async (id: number) => {
          await likeThread(id);
          setThreads((prev) =>
            prev.map((t) => (t.id === id ? { ...t, liked_by_user: true } : t))
          );
        },
        unlike: async (id: number) => {
          await unlikeThread(id);
          setThreads((prev) =>
            prev.map((t) => (t.id === id ? { ...t, liked_by_user: false } : t))
          );
        },
      }}
    >
      {children}
    </ThreadsContext.Provider>
  );
}