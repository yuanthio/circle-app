export type FollowUserType = {
  id: number;
  username: string;
  name: string | null;
  avatar: string | null;
  is_following?: boolean;
  followersCount?: number;       
  isFriendOfFriend?: boolean;   
};
