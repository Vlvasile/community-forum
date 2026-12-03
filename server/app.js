import { Hono } from "@hono/hono";
import { cors } from "@hono/hono/cors";
import { logger } from "@hono/hono/logger";
import * as communityController from "./controllers/communityController.js";
import * as postController from "./controllers/postController.js";
import * as commentController from "./controllers/commentController.js";
import * as authController from "./controllers/authController.js";
import * as middlewares from "./middlewares.js";

const app = new Hono();
app.use("/*", cors());
app.use("/*", logger());

app.get("/api/homepage", postController.getHomepage);


// Auth
app.post("/api/auth/register", authController.register);
app.post("/api/auth/login", authController.login);

// Communities
app.get("/api/communities", communityController.listCommunities);
app.get("/api/communities/:communityId", communityController.getCommunity);
app.post("/api/communities", middlewares.authenticate, communityController.createCommunity);
app.delete("/api/communities/:communityId", middlewares.authenticate, communityController.deleteCommunity);

// Posts
app.get("/api/communities/:communityId/posts", postController.listPosts);
app.get("/api/communities/:communityId/posts/:postId", postController.getPost);
app.post("/api/communities/:communityId/posts", middlewares.authenticate, postController.createPost);
app.delete("/api/communities/:communityId/posts/:postId", middlewares.authenticate, postController.deletePost);
app.post("/api/communities/:communityId/posts/:postId/upvote", middlewares.authenticate, postController.upvotePost);
app.post("/api/communities/:communityId/posts/:postId/downvote", middlewares.authenticate, postController.downvotePost);

// Comments
app.get("/api/communities/:communityId/posts/:postId/comments", commentController.listComments);
app.post("/api/communities/:communityId/posts/:postId/comments", middlewares.authenticate, commentController.createComment);
app.delete("/api/communities/:communityId/posts/:postId/comments/:commentId", middlewares.authenticate, commentController.deleteComment);
app.post("/api/communities/:communityId/posts/:postId/comments/:commentId/upvote", middlewares.authenticate, commentController.upvoteComment);
app.post("/api/communities/:communityId/posts/:postId/comments/:commentId/downvote", middlewares.authenticate, commentController.downvoteComment);

export default app;