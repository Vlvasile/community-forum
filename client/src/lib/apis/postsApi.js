import { authFetch } from "$lib/utils/fetchUtils.js";

import { API_URL } from "./config.js";

export const readPosts = async (communityId) => {
  const res = await fetch(`${API_URL}/communities/${communityId}/posts`);
  return await res.json();
};

export const readPost = async (communityId, postId) => {
  const res = await fetch(`${API_URL}/communities/${communityId}/posts/${postId}`);
  return await res.json();
};

export const createPost = async (communityId, { title, content }) => {
  const res = await authFetch(`${API_URL}/communities/${communityId}/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, content }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error ?? "Request failed");
  return data;
};

export const deletePost = async (communityId, postId) => {
  const res = await authFetch(`${API_URL}/communities/${communityId}/posts/${postId}`, {
    method: "DELETE",
  });
  return await res.json();
};

export const upvotePost = async (communityId, postId) => {
  const res = await authFetch(`${API_URL}/communities/${communityId}/posts/${postId}/upvote`, {
    method: "POST",
  });
  return await res.json();
};

export const downvotePost = async (communityId, postId) => {
  const res = await authFetch(`${API_URL}/communities/${communityId}/posts/${postId}/downvote`, {
    method: "POST",
  });
  return await res.json();
};

export const readHomepagePosts = async () => {
  const res = await fetch(`${API_URL}/homepage`);
  return await res.json();
};