import { useThreads } from "@/hooks/useThread";
import { Heart, MessageSquareText } from "lucide-react";
import avatar from "../assets/img/user.png";
import { useNavigate } from "react-router-dom";
import { timeAgo } from "@/utils/timeAgo";

export function Threads() {
  const { threads, loading, like, unlike } = useThreads();
  const nav = useNavigate();
  
  if (loading) return <p className="text-white p-4">Loading...</p>;

  function handleLike(item: any) {
    if (item.liked_by_user) unlike(item.id);
    else like(item.id);
  }

  return (
    <div>
      {threads.map((item) => (
        <div key={item.id} className="flex gap-4 p-4 border-b border-zinc-600">
          <img
            src={
              item.created_by_thread.photo_profile
                ? `http://localhost:3000/uploads/${item.created_by_thread.photo_profile}`
                : avatar
            }
            className="w-10 h-10 rounded-full object-cover"
          />

          <div className="flex flex-col gap-4 text-sm">
            <p className="text-white">
              {item.created_by_thread.full_name ||
                item.created_by_thread.username}
              <span className="text-zinc-400">
                {" "}
                @{item.created_by_thread.username} · {timeAgo(item.created_at)}
              </span>
            </p>

            <p className="text-white">{item.content}</p>

            {item.image && (
              <img
                src={`http://localhost:3000${item.image}`}
                className="w-full max-w-md rounded-lg border border-zinc-700"
              />
            )}

            <div className="flex gap-4 text-white">
              <div
                onClick={() => handleLike(item)}
                className="flex gap-2 cursor-pointer"
              >
                <Heart
                  fill={item.liked_by_user ? "red" : "none"}
                  color={item.liked_by_user ? "red" : "white"}
                />
                <p>{item.likes_count}</p>
              </div>

              <div
                onClick={() => nav(`/home/thread/${item.id}`)}
                className="flex gap-2 cursor-pointer"
              >
                <MessageSquareText />
                <p>{item.replies_count} replies</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
