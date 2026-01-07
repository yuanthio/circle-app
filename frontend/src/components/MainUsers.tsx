import imgProfile from "../assets/img/user.png";
import { useSearch } from "@/hooks/useSearch";
import { Button } from "./ui/button";

export function MainUsers() {
  const { users, loading, keyword, toggleFollow } = useSearch();

  if (loading) return <p className="text-white mt-4">Loading...</p>;

  if (keyword.trim() === "")
    return (
      <div className="text-center text-white flex flex-col h-96 justify-center items-center">
        <div className="w-md">
          <h2 className="font-bold text-xl">Write and search something</h2>
          <p className="text-zinc-500">
            Try searching for something else or check the spelling of what you
            typed
          </p>
        </div>
      </div>
    );

  if (users.length === 0)
    return (
      <div className="text-center text-white flex flex-col h-96 justify-center items-center">
        <div className="w-md">
          <h2 className="font-bold text-xl">No result for "{keyword}"</h2>
          <p className="text-zinc-500">
            Try searching for something else or check the spelling
          </p>
        </div>
      </div>
    );

  return (
    <div className="flex flex-col gap-6 mt-4">
      {users.map((user) => (
        <div key={user.id} className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <img
              src={
                user.avatar
                  ? `http://localhost:3000/uploads/${user.avatar}`
                  : imgProfile
              }
              className="h-10 w-10 rounded-full object-cover"
            />

            <div className="text-white text-sm">
              <p>{user.name || user.username}</p>
              <p className="text-zinc-400">@{user.username}</p>
            </div>
          </div>

          <Button
            onClick={() => toggleFollow(user.id, user.is_following)}
            className="px-4 py-1 rounded-full text-sm font-semibold cursor-pointer border bg-transparent text-white hover:bg-white/10 transition"
          >
            {user.is_following ? "Unfollow" : "Follow"}
          </Button>
        </div>
      ))}
    </div>
  );
}
