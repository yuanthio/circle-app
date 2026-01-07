import { useEffect, useState } from "react";
import { RepliesContext } from "./RepliesContext";
import { getReplies, postReply } from "@/services/replies";
import { socket } from "@/services/socket";
import type { ReplyType } from "@/types/replies";

export function RepliesProvider({ children }: { children: React.ReactNode }) {
  const [replies, setReplies] = useState<ReplyType[]>([]);

  async function loadReplies(threadId: number) {
    const res = await getReplies(threadId);
    setReplies(res.data.replies);
  }

  async function addReply(formData: FormData, threadId: number) {
    await postReply(formData, threadId);
  }

  function addReplyLocal(reply: ReplyType) {
    setReplies((prev) => {
      if (prev.some((r) => r.id === reply.id)) return prev;
      return [reply, ...prev];
    });
  }

  useEffect(() => {
    socket.on("reply:new", ({ reply }) => {
      addReplyLocal(reply);
    });

    return () => {
      socket.off("reply:new");
    };
  }, []);

  return (
    <RepliesContext.Provider
      value={{
        replies,
        loadReplies,
        addReply,
        addReplyLocal,
      }}
    >
      {children}
    </RepliesContext.Provider>
  );
}
