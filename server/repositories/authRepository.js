import { sql } from "../database/database.js";

const create = async (email, passwordHash) => {
  const result = await sql`
    INSERT INTO users (email, password_hash)
    VALUES (${email}, ${passwordHash})
    RETURNING id, email
  `;
  return result[0];
};

const findByEmail = async (email) => {
  const result = await sql`
    SELECT * FROM users
    WHERE lower(trim(email)) = lower(trim(${email}))
    LIMIT 1
  `;
  return result[0];
};

export { create, findByEmail };