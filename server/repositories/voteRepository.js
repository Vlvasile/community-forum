import { sql } from "../database/database.js";

async function upsertVote(userId, postId, voteType) {
  await sql`
    INSERT INTO votes (user_id, post_id, vote)
    VALUES (${userId}, ${postId}, ${voteType})
    ON CONFLICT (user_id, post_id) DO UPDATE SET vote = EXCLUDED.vote
  `;
}

async function getVoteCounts(postId) {
  const rows = await sql`
    SELECT
      COUNT(*) FILTER (WHERE vote = 'upvote') AS upvotes,
      COUNT(*) FILTER (WHERE vote = 'downvote') AS downvotes
    FROM votes WHERE post_id = ${postId}
  `;
  return {
    upvotes: Number(rows[0].upvotes),
    downvotes: Number(rows[0].downvotes),
  };
}

export { upsertVote, getVoteCounts };
