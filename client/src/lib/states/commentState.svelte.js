import {
  readComments,
  createComment,
  deleteComment,
  upvoteComment,
  downvoteComment,
} from "$lib/apis/commentsApi.js";

let commentState = $state({});

export const initComments = async (communityId, postId) => {
  const data = await readComments(communityId, postId);
  commentState = { ...commentState, [postId]: data };
};

export const useCommentState = () => {
  const getAll = (postId) => {
    return commentState[postId] || [];
  };

  const addComment = async (communityId, postId, { content }) => {
    const newComment = await createComment(communityId, postId, { content });
    commentState = {
      ...commentState,
      [postId]: [...(commentState[postId] || []), newComment],
    };
    return newComment;
  };

  const removeComment = async (communityId, postId, commentId) => {
    await deleteComment(communityId, postId, commentId);
    commentState = {
      ...commentState,
      [postId]: (commentState[postId] || []).filter(
        (c) => Number(c.id) !== Number(commentId)
      ),
    };
  };

  const replaceComment = (postId, updatedComment) => {
    commentState = {
      ...commentState,
      [postId]: (commentState[postId] || []).map((comment) =>
        Number(comment.id) === Number(updatedComment.id) ? updatedComment : comment
      ),
    };

    return updatedComment;
  };

  const upvote = async (communityId, postId, commentId) => {
    const updatedComment = await upvoteComment(communityId, postId, commentId);
    return replaceComment(postId, updatedComment);
  };

  const downvote = async (communityId, postId, commentId) => {
    const updatedComment = await downvoteComment(communityId, postId, commentId);
    return replaceComment(postId, updatedComment);
  };

  return { getAll, addComment, removeComment, upvote, downvote };
};
