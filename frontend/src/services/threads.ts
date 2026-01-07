import { api } from "./api";

export const getThreads = async () => {
  const res = await api.get("/threads");
  return res.data.data;
};

export async function getThreadDetail(id: number) {
  const res = await api.get(`/thread/${id}`);
  return res.data;
}

export const postThread = async (formData: FormData) => {
  const res = await api.post("/threads", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

export async function likeThread(id: number) {
  const res = await api.post(`/threads/${id}/like`);
  return res.data;
}

export async function unlikeThread(id: number) {
  const res = await api.delete(`/threads/${id}/like`);
  return res.data;
}
