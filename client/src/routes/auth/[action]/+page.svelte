<script>
  import { goto } from "$app/navigation";
  import { page } from "$app/state";
  import { useAuthState } from "$lib/states/authState.svelte.js";

  let message = $state("");
  let errorMessage = $state("");
  let isLoading = $state(false);

  const authState = useAuthState();

  const handleForm = async (e) => {
    e.preventDefault();
    errorMessage = "";
    message = "";
    isLoading = true;

    const formData = new FormData(e.target);
    const { email, password } = Object.fromEntries(formData);

    try {
      if (page.params.action === "login") {
        await authState.login(email, password);
        await goto("/");
      } else {
        const data = await authState.register(email, password);
        message = data.message;
        e.target.reset();
      }
    } catch (error) {
      errorMessage = error.message;
    } finally {
      isLoading = false;
    }
  };
</script>

<div class="max-w-md mx-auto">
  <h2 class="text-2xl font-bold text-primary-900 mb-6">
    {page.params.action === "login" ? "Login" : "Register"}
  </h2>

  {#if message}
    <div class="card preset-filled-success p-4 mb-4">
      <p>{message}</p>
    </div>
  {/if}

  {#if errorMessage}
    <div class="card preset-filled-error p-4 mb-4">
      <p>{errorMessage}</p>
    </div>
  {/if}

  <form onsubmit={handleForm} class="space-y-4">
    <label class="label">
      <span class="label-text">Email</span>
      <input
        id="email"
        name="email"
        type="email"
        placeholder="user@example.com"
        required
        class="input"
      />
    </label>

    <label class="label">
      <span class="label-text">Password</span>
      <input
        id="password"
        name="password"
        type="password"
        placeholder="Enter your password"
        required
        class="input"
      />
    </label>

    <button type="submit" disabled={isLoading} class="w-full btn preset-filled-primary-500">
      {isLoading
        ? "Please wait..."
        : page.params.action === "login"
          ? "Login"
          : "Register"}
    </button>
  </form>

  {#if page.params.action === "login"}
    <p class="text-center mt-6 text-sm">
      Don't have an account? <a href="/auth/register" class="anchor">Register here</a>
    </p>
  {:else}
    <p class="text-center mt-6 text-sm">
      Already have an account? <a href="/auth/login" class="anchor">Login here</a>
    </p>
  {/if}
</div>