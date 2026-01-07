import { Button } from "./ui/button";
import { useFollows } from "@/hooks/useFollows";
import imgProfile from "../assets/img/user.png";

export function CardSuggested() {
  const { suggested, toggleFollow, loading } = useFollows();
  
  return (
    <div className="mx-4 mt-4 mb-4 p-4 bg-zinc-800 rounded-md">
      <h3 className="text-md mb-4 text-white font-semibold">
        Suggested for you
      </h3>
      <div className="flex flex-col gap-4">
        {suggested.map((user) => (
          <div
            key={user.id}
            className="flex justify-between items-center text-sm"
          >
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-white">
                <img
                  src={
                    user.avatar
                      ? `http://localhost:3000/uploads/${user.avatar}`
                      : imgProfile
                  }
                  alt=""
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p>{user.name}</p>
                  <p className="text-zinc-400 font-semibold">
                    @{user.username}
                  </p>
                </div>
              </div>
              <div className="flex gap-2 text-xs text-zinc-400 ml-12">
                {user.isFriendOfFriend && <span>Maybe you know</span>}
              </div>
            </div>
            <Button
              variant="outline"
              className="cursor-pointer border bg-transparent text-white rounded-full"
              disabled={loading}
              onClick={() => toggleFollow(user.id, !!user.is_following)}
            >
              {user.is_following ? "Following" : "Follow"}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
