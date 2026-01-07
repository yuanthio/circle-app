import { useContext } from "react";
import { FollowContext } from "@/context/FollowContext";

export function useFollows() {
  const ctx = useContext(FollowContext);
  if (!ctx) throw new Error("useFollows must be inside FollowProvider");
  return ctx;
}