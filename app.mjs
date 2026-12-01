import express from "express";
import { fileURLToPath } from "node:url";
import apiApp from "./artifacts/api-server/dist/app.mjs";

const app = express();
const indexPath = fileURLToPath(new URL("./public/index.html", import.meta.url));

app.use(apiApp);
app.use((req, res, next) => {
  if (
    req.method !== "GET" ||
    req.path === "/api" ||
    req.path.startsWith("/api/")
  ) {
    next();
    return;
  }

  res.sendFile(indexPath);
});

export default app;
