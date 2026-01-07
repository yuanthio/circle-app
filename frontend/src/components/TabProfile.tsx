interface TabProfileProps {
  active: string;
  setActive: (value: string) => void;
}

export default function TabProfile({ active, setActive }: TabProfileProps) {
  return (
    <div className="flex border-b border-zinc-600 mb-4">
      <div
        onClick={() => setActive("allpost")}
        className={`flex-1 flex justify-center cursor-pointer py-2 ${
          active === "allpost" ? "border-b-2 border-green-500" : ""
        }`}
      >
        <p className={active === "allpost" ? "text-white" : "text-zinc-400"}>
          All Post
        </p>
      </div>

      <div
        onClick={() => setActive("media")}
        className={`flex-1 flex justify-center cursor-pointer py-2 ${
          active === "media" ? "border-b-2 border-green-500" : ""
        }`}
      >
        <p className={active === "media" ? "text-white" : "text-zinc-400"}>
          Media
        </p>
      </div>
    </div>
  );
}
