import { useEffect, useState } from "react";
import { useFollows } from "@/hooks/useFollows";
import MainFollows from "@/components/MainFollows";

export default function Follows() {
  const [active, setActive] = useState<"followers" | "following">("followers");

  const { loadFollowers, loadFollowing, followers, following } = useFollows();

  useEffect(() => {
    active === "followers" ? loadFollowers() : loadFollowing();
  }, [active]);

  return (
    <div>
      <div className="flex border-b border-zinc-600">
        <div
          onClick={() => setActive("followers")}
          className={`flex-1 flex justify-center cursor-pointer py-2 ${
            active === "followers" ? "border-b-2 border-green-500" : ""
          }`}
        >
          <p className={active === "followers" ? "text-white" : "text-zinc-400"}>
            Followers
          </p>
        </div>

        <div
          onClick={() => setActive("following")}
          className={`flex-1 flex justify-center cursor-pointer py-2 ${
            active === "following" ? "border-b-2 border-green-500" : ""
          }`}
        >
          <p className={active === "following" ? "text-white" : "text-zinc-400"}>
            Following
          </p>
        </div>
      </div>

      <MainFollows list={active === "followers" ? followers : following} />
    </div>
  );
}