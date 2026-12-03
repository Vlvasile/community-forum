import { readHomepagePosts } from "$lib/apis/postsApi.js";

let posts = $state([]);

export const initHomePage = async () => {
  const data = await readHomepagePosts();
  posts = data;
};

export const useHomePageState = () => {
  const getAll = () => posts;
  return { getAll };
};