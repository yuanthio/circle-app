import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Heart, MessageSquareText } from "lucide-react";
import avatar from "../assets/img/user.png";
import { InputReply } from "@/components/InputReply";
import { getThreadDetail } from "@/services/threads";
import { useThreads } from "@/hooks/useThread";
import { useReplies } from "@/hooks/useReplies";
import { socket } from "@/services/socket";
import { timeAgo } from "@/utils/timeAgo";

export default function ThreadDetail() {
  const { id } = useParams();
  const { like, unlike } = useThreads();
  const { replies, loadReplies } = useReplies();
  const [thread, setThread] = useState<any>(null);
  const threadId = Number(id);

  async function loadData() {
    const t = await getThreadDetail(threadId);
    setThread(t.data);
    await loadReplies(threadId);
  }

  useEffect(() => {
    loadData();
  }, [id]);

  useEffect(() => {
    if (!thread) return;

    function onLiked({ threadId: likedId }: any) {
      if (likedId === thread.id) {
        setThread((prev: any) => ({
          ...prev,
          likes: (prev.likes || 0) + 1,
        }));
      }
    }

    function onUnliked({ threadId: unlikedId }: any) {
      if (unlikedId === thread.id) {
        setThread((prev: any) => ({
          ...prev,
          likes: (prev.likes || 0) - 1,
        }));
      }
    }

    socket.on("thread:liked", onLiked);
    socket.on("thread:unliked", onUnliked);

    return () => {
      socket.off("thread:liked", onLiked);
      socket.off("thread:unliked", onUnliked);
    };
  }, [thread]);

  if (!thread) return <p className="text-white p-4">Loading...</p>;

  function handleLike() {
    if (thread.liked_by_user) {
      unlike(thread.id);
      setThread({ ...thread, liked_by_user: false });
    } else {
      like(thread.id);
      setThread({ ...thread, liked_by_user: true });
    }
  }

  return (
    <div className="text-white space-y-6">
      <div className="p-4 text-sm">
        <div className="flex items-center gap-4">
          <img
            src={
              thread.user.profile_picture
                ? `http://localhost:3000/uploads/${thread.user.profile_picture}`
                : avatar
            }
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="font-semibold">
            <p>{thread.user.name}</p>
            <p className="text-zinc-500">
              @{thread.user.username} · {timeAgo(thread.created_at)}
            </p>
          </div>
        </div>

        <div className="w-full mt-2">
          <p>{thread.content}</p>

          {thread.image && (
            <img
              src={`http://localhost:3000${thread.image}`}
              className="w-full max-w-md mt-4 rounded-lg"
            />
          )}

          <div className="flex gap-4 text-white mt-3">
            <div
              onClick={handleLike}
              className="flex items-center gap-2 cursor-pointer w-fit"
            >
              <Heart
                fill={thread.liked_by_user ? "red" : "none"}
                color={thread.liked_by_user ? "red" : "white"}
              />
              <p>{thread.likes || 0}</p>
            </div>

            <div className="flex items-center gap-2 w-fit">
              <MessageSquareText />
              <p>{replies.length || 0}</p>
            </div>
          </div>
        </div>
      </div>

      <InputReply />

      <div className="mt-2 text-sm">
        {replies.length === 0 ? (
          <p className="text-zinc-400 text-center py-4">
            No replies yet
          </p>
        ) : (
          replies.map((item: any) => (
            <div
              key={item.id}
              className="flex gap-4 border-t border-zinc-700 p-4"
            >
              <img
                src={
                  item.user.profile_picture
                    ? `http://localhost:3000/uploads/${item.user.profile_picture}`
                    : avatar
                }
                className="w-10 h-10 rounded-full object-cover"
              />

              <div>
                <div className="flex gap-2">
                  <span className="font-semibold">{item.user.name}</span>
                  <span className="text-zinc-400">
                    @{item.user.username} · {timeAgo(item.created_at)}
                  </span>
                </div>

                <p className="mt-1">{item.content}</p>

                {item.image && (
                  <img
                    src={`http://localhost:3000${item.image}`}
                    className="w-full max-w-md mt-3 rounded-lg"
                  />
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
