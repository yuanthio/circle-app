import { createContext } from "react";
import type { ThreadType } from "@/types/thread";

export type ThreadsContextType = {
  threads: ThreadType[];
  loading: boolean;
  refreshThreads: () => Promise<void>;
  like: (id: number) => Promise<void>;
  unlike: (id: number) => Promise<void>;
};

export const ThreadsContext = createContext<ThreadsContextType | null>(null);
