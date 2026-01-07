import { Input } from "./ui/input";
import { UserRoundSearch } from "lucide-react";
import { useSearch } from "@/hooks/useSearch";

export function InputSearchUser() {
  const { setKeyword } = useSearch();

  return (
    <div className="relative w-full">
      <UserRoundSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
      <Input
        type="text"
        placeholder="Search your friend"
        className="pl-10 text-white placeholder:font-semibold rounded-full bg-zinc-800"
        onChange={(e) => setKeyword(e.target.value)}
      />
    </div>
  );
}