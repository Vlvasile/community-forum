import app from "./app.js";

Deno.serve((req) => app.fetch(req));