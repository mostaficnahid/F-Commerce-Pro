import express from "express";
import apiApp from "./artifacts/api-server/dist/app.mjs";

const app = express();
app.use(apiApp);

export default app;
