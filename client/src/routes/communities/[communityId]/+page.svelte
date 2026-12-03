<script>
  import { onMount } from "svelte";
  import { page } from "$app/state";

  import { getCurrentCommunity, initCommunity } from "$lib/states/communityState.svelte.js";
  import { initCommunityPosts } from "$lib/states/postState.svelte.js";

  import PostForm from "$lib/components/posts/PostForm.svelte";
  import PostList from "$lib/components/posts/PostList.svelte";

  let communityId = $state(NaN);

  onMount(async () => {
    const id = Number(page.params.communityId);
    if (!Number.isNaN(id)) {
      await initCommunity(id);
      await initCommunityPosts(id);
      communityId = id;
    }
  });
</script>

<h1 class="text-3xl font-bold">{getCurrentCommunity()?.name ?? "Community"}</h1>
<p class="text-gray-600">{getCurrentCommunity()?.description ?? ""}</p>

{#if !Number.isNaN(communityId)}
  <PostForm {communityId} />
  <PostList {communityId} />
{/if}
