<script>
  import { useAuthState } from "$lib/states/authState.svelte.js";
  import { useCommentState } from "$lib/states/commentState.svelte.js";

  let { communityId, postId } = $props();
  const commentState = useCommentState();
  const authState = useAuthState();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const content = (new FormData(form).get("content") ?? "").toString().trim();
    if (!content) return;
    await commentState.addComment(communityId, postId, { content });
    form.reset();
  };
</script>

{#if authState.user}
  <form onsubmit={handleSubmit} class="my-6 space-y-3">
    <label class="label">
      <span class="label-text">Comment</span>
      <textarea class="textarea" name="content" placeholder="Comment content" required></textarea>
    </label>
    <button class="btn preset-filled-primary-500" type="submit">Add comment</button>
  </form>
{/if}
