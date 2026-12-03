<script>
  import { useHomePageState } from "$lib/states/homePageState.svelte.js";
  const homePageState = useHomePageState();
</script>

<ul class="space-y-4">
  {#each homePageState.getAll() as post (post.id)}
    <li class="p-4 border rounded-lg shadow-sm">
      <a href={`/communities/${post.community_id}/posts/${post.id}`} class="text-xl font-semibold text-blue-600 hover:underline">
        {post.title}
      </a>
      <p class="text-gray-700 mt-2">{post.content}</p>
      <div class="flex gap-4 mt-2 text-sm text-gray-500">
        <span>Upvotes: {post.upvotes ?? 0}</span>
        <span>Downvotes: {post.downvotes ?? 0}</span>
        <span>Comments: {post.comments ?? 0}</span>
      </div>
    </li>
  {/each}
</ul>