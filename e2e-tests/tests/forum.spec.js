import { expect, test } from "@playwright/test";

const unique = () => `${Date.now()}-${Math.floor(Math.random() * 1e6)}`;

const register = async (page, email, password) => {
  await page.goto("/auth/register");
  await page.locator("#email").fill(email);
  await page.locator("#password").fill(password);
  await page.getByRole("button", { name: "Register" }).click();
  await expect(page.getByText("Registration complete")).toBeVisible();
};

const login = async (page, email, password) => {
  await page.goto("/auth/login");
  await page.locator("#email").fill(email);
  await page.locator("#password").fill(password);
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page).toHaveURL("/");
  await expect(page.getByText(`Hello, ${email}!`)).toBeVisible();
};

test("anonymous visitors see navigation but no create forms", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Login" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Register" })).toBeVisible();

  await page.goto("/communities");
  await expect(page.getByRole("heading", { name: "Communities" })).toBeVisible();
  await expect(page.getByPlaceholder("Community name")).toHaveCount(0);
});

test("login with a wrong password shows an error", async ({ page }) => {
  const email = `wrong-${unique()}@example.com`;
  await register(page, email, "secret123");

  await page.goto("/auth/login");
  await page.locator("#email").fill(email);
  await page.locator("#password").fill("not-the-password");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page.getByText("Incorrect email or password.")).toBeVisible();
});

test("user can register, log in, create a community, post, comment and vote", async ({ page }) => {
  const id = unique();
  const email = `user-${id}@example.com`;
  const password = "secret123";
  const communityName = `Community ${id}`;
  const postTitle = `Post ${id}`;
  const commentText = `Comment ${id}`;

  await test.step("register and log in", async () => {
    await register(page, email, password);
    await login(page, email, password);
  });

  await test.step("create a community", async () => {
    await page.getByRole("link", { name: "Communities" }).click();
    await page.getByPlaceholder("Community name").fill(communityName);
    await page.getByPlaceholder("Community description").fill("Created by an e2e test");
    await page.getByRole("button", { name: "Add community" }).click();
    await page.getByRole("link", { name: communityName }).click();
    await expect(page.getByRole("heading", { name: communityName })).toBeVisible();
  });

  await test.step("create a post", async () => {
    await page.getByPlaceholder("Post title").fill(postTitle);
    await page.getByPlaceholder("Post content").fill("Hello from Playwright");
    await page.getByRole("button", { name: "Add post" }).click();
    await expect(page.getByRole("link", { name: postTitle })).toBeVisible();
  });

  await test.step("vote on the post (a second vote replaces the first)", async () => {
    const post = page.getByRole("listitem").filter({ hasText: postTitle });
    await post.getByRole("button", { name: "Upvote" }).click();
    await expect(post.getByText("Upvotes: 1")).toBeVisible();

    await post.getByRole("button", { name: "Downvote" }).click();
    await expect(post.getByText("Upvotes: 0")).toBeVisible();
    await expect(post.getByText("Downvotes: 1")).toBeVisible();
  });

  await test.step("comment on the post and upvote the comment", async () => {
    await page.getByRole("link", { name: postTitle }).click();
    await expect(page.getByRole("heading", { name: postTitle })).toBeVisible();

    await page.getByPlaceholder("Comment content").fill(commentText);
    await page.getByRole("button", { name: "Add comment" }).click();

    const comment = page.getByRole("listitem").filter({ hasText: commentText });
    await expect(comment).toBeVisible();
    await comment.getByRole("button", { name: "Upvote" }).click();
    await expect(comment.getByText("Upvotes: 1")).toBeVisible();
  });

  await test.step("the post appears on the home page with its comment count", async () => {
    await page.getByRole("link", { name: "Home" }).click();
    const post = page.getByRole("listitem").filter({ hasText: postTitle });
    await expect(post).toBeVisible();
    await expect(post.getByText("Comments: 1")).toBeVisible();
  });
});
