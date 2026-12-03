<script>
  import { onMount } from "svelte";
  import HomePageList from "$lib/components/homePage/HomePageList.svelte";
  import { initHomePage } from "$lib/states/homePageState.svelte.js";

  onMount(async () => {
    await initHomePage();
  });
</script>

<h1 class="text-3xl font-bold mb-6">Welcome!</h1>

<HomePageList />