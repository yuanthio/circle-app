import logo from "../assets/img/circle-app.png";
import { Button } from "./ui/button";
import { useNavigate, Link } from "react-router-dom";
import {
  House,
  UserRoundSearch,
  Heart,
  CircleUserRound,
  LogOut,
  ImagePlus,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from "./ui/dialog";
import avatar from "../assets/img/user.png";
import { useContext, useState } from "react";
import { postThread } from "@/services/threads";
import { ProfileContext } from "@/context/ProfileContext";

export function SidebarMenu() {
  const nav = useNavigate();
  const { profile } = useContext(ProfileContext)!;

  const [content, setContent] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [open, setOpen] = useState(false); // kontrol dialog

  function handleLogout() {
    localStorage.removeItem("token");
    nav("/login");
  }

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

    const form = new FormData();
    form.append("content", content);
    if (image) form.append("image", image);

    try {
      await postThread(form); // 🔥 otomatis masuk ke Threads via socket.io

      // reset form
      setContent("");
      setImage(null);
      setPreview(null);

      // tutup dialog setelah berhasil post
      setOpen(false);
    } catch (err) {
      console.error("Failed to post thread:", err);
    }
  }

  return (
    <div className="p-4 w-full h-full flex flex-col gap-5">
      <img src={logo} alt="Logo" width="100" />

      <div className="flex flex-col justify-between h-full">
        <ul className="text-white flex flex-col gap-6 w-full">
          <li>
            <Link to="/home" className="flex gap-2">
              <House /> Home
            </Link>
          </li>
          <li>
            <Link to="/home/search" className="flex gap-2">
              <UserRoundSearch /> Search
            </Link>
          </li>
          <li>
            <Link to="/home/follows" className="flex gap-2">
              <Heart /> Follows
            </Link>
          </li>
          <li>
            <Link to="/home/profile" className="flex gap-2">
              <CircleUserRound /> Profile
            </Link>
          </li>

          {/* CREATE POST */}
          <li>
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger className="w-full">
                <Button
                  variant="secondary"
                  className="bg-green-500 rounded-full w-full text-white cursor-pointer"
                >
                  Create Post
                </Button>
              </DialogTrigger>

              <DialogContent className="text-white bg-zinc-800 border-none">
                <DialogHeader>
                  <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                    {/* INPUT TEXT */}
                    <div className="flex items-center gap-4">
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
                        placeholder="What is happening?!"
                        className="bg-transparent outline-none w-full focus:border-b py-2"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                      />
                    </div>

                    {/* IMAGE UPLOAD + BUTTON */}
                    <div className="flex justify-between items-center">
                      <input
                        id="file-upload-sidebar"
                        type="file"
                        className="hidden"
                        accept="image/*"
                        onChange={handleImageChange}
                      />

                      <label htmlFor="file-upload-sidebar" className="cursor-pointer">
                        <ImagePlus className="text-green-500" />
                      </label>

                      <Button
                        variant="secondary"
                        type="submit"
                        className="bg-green-500 rounded-full cursor-pointer px-5 text-white"
                      >
                        Post
                      </Button>
                    </div>

                    {preview && (
                      <div className="relative w-40">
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
                </DialogHeader>
              </DialogContent>
            </Dialog>
          </li>
        </ul>

        {/* LOGOUT */}
        <button
          onClick={handleLogout}
          className="text-white text-left mt-4 cursor-pointer flex gap-2"
        >
          <LogOut /> Logout
        </button>
      </div>
    </div>
  );
}
