import { goto } from "$app/navigation";
import { useAuthState } from "$lib/states/authState.svelte.js";

const authFetch = async (url, options = {}) => {
  const authState = useAuthState();
  const token = authState.token;

  if (!token) {
    goto("/auth/login");
    throw new Error("Not logged in");
  }

  const headers = {
    ...options.headers,
    Authorization: `Bearer ${token}`,
  };

  const response = await fetch(url, { ...options, headers });

  if (response.status === 401) {
    authState.logout();
    goto("/auth/login");
  }

  return response;
};

export { authFetch };
