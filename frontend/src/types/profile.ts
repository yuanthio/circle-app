export interface ProfileType {
  id: number;
  username: string;
  name: string;
  photo_profile: string | null;
  cover_photo: string | null;       
  bio: string;
  follower_count: number;
  following_count: number;
}
