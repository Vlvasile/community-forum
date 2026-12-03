<script>
  import { useAuthState } from "$lib/states/authState.svelte.js";

  let { onAdd } = $props();
  const authState = useAuthState();
  let name = $state("");
  let description = $state("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onAdd({ name: name.trim(), description: description.trim() });
    name = "";
    description = "";
  };
</script>

{#if authState.user}
  <form onsubmit={handleSubmit} class="card p-4 mb-6 space-y-3 border border-gray-200">
    <h2 class="text-lg font-semibold">Create a community</h2>
    <label class="label">
      <span class="label-text">Name</span>
      <input class="input" type="text" name="name" bind:value={name} placeholder="Community name" required />
    </label>
    <label class="label">
      <span class="label-text">Description</span>
      <input class="input" type="text" name="description" bind:value={description} placeholder="Community description" />
    </label>
    <button class="btn preset-filled-primary-500" type="submit">Add community</button>
  </form>
{/if}
