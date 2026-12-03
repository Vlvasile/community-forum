<script>
  import { useAuthState } from "$lib/states/authState.svelte.js";

  let { communities, onRemove } = $props();
  const authState = useAuthState();

  const isOwner = (community) =>
    authState.user && Number(authState.user.id) === Number(community.created_by);
</script>

<ul class="space-y-3">
  {#each communities as community (community.id)}
    <li class="p-4 border rounded-lg shadow-sm flex items-start justify-between gap-4">
      <div>
        <a href="/communities/{community.id}" class="text-lg font-semibold text-blue-600 hover:underline">
          {community.name}
        </a>
        {#if community.description}
          <p class="text-gray-600 text-sm">{community.description}</p>
        {/if}
      </div>
      {#if isOwner(community)}
        <button class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm" type="button" onclick={() => onRemove(community.id)}>
          Remove
        </button>
      {/if}
    </li>
  {:else}
    <li class="text-gray-500">No communities yet.</li>
  {/each}
</ul>
