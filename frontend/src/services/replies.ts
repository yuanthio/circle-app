import { api } from "./api";

export async function getReplies(threadId: number) {
  const res = await api.get(`/reply?thread_id=${threadId}`);
  return res.data;
}

export async function postReply(formData: FormData, threadId: number) {
  const res = await api.post(`/reply?thread_id=${threadId}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
}