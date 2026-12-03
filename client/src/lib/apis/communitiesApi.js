import { API_URL } from "./config.js";
import { authFetch } from "$lib/utils/fetchUtils.js";

const getAllCommunities = async () => {
  const res = await fetch(`${API_URL}/communities`);
  return await res.json();
};

const getCommunityById = async (id) => {
  const res = await fetch(`${API_URL}/communities/${id}`);
  return await res.json();
};

const createCommunity = async (community) => {
  const res = await authFetch(`${API_URL}/communities`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(community),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error ?? "Request failed");
  return data;
};

const deleteCommunityById = async (id) => {
  return await authFetch(`${API_URL}/communities/${id}`, {
    method: "DELETE",
  });
};

export { getAllCommunities, getCommunityById, createCommunity, deleteCommunityById };