import { useFollows } from "@/hooks/useFollows";
import type { FollowUserType } from "@/types/follows";
import { Button } from "./ui/button";
import imgProfile from "../assets/img/user.png";

export default function MainFollows({ list }: { list: FollowUserType[] }) {
  const { toggleFollow } = useFollows();

  if (list.length === 0) {
    return (
      <div className="flex justify-center items-center p-4 text-zinc-400">
        No users found
      </div>
    );
  }

  return (
    <div className="flex flex-col p-4 gap-6">
      {list.map((user) => (
        <div key={user.id} className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <img
              src={
                user.avatar
                  ? `http://localhost:3000/uploads/${user.avatar}`
                  : imgProfile
              }
              alt=""
              className="h-10 w-10 rounded-full object-cover"
            />

            <div className="text-white text-sm">
              <p>{user.name || user.username}</p>
              <p className="text-zinc-400">@{user.username}</p>
            </div>
          </div>

          <Button
            variant="outline"
            className="cursor-pointer border bg-transparent text-white rounded-full"
            onClick={() => toggleFollow(user.id, user.is_following ?? false)}
          >
            {user.is_following ? "Unfollow" : "Follow"}
          </Button>
        </div>
      ))}
    </div>
  );
}
