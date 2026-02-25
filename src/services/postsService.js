import api from "./api";

export const fetchPosts = async () => {
  const res = await api.get("/posts");
  return res.data;
};

export const removePost = async (postId) => {
  const res = await api.delete(`/posts/${postId}`);
  return res.data;
};


export const updatePost = async (postId, payload) => {
  const res = await api.put(`/posts/${postId}`, payload);
  return res.data;
};