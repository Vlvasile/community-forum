import * as jwt from "@hono/hono/jwt";
import { hash, verify } from "scrypt";
import * as authRepository from "../repositories/authRepository.js";
import { JWT_SECRET } from "../config.js";

const readCredentials = async (c) => {
  const data = await c.req.json().catch(() => ({}));
  const email = String(data?.email ?? "").trim().toLowerCase();
  const password = String(data?.password ?? "");
  return { email, password };
};

const register = async (c) => {
  const { email, password } = await readCredentials(c);
  if (!email || password.length < 4) {
    return c.json({ error: "A valid email and a password of at least 4 characters are required." }, 400);
  }

  try {
    await authRepository.create(email, hash(password));
  } catch (_e) {
    // Ignore errors (e.g. duplicate email) so the response does not reveal whether an account exists
  }
  return c.json({ message: "Registration complete. You can now log in." });
};

const login = async (c) => {
  const { email, password } = await readCredentials(c);

  const user = email ? await authRepository.findByEmail(email) : null;
  if (!user || !verify(password, user.password_hash)) {
    return c.json({ error: "Incorrect email or password." }, 401);
  }

  const payload = { id: user.id, email: user.email };
  const token = await jwt.sign(payload, JWT_SECRET);

  return c.json({
    message: "Login successful!",
    user: payload,
    token,
  });
};

export { register, login };
