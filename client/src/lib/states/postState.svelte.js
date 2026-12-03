import {
  readPosts,
  readPost,
  createPost,
  deletePost,
  upvotePost,
  downvotePost,
} from "$lib/apis/postsApi.js";

let postState = $state({});
let currentPost = $state(null);

export const initCommunityPosts = async (communityId) => {
  const data = await readPosts(communityId);
  postState = { ...postState, [communityId]: data };
};

export const initPost = async (communityId, postId) => {
  const data = await readPost(communityId, postId);
  currentPost = data;
};

export const getCurrentPost = () => currentPost;

export const usePostState = () => {
  const getAll = (communityId) => {
    return postState[communityId] || [];
  };

  const getOne = (communityId, postId) => {
    const posts = postState[communityId] || [];
    return posts.find((p) => Number(p.id) === Number(postId));
  };

  const addPost = async (communityId, { title, content }) => {
    const newPost = await createPost(communityId, { title, content });
    postState = {
      ...postState,
      [communityId]: [...(postState[communityId] || []), newPost],
    };
    return newPost;
  };

  const removePost = async (communityId, postId) => {
    await deletePost(communityId, postId);
    postState = {
      ...postState,
      [communityId]: (postState[communityId] || []).filter(
        (p) => Number(p.id) !== Number(postId)
      ),
    };
  };

  const replacePost = (communityId, updatedPost) => {
    postState = {
      ...postState,
      [communityId]: (postState[communityId] || []).map((post) =>
        Number(post.id) === Number(updatedPost.id) ? updatedPost : post
      ),
    };

    if (currentPost && Number(currentPost.id) === Number(updatedPost.id)) {
      currentPost = updatedPost;
    }

    return updatedPost;
  };

  const upvote = async (communityId, postId) => {
    const updatedPost = await upvotePost(communityId, postId);
    return replacePost(communityId, updatedPost);
  };

  const downvote = async (communityId, postId) => {
    const updatedPost = await downvotePost(communityId, postId);
    return replacePost(communityId, updatedPost);
  };

  return { getAll, getOne, addPost, removePost, upvote, downvote };
};