<script>
  import { useAuthState } from "$lib/states/authState.svelte.js";
  import { useCommentState } from "$lib/states/commentState.svelte.js";

  let { communityId, postId, comments = [] } = $props();

  const commentState = useCommentState();
  const authState = useAuthState();

  const isOwner = (comment) => {
    if (!authState.user) return false;
    return Number(authState.user.id) === Number(comment.created_by);
  };
</script>

<ul class="space-y-3">
  {#each comments as comment (comment.id)}
    <li class="p-3 border rounded-lg bg-gray-50">
      <span class="text-gray-800">{comment.content}</span>
      <div class="flex gap-4 mt-1 text-sm text-gray-500">
        <span>Upvotes: {comment.upvotes ?? comment.upvote_count ?? 0}</span>
        <span>Downvotes: {comment.downvotes ?? comment.downvote_count ?? 0}</span>
      </div>

      {#if authState.user}
        <div class="flex gap-2 mt-2">
          <button class="bg-green-500 hover:bg-green-600 text-white px-2 py-1 rounded text-xs" type="button" onclick={() => commentState.upvote(communityId, postId, comment.id)}>
            Upvote
          </button>
          <button class="bg-orange-500 hover:bg-orange-600 text-white px-2 py-1 rounded text-xs" type="button" onclick={() => commentState.downvote(communityId, postId, comment.id)}>
            Downvote
          </button>
        </div>
      {/if}

      {#if isOwner(comment)}
        <button class="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded text-xs mt-2" type="button" onclick={() => commentState.removeComment(communityId, postId, comment.id)}>
          Remove
        </button>
      {/if}
    </li>
  {/each}
</ul>