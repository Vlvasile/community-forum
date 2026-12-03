<script>
  import { onMount } from "svelte";
  import CommunityForm from "$lib/components/communities/CommunityForm.svelte";
  import CommunityList from "$lib/components/communities/CommunityList.svelte";
  import {
    addCommunity,
    communityState,
    initCommunities,
    removeCommunity,
  } from "$lib/states/communityState.svelte.js";

  onMount(async () => {
    await initCommunities();
  });
</script>

<h1 class="text-3xl font-bold mb-6">Communities</h1>

<CommunityForm onAdd={addCommunity} />

<CommunityList communities={communityState.communities} onRemove={removeCommunity} />
