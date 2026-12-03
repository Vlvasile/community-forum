import * as communityRepository from "../repositories/communityRepository.js";

const parseId = (value) => {
  const n = Number(value);
  return Number.isInteger(n) ? n : null;
};

const listCommunities = async (c) => {
  const communities = await communityRepository.listCommunities();
  return c.json(communities);
};

const getCommunity = async (c) => {
  const id = parseId(c.req.param("communityId"));
  if (id === null) return c.json({ error: "Invalid id" }, 400);
  const community = await communityRepository.getCommunity(id);
  if (!community) {
    return c.json({ error: "Community not found" }, 404);
  }
  return c.json(community);
};

const createCommunity = async (c) => {
  const user = c.get("user");
  const data = await c.req.json().catch(() => ({}));
  const name = String(data?.name ?? "").trim();
  const description = String(data?.description ?? "").trim() || null;
  if (!name) return c.json({ error: "name is required" }, 400);

  try {
    const created = await communityRepository.createCommunity(user.id, { name, description });
    return c.json(created, 201);
  } catch (_err) {
    return c.json({ error: "Could not create community (the name may already be taken)" }, 400);
  }
};

const deleteCommunity = async (c) => {
  const user = c.get("user");
  const id = parseId(c.req.param("communityId"));
  if (id === null) return c.json({ error: "Invalid id" }, 400);
  const deleted = await communityRepository.deleteCommunity(user.id, id);
  if (!deleted) {
    return c.json({ error: "Community not found" }, 404);
  }
  return c.json(deleted);
};

export { listCommunities, getCommunity, createCommunity, deleteCommunity };
