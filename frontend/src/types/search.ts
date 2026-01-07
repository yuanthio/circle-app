export interface SearchUserType {
  id: number;
  username: string;
  name: string | null;
  avatar?: string | null;
  followers: number;
  is_following: boolean; 
}
