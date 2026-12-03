import * as commentRepository from "../repositories/commentRepository.js";
import * as voteRepository from "../repositories/voteRepository.js";

function parseId(value) {
  const n = Number(value);
  return Number.isInteger(n) ? n : null;
}

async function listComments(c) {
  const communityId = parseId(c.req.param("communityId"));
  const postId = parseId(c.req.param("postId"));
  if (communityId === null || postId === null) return c.json({ error: "Invalid id" }, 400);
  return c.json(await commentRepository.getCommentsByCommunityAndPost(communityId, postId));
}

async function createComment(c) {
  const user = c.get("user");
  const communityId = parseId(c.req.param("communityId"));
  const postId = parseId(c.req.param("postId"));
  if (communityId === null || postId === null) return c.json({ error: "Invalid id" }, 400);
  const data = await c.req.json();
  const content = (data?.content ?? "").trim();
  if (!content) return c.json({ error: "content is required" }, 400);
  try {
    const created = await commentRepository.createComment(user.id, communityId, postId, content);
    return c.json(created, 201);
  } catch (_err) {
    return c.json({ error: "Could not create comment" }, 400);
  }
}

async function deleteComment(c) {
  const user = c.get("user");
  const communityId = parseId(c.req.param("communityId"));
  const postId = parseId(c.req.param("postId"));
  const commentId = parseId(c.req.param("commentId"));
  if (communityId === null || postId === null || commentId === null) return c.json({ error: "Invalid id" }, 400);
  const deleted = await commentRepository.deleteComment(user.id, communityId, postId, commentId);
  if (!deleted) return c.json({ error: "Comment not found" }, 404);
  return c.json(deleted);
}

async function upvoteComment(c) {
  const user = c.get("user");
  const communityId = parseId(c.req.param("communityId"));
  const postId = parseId(c.req.param("postId"));
  const commentId = parseId(c.req.param("commentId"));
  if (communityId === null || postId === null || commentId === null) return c.json({ error: "Invalid id" }, 400);
  await voteRepository.upsertVote(user.id, commentId, "upvote");
  const comments = await commentRepository.getCommentsByCommunityAndPost(communityId, postId);
  const comment = comments.find(c => c.id === commentId);
  if (!comment) return c.json({ error: "Comment not found" }, 404);
  return c.json(comment);
}

async function downvoteComment(c) {
  const user = c.get("user");
  const communityId = parseId(c.req.param("communityId"));
  const postId = parseId(c.req.param("postId"));
  const commentId = parseId(c.req.param("commentId"));
  if (communityId === null || postId === null || commentId === null) return c.json({ error: "Invalid id" }, 400);
  await voteRepository.upsertVote(user.id, commentId, "downvote");
  const comments = await commentRepository.getCommentsByCommunityAndPost(communityId, postId);
  const comment = comments.find(c => c.id === commentId);
  if (!comment) return c.json({ error: "Comment not found" }, 404);
  return c.json(comment);
}

export { listComments, createComment, deleteComment, upvoteComment, downvoteComment };