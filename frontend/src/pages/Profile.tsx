import { Button } from "../components/ui/button";
import { useProfile } from "@/hooks/useProfile";
import imgCover from "../assets/img/bg-cover.jpg";
import imgProfile from "../assets/img/user.png";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ImagePlus } from "lucide-react";

import { InputFloatingLabel } from "../components/InputFloatingLabel";
import { TextareaFloatingLabel } from "../components/TextareaFloatingLabel";
import { useEffect, useState } from "react";
import TabProfile from "@/components/TabProfile";
import MyThreadsMedia from "@/components/MyThreadsMedia";
import MyThreads from "@/components/MyThreads";

export default function Profile() {
  const { profile, threads, updateProfile: ctxUpdateProfile } = useProfile();

  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [newAvatar, setNewAvatar] = useState<File | null>(null);
  const [newCover, setNewCover] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | undefined>(
    undefined
  );
  const [coverPreview, setCoverPreview] = useState<string | undefined>(
    undefined
  );
  const [active, setActive] = useState("allpost");

  useEffect(() => {
    if (!open || !profile) return;

    setName(profile.name);
    setUsername(profile.username);
    setBio(profile.bio);
    setAvatarPreview(undefined);
    setCoverPreview(undefined);
    setNewAvatar(null);
    setNewCover(null);
  }, [open, profile]);

  function handleAvatar(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setNewAvatar(file);
    setAvatarPreview(URL.createObjectURL(file));
  }

  function handleCover(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setNewCover(file);
    setCoverPreview(URL.createObjectURL(file));
  }

  async function saveChanges() {
    const form = new FormData();
    form.append("full_name", name);
    form.append("username", username);
    form.append("bio", bio);
    if (newAvatar) form.append("photo_profile", newAvatar);
    if (newCover) form.append("cover_photo", newCover);

    await ctxUpdateProfile(form);
    setOpen(false);
  }

  if (!profile) return null;

  return (
    <div>
      <div className="p-4">
        <h3 className="text-lg mb-4 text-white font-semibold">
          ✨{profile.name}✨
        </h3>

        <div className="relative">
          <img
            src={
              profile.cover_photo
                ? `http://localhost:3000${profile.cover_photo}`
                : imgCover
            }
            alt="cover"
            className="rounded-md w-full h-45 object-cover"
          />

          <img
            src={
              profile.photo_profile
                ? `http://localhost:3000${profile.photo_profile}`
                : imgProfile
            }
            alt="avatar"
            className="absolute bottom-5 start-6 w-20 h-20 object-cover rounded-full border-4 border-zinc-900"
          />

          <div className="flex justify-end py-2">
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button
                  variant="outline"
                  className="cursor-pointer border bg-transparent text-white rounded-full"
                >
                  Edit Profile
                </Button>
              </DialogTrigger>

              <DialogContent
                forceMount
                className="bg-zinc-800 text-white max-h-[85vh] overflow-y-auto scrollbar-hide border-none"
              >
                <DialogHeader className="mb-2">
                  <DialogTitle>Edit profile</DialogTitle>

                  <div className="relative">
                    <img
                      src={
                        coverPreview
                          ? coverPreview
                          : profile.cover_photo
                          ? `http://localhost:3000${profile.cover_photo}`
                          : imgCover
                      }
                      className="rounded-md w-full h-35 object-cover"
                      alt="cover"
                    />

                    <input
                      type="file"
                      id="cover-input"
                      accept="image/*"
                      className="hidden"
                      onChange={handleCover}
                    />
                    <label
                      htmlFor="cover-input"
                      className="absolute top-2 right-2 rounded-full bg-zinc-700 p-2 cursor-pointer"
                    >
                      <ImagePlus />
                    </label>

                    <div className="absolute -bottom-12 start-8 w-25 h-25 rounded-full border-4 border-zinc-800">
                      <div className="relative w-full h-full">
                        <img
                          src={
                            avatarPreview
                              ? avatarPreview
                              : profile.photo_profile
                              ? `http://localhost:3000${profile.photo_profile}`
                              : imgProfile
                          }
                          className="w-full h-full rounded-full object-cover"
                          alt="avatar"
                        />

                        <input
                          id="avatar-input"
                          type="file"
                          className="hidden"
                          accept="image/*"
                          onChange={handleAvatar}
                        />
                        <label
                          htmlFor="avatar-input"
                          className="absolute inset-0 flex items-center justify-center cursor-pointer rounded-full"
                        >
                          <div className="flex justify-center items-center rounded-full p-1 w-10 h-10 bg-zinc-700">
                            <ImagePlus className="text-white w-full" />
                          </div>
                        </label>
                      </div>
                    </div>
                  </div>
                </DialogHeader>

                <div className="text-white flex flex-col gap-4 mt-12">
                  <InputFloatingLabel
                    label="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <InputFloatingLabel
                    label="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                  <TextareaFloatingLabel
                    label="Bio"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                  />
                </div>

                <DialogFooter>
                  <Button
                    onClick={saveChanges}
                    type="button"
                    variant="secondary"
                    className="bg-green-500 text-white rounded-full px-7 cursor-pointer"
                  >
                    Save
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="text-white mt-2 mb-4">
          <h2 className="font-semibold">✨{profile.name}✨</h2>
          <div className="mb-2 flex flex-col gap-1">
            <p className="text-zinc-400">@{profile.username}</p>
            <p>{profile.bio || "No bio set"}</p>
          </div>
          <div className="flex gap-4">
            <div className="flex gap-2">
              <p className="font-semibold">{profile.following_count}</p>
              <p className="text-zinc-400">Following</p>
            </div>
            <div className="flex gap-2">
              <p className="font-semibold">{profile.follower_count}</p>
              <p className="text-zinc-400">Followers</p>
            </div>
          </div>
        </div>
      </div>
      <TabProfile active={active} setActive={setActive} />
      {active === "allpost" && <MyThreads data={threads} />}
      {active === "media" && <MyThreadsMedia data={threads} />}
    </div>
  );
}
