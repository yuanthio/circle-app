import { createContext } from "react";
import type { ReplyType } from "@/types/replies";

export type RepliesContextType = {
  replies: ReplyType[];
  loadReplies: (threadId: number) => Promise<void>;
  addReply: (formData: FormData, threadId: number) => Promise<void>;
  addReplyLocal: (reply: ReplyType) => void;
};

export const RepliesContext = createContext<RepliesContextType | null>(null);