// communityState.svelte.js
import {
  getAllCommunities,
  getCommunityById,
  createCommunity as apiCreateCommunity,
  deleteCommunityById,
} from "$lib/apis/communitiesApi.js";

let communities = $state([]);
let community = $state(null);

export function getCommunities() {
  return communities;
}

export function getCurrentCommunity() {
  return community;
}

export async function initCommunities() {
  const data = await getAllCommunities();
  communities = data;
}

export async function initCommunity(communityId) {
  const data = await getCommunityById(communityId);
  community = data;
}

export async function addCommunity({ name, description }) {
  const created = await apiCreateCommunity({ name, description });
  communities = [...communities, created];
  return created;
}

export async function removeCommunity(communityId) {
  await deleteCommunityById(communityId);
  communities = communities.filter((c) => Number(c.id) !== Number(communityId));
  return communityId;
}

export const communityState = {
  get communities() { return communities; },
  get community() { return community; },
};