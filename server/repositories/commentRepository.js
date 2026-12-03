import { sql } from "../database/database.js";

async function getCommentsByCommunityAndPost(communityId, postId) {
  const rows = await sql`
    SELECT p.*,
      COUNT(*) FILTER (WHERE v.vote = 'upvote') AS upvotes,
      COUNT(*) FILTER (WHERE v.vote = 'downvote') AS downvotes
    FROM posts p
    LEFT JOIN votes v ON v.post_id = p.id
    WHERE p.community_id = ${communityId} AND p.parent_post_id = ${postId}
    GROUP BY p.id
    ORDER BY p.id
  `;
  return rows.map(r => ({ ...r, upvotes: Number(r.upvotes), downvotes: Number(r.downvotes) }));
}

async function createComment(userId, communityId, postId, content) {
  const rows = await sql`
    INSERT INTO posts (community_id, parent_post_id, title, content, created_by)
    VALUES (${communityId}, ${postId}, NULL, ${content}, ${userId})
    RETURNING *
  `;
  return { ...rows[0], upvotes: 0, downvotes: 0 };
}

async function deleteComment(userId, communityId, postId, commentId) {
  const rows = await sql`
    DELETE FROM posts
    WHERE id = ${commentId} AND community_id = ${communityId}
      AND parent_post_id = ${postId} AND created_by = ${userId}
    RETURNING *
  `;
  return rows[0] ?? null;
}

export { getCommentsByCommunityAndPost, createComment, deleteComment };