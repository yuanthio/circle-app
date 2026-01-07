import { useContext, useState } from "react";
import avatar from "../assets/img/user.png";
import { Button } from "./ui/button";
import { useParams } from "react-router-dom";
import { useReplies } from "@/hooks/useReplies";
import { ImagePlus } from "lucide-react";
import { ProfileContext } from "@/context/ProfileContext";

export function InputReply() {
  const { id } = useParams();
  const threadId = Number(id);
  const { profile } = useContext(ProfileContext)!;
  const { addReply } = useReplies();
  const [content, setContent] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!content && !image) return;

    const formData = new FormData();
    formData.append("content", content);
    if (image) formData.append("image", image);

    await addReply(formData, threadId);

    setContent("");
    setImage(null);
    setPreview(null);
  }

  return (
    <div className="text-white mb-4 px-4">
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <img
            src={
              profile?.photo_profile
                ? `http://localhost:3000${profile.photo_profile}`
                : avatar
            }
            className="w-10 aspect-square rounded-full object-cover"
            alt="profile"
          />

          <input
            type="text"
            placeholder="Type your reply..."
            className="bg-transparent outline-none w-full focus:border-b"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <input
            id="file-reply"
            type="file"
            className="hidden"
            accept="image/*"
            onChange={handleImageChange}
          />

          <label htmlFor="file-reply" className="cursor-pointer">
            <ImagePlus className="text-green-500" />
          </label>

          <Button
            variant="secondary"
            type="submit"
            className="bg-green-500 rounded-full cursor-pointer px-5"
          >
            Reply
          </Button>
        </div>

        {preview && (
          <div className="relative w-40 ml-12">
            <img
              src={preview}
              className="rounded-lg border border-zinc-700"
              alt="preview"
            />

            <button
              type="button"
              onClick={() => {
                setPreview(null);
                setImage(null);
              }}
              className="absolute top-1 right-1 bg-black/60 text-white px-2 rounded-full cursor-pointer"
            >
              ✕
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
