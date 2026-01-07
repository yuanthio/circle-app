import { api } from "./api";

export async function getFollowers() {
  const res = await api.get("/follows?type=followers");
  return res.data.data.followers;
}

export async function getFollowing() {
  const res = await api.get("/follows?type=following");
  return res.data.data.following;
}

export async function followUserService(userId: number) {
  return api.post("/follows", { followed_user_id: userId });
}

export async function unfollowUserService(userId: number) {
  return api.delete("/follows", { data: { followed_id: userId } });
}

export async function getSuggestedFollows() {
  const res = await api.get("/follows/suggested");
  return res.data.data.suggested;
}