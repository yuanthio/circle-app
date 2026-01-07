import { timeAgo } from "@/utils/timeAgo";
import avatar from "../assets/img/user.png";

export default function MyThreads({ data }: { data: any[] }) {
  if (!data.length)
    return <p className="text-zinc-400 text-center py-6">No posts yet</p>;
  return (
    <div>
      {data.map((item) => (
        <div key={item.id} className="flex gap-4 p-4 border-b border-zinc-600">
          <img
            src={
              item.created_by_thread.photo_profile
                ? `http://localhost:3000/uploads/${item.created_by_thread.photo_profile}`
                : avatar
            }
            className="w-7 h-7 rounded-full object-cover"
          />

          <div className="flex flex-col gap-4 text-sm text-white">
            <p>
              {item.created_by_thread.full_name ||
                item.created_by_thread.username}
              <span className="text-zinc-400">
                {" "}
                @{item.created_by_thread.username} · {timeAgo(item.created_at)}
              </span>
            </p>

            <p>{item.content}</p>

            {item.image && (
              <img
                src={`http://localhost:3000${item.image}`}
                className="w-full max-w-md rounded-lg border border-zinc-700"
              />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
