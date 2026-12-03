import { sql } from "../database/database.js";

async function getPostsByCommunityId(communityId) {
  const posts = await sql`
    SELECT p.*,
      COUNT(*) FILTER (WHERE v.vote = 'upvote') AS upvotes,
      COUNT(*) FILTER (WHERE v.vote = 'downvote') AS downvotes
    FROM posts p
    LEFT JOIN votes v ON v.post_id = p.id
    WHERE p.community_id = ${communityId} AND p.parent_post_id IS NULL
    GROUP BY p.id
    ORDER BY p.id
  `;
  return posts.map(p => ({ ...p, upvotes: Number(p.upvotes), downvotes: Number(p.downvotes) }));
}

async function getPostByCommunityIdAndPostId(communityId, postId) {
  const rows = await sql`
    SELECT p.*,
      COUNT(*) FILTER (WHERE v.vote = 'upvote') AS upvotes,
      COUNT(*) FILTER (WHERE v.vote = 'downvote') AS downvotes
    FROM posts p
    LEFT JOIN votes v ON v.post_id = p.id
    WHERE p.community_id = ${communityId} AND p.id = ${postId} AND p.parent_post_id IS NULL
    GROUP BY p.id
  `;
  if (!rows[0]) return null;
  return { ...rows[0], upvotes: Number(rows[0].upvotes), downvotes: Number(rows[0].downvotes) };
}

async function createPost(userId, communityId, title, content) {
  const rows = await sql`
    INSERT INTO posts (community_id, title, content, created_by)
    VALUES (${communityId}, ${title}, ${content}, ${userId})
    RETURNING *
  `;
  return { ...rows[0], upvotes: 0, downvotes: 0 };
}

async function deletePostByCommunityIdAndPostId(userId, communityId, postId) {
  const rows = await sql`
    DELETE FROM posts
    WHERE community_id = ${communityId} AND id = ${postId}
      AND parent_post_id IS NULL AND created_by = ${userId}
    RETURNING *
  `;
  return rows[0] ?? null;
}

async function getHomepagePosts() {
  const rows = await sql`
    SELECT p.*,
      (SELECT COUNT(*) FROM votes WHERE post_id = p.id AND vote = 'upvote') AS upvotes,
      (SELECT COUNT(*) FROM votes WHERE post_id = p.id AND vote = 'downvote') AS downvotes,
      (SELECT COUNT(*) FROM posts WHERE parent_post_id = p.id) AS comments
    FROM posts p
    WHERE p.parent_post_id IS NULL
      AND p.created_at >= NOW() - INTERVAL '3 days'
    ORDER BY p.created_at DESC
  `;
  return rows.map(r => ({
    ...r,
    upvotes: Number(r.upvotes),
    downvotes: Number(r.downvotes),
    comments: Number(r.comments),
  }));
}

export {
  getPostsByCommunityId,
  getPostByCommunityIdAndPostId,
  createPost,
  deletePostByCommunityIdAndPostId,
  getHomepagePosts,
};