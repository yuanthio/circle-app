import { useContext } from "react";
import { RepliesContext } from "@/context/RepliesContext";

export function useReplies() {
  const ctx = useContext(RepliesContext);
  if (!ctx) throw new Error("useReplies must be used inside RepliesProvider");
  return ctx;
}