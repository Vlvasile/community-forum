<script>
  import "../app.css";
  import { useAuthState } from "$lib/states/authState.svelte.js";
  let { children } = $props();
  const authState = useAuthState();
</script>

<div class="flex flex-col min-h-screen">
  <header class="bg-gray-800 text-white p-4 shadow-md">
    <div class="container mx-auto max-w-2xl flex flex-col sm:flex-row sm:items-center sm:justify-between">
      <nav class="flex gap-6 mb-2 sm:mb-0">
        <a href="/" class="text-lg font-bold hover:text-gray-300">Home</a>
        <a href="/communities" class="text-lg hover:text-gray-300">Communities</a>
      </nav>
      <div>
        {#if authState.user}
          <div class="flex items-center gap-3">
            <span>Hello, {authState.user.email}!</span>
            <button class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded" onclick={() => authState.logout()}>Logout</button>
          </div>
        {:else}
          <div class="flex gap-4">
            <a href="/auth/login" class="hover:text-gray-300">Login</a>
            <a href="/auth/register" class="hover:text-gray-300">Register</a>
          </div>
        {/if}
      </div>
    </div>
  </header>

  <main class="container mx-auto max-w-2xl grow p-4">
    {@render children()}
  </main>

  <footer class="p-4 border-t border-gray-300 bg-gray-50">
    <p class="text-center text-gray-500">Community Forum · SvelteKit, Hono &amp; PostgreSQL</p>
  </footer>
</div>