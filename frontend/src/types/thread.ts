export type ThreadType = {
  id: number;
  content: string;
  image?: string;
  created_at: string;
  created_by_thread: {
    full_name: string | null;
    username: string;
    photo_profile: string | null;
  };
  likes_count: number;
  liked_by_user: boolean;
  replies_count: number;
};