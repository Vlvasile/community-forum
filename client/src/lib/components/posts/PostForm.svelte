<script>
  import { useAuthState } from "$lib/states/authState.svelte.js";
  import { usePostState } from "$lib/states/postState.svelte.js";

  let { communityId } = $props();
  const postState = usePostState();
  const authState = useAuthState();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const title = (fd.get("title") ?? "").toString().trim();
    const content = (fd.get("content") ?? "").toString().trim();
    if (!title || !content) return;
    await postState.addPost(communityId, { title, content });
    form.reset();
  };
</script>

{#if authState.user}
  <form onsubmit={handleSubmit} class="card p-4 my-6 space-y-3 border border-gray-200">
    <h2 class="text-lg font-semibold">New post</h2>
    <label class="label">
      <span class="label-text">Title</span>
      <input class="input" type="text" name="title" placeholder="Post title" required />
    </label>
    <label class="label">
      <span class="label-text">Content</span>
      <textarea class="textarea" name="content" placeholder="Post content" required></textarea>
    </label>
    <button class="btn preset-filled-primary-500" type="submit">Add post</button>
  </form>
{/if}
