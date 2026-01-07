import { api } from "../services/api";
import type { ProfileType } from "../types/profile";

export async function getProfile(): Promise<ProfileType> {
  const res = await api.get("/profile");
  return res.data;
}

export async function getMyThreads() {
  const res = await api.get("/profile/threads");
  return res.data.threads;
}

export async function updateProfile(formData: FormData): Promise<ProfileType> {
  const token = localStorage.getItem("verifyToken");
  const res = await api.put("/profile", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      authorization: `Bearer ${token}`,
    },
  });
  return res.data.data;
}
