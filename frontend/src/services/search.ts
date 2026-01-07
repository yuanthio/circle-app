import { api } from "./api";

export async function searchUsersService(keyword: string) {
  const res = await api.get(`/search?keyword=${keyword}`);
  return res.data.data.users;
}