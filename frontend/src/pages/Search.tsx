import { InputSearchUser } from "@/components/InputSearchUser";
import { MainUsers } from "@/components/MainUsers";

export default function Search() {
  return (
    <div className="p-4">
      <div className="sticky top-4 z-20 bg-zinc-900 pb-4">
        <InputSearchUser />
      </div>

      <MainUsers />
    </div>
  );
}

