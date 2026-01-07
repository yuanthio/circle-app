import { useEffect, useState } from "react";
import { ProfileContext } from "./ProfileContext";
import { getProfile } from "@/services/profile";
import type { ProfileType } from "@/types/profile";
import { useAuth } from "@/hooks/useAuth";
import { socket } from "@/services/socket";
import { updateProfile as apiUpdateProfile } from "@/services/profile";
import { getMyThreads } from "@/services/profile";

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const { token, loading: authLoading } = useAuth();

  const [profile, setProfile] = useState<ProfileType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [threads, setThreads] = useState<any[]>([]);

  async function fetchProfile() {
    if (!token) return;
    try {
      setLoading(true);
      const data = await getProfile();
      setProfile(data);
      setError(null);
    } catch {
      setError("Failed to load profile");
    } finally {
      setLoading(false);
    }
  }

  async function updateProfile(data: FormData) {
    try {
      const updated = await apiUpdateProfile(data);
      setProfile({
        ...updated,
        photo_profile: updated.photo_profile,
        cover_photo: updated.cover_photo,
      });
    } catch (err) {
      console.error("Update profile failed");
    }
  }

  async function fetchMyThreads() {
    try {
      const data = await getMyThreads();
      setThreads(data);
    } catch (err) {
      console.error("Failed to load threads");
    }
  }

  useEffect(() => {
    if (!authLoading && token) {
      fetchProfile();
      fetchMyThreads();
    }
  }, [authLoading, token]);

  useEffect(() => {
    const handleFollowUpdate = async () => {
      await fetchProfile();
    };

    socket.on("follow:update", handleFollowUpdate);
    return () => {
      socket.off("follow:update", handleFollowUpdate);
    };
  }, [token]);

  useEffect(() => {
    if (!token) return;

    const handleProfileUpdate = ({
      userId: updatedUserId,
      updatedData,
    }: any) => {
      setProfile((prev) => {
        if (!prev) return prev;
        if (prev.id === updatedUserId) {
          return { ...prev, ...updatedData };
        }
        return prev;
      });
    };

    socket.on("profile:update", handleProfileUpdate);

    return () => {
      socket.off("profile:update", handleProfileUpdate);
    };
  }, [token]);

  return (
    <ProfileContext.Provider
      value={{
        profile,
        loading,
        error,
        fetchProfile,
        updateProfile,
        threads, // ⬅ KIRIM
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
}
