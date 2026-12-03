import { sql } from "../database/database.js";

const listCommunities = async () => {
  return await sql`SELECT * FROM communities ORDER BY created_at DESC`;
};

const getCommunity = async (id) => {
  const result = await sql`SELECT * FROM communities WHERE id = ${id}`;
  return result[0];
};

const createCommunity = async (userId, community) => {
  const result = await sql`
    INSERT INTO communities (name, description, created_by)
    VALUES (${community.name}, ${community.description}, ${userId})
    RETURNING *
  `;
  return result[0];
};

const deleteCommunity = async (userId, id) => {
  const result = await sql`
    DELETE FROM communities
    WHERE id = ${id} AND created_by = ${userId}
    RETURNING *
  `;
  return result[0];
};

export { listCommunities, getCommunity, createCommunity, deleteCommunity };