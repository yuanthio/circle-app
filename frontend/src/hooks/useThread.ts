import { useContext } from "react";
import { ThreadsContext } from "@/context/ThreadsContext";

export function useThreads() {
  const ctx = useContext(ThreadsContext);
  if (!ctx) {
    throw new Error("useThreads must be used inside ThreadsProvider");
  }
  return ctx;
}
