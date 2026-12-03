<script>
  import { useAuthState } from "$lib/states/authState.svelte.js";
  import { usePostState } from "$lib/states/postState.svelte.js";

  const postState = usePostState();
  const authState = useAuthState();

  let { communityId } = $props();

  const isOwner = (post) => {
    if (!authState.user) return false;
    return Number(authState.user.id) === Number(post.created_by);
  };
</script>

<ul class="space-y-4">
  {#each postState.getAll(communityId) as post (post.id)}
    <li class="p-4 border rounded-lg shadow-sm">
      <a href={`/communities/${communityId}/posts/${post.id}`} class="text-xl font-semibold text-blue-600 hover:underline">
        {post.title}
      </a>
      <div class="flex gap-4 mt-2 text-sm text-gray-500">
        <span>Upvotes: {post.upvotes ?? post.upvote_count ?? 0}</span>
        <span>Downvotes: {post.downvotes ?? post.downvote_count ?? 0}</span>
      </div>

      {#if authState.user}
        <div class="flex gap-2 mt-2">
          <button class="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm" type="button" onclick={() => postState.upvote(communityId, post.id)}>
            Upvote
          </button>
          <button class="bg-orange-500 hover:bg-orange-600 text-white px-3 py-1 rounded text-sm" type="button" onclick={() => postState.downvote(communityId, post.id)}>
            Downvote
          </button>
        </div>
      {/if}

      {#if isOwner(post)}
        <button class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm mt-2" type="button" onclick={() => postState.removePost(communityId, post.id)}>
          Remove
        </button>
      {/if}
    </li>
  {/each}
</ul>