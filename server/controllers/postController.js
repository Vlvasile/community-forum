import * as postRepository from "../repositories/postRepository.js";
import * as voteRepository from "../repositories/voteRepository.js";

function parseId(value) {
  const n = Number(value);
  return Number.isInteger(n) ? n : null;
}

async function listPosts(c) {
  const communityId = parseId(c.req.param("communityId"));
  if (communityId === null) return c.json({ error: "Invalid id" }, 400);
  return c.json(await postRepository.getPostsByCommunityId(communityId));
}

async function getPost(c) {
  const communityId = parseId(c.req.param("communityId"));
  const postId = parseId(c.req.param("postId"));
  if (communityId === null || postId === null) return c.json({ error: "Invalid id" }, 400);
  const post = await postRepository.getPostByCommunityIdAndPostId(communityId, postId);
  if (!post) return c.json({ error: "Post not found" }, 404);
  return c.json(post);
}

async function createPost(c) {
  const user = c.get("user");
  const communityId = parseId(c.req.param("communityId"));
  if (communityId === null) return c.json({ error: "Invalid id" }, 400);
  const data = await c.req.json();
  const title = data?.title ?? null;
  const content = (data?.content ?? "").trim();
  if (!content) return c.json({ error: "content is required" }, 400);
  try {
    const created = await postRepository.createPost(user.id, communityId, title, content);
    return c.json(created, 201);
  } catch (_err) {
    return c.json({ error: "Could not create post" }, 400);
  }
}

async function deletePost(c) {
  const user = c.get("user");
  const communityId = parseId(c.req.param("communityId"));
  const postId = parseId(c.req.param("postId"));
  if (communityId === null || postId === null) return c.json({ error: "Invalid id" }, 400);
  const deleted = await postRepository.deletePostByCommunityIdAndPostId(user.id, communityId, postId);
  if (!deleted) return c.json({ error: "Post not found" }, 404);
  return c.json(deleted);
}

async function upvotePost(c) {
  const user = c.get("user");
  const postId = parseId(c.req.param("postId"));
  const communityId = parseId(c.req.param("communityId"));
  if (postId === null || communityId === null) return c.json({ error: "Invalid id" }, 400);
  await voteRepository.upsertVote(user.id, postId, "upvote");
  const post = await postRepository.getPostByCommunityIdAndPostId(communityId, postId);
  if (!post) return c.json({ error: "Post not found" }, 404);
  return c.json(post);
}

async function downvotePost(c) {
  const user = c.get("user");
  const postId = parseId(c.req.param("postId"));
  const communityId = parseId(c.req.param("communityId"));
  if (postId === null || communityId === null) return c.json({ error: "Invalid id" }, 400);
  await voteRepository.upsertVote(user.id, postId, "downvote");
  const post = await postRepository.getPostByCommunityIdAndPostId(communityId, postId);
  if (!post) return c.json({ error: "Post not found" }, 404);
  return c.json(post);
}

async function getHomepage(c) {
  const posts = await postRepository.getHomepagePosts();
  return c.json(posts);
}

export { listPosts, getPost, createPost, deletePost, upvotePost, downvotePost, getHomepage };