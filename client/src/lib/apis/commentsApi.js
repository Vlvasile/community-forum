import { authFetch } from "$lib/utils/fetchUtils.js";

import { API_URL } from "./config.js";

export const readComments = async (communityId, postId) => {
  const res = await fetch(`${API_URL}/communities/${communityId}/posts/${postId}/comments`);
  return await res.json();
};

export const createComment = async (communityId, postId, { content }) => {
  const res = await authFetch(`${API_URL}/communities/${communityId}/posts/${postId}/comments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error ?? "Request failed");
  return data;
};

export const deleteComment = async (communityId, postId, commentId) => {
  const res = await authFetch(
    `${API_URL}/communities/${communityId}/posts/${postId}/comments/${commentId}`,
    { method: "DELETE" }
  );
  return await res.json();
};

export const upvoteComment = async (communityId, postId, commentId) => {
  const res = await authFetch(
    `${API_URL}/communities/${communityId}/posts/${postId}/comments/${commentId}/upvote`,
    { method: "POST" }
  );
  return await res.json();
};

export const downvoteComment = async (communityId, postId, commentId) => {
  const res = await authFetch(
    `${API_URL}/communities/${communityId}/posts/${postId}/comments/${commentId}/downvote`,
    { method: "POST" }
  );
  return await res.json();
};
