<script>
  import { onMount } from "svelte";
  import { page } from "$app/state";

  import { initPost, getCurrentPost } from "$lib/states/postState.svelte.js";
  import { initComments, useCommentState } from "$lib/states/commentState.svelte.js";

  import CommentForm from "$lib/components/comments/CommentForm.svelte";
  import CommentList from "$lib/components/comments/CommentList.svelte";

  let communityId = $state(NaN);
  let postId = $state(NaN);
  const commentState = useCommentState();

  onMount(async () => {
    const cid = Number(page.params.communityId);
    const pid = Number(page.params.postId);

    if (!Number.isNaN(cid) && !Number.isNaN(pid)) {
      await initPost(cid, pid);
      await initComments(cid, pid);
      communityId = cid;
      postId = pid;
    }
  });

  const comments = $derived(Number.isNaN(postId) ? [] : commentState.getAll(postId));
</script>

{#if getCurrentPost()}
  <a href="/communities/{communityId}" class="text-sm text-blue-600 hover:underline">← Back to community</a>
  <h1 class="text-3xl font-bold mt-2">{getCurrentPost().title}</h1>
  <p class="text-gray-700 mt-2 whitespace-pre-line">{getCurrentPost().content}</p>
{:else}
  <p>Loading...</p>
{/if}

{#if !Number.isNaN(postId)}
  <h2 class="text-xl font-semibold mt-8">Comments</h2>
  <CommentForm {communityId} {postId} />
  <CommentList {communityId} {postId} {comments} />
{/if}
