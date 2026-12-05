import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const port = Number(process.env.PORT) || 10000;
const currentDir = path.dirname(fileURLToPath(import.meta.url));
const distPath = path.join(currentDir, "dist");

app.disable("x-powered-by");
app.use(express.json());

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok", app: "team-lead-ai", timestamp: new Date().toISOString() });
});

app.use(express.static(distPath));
app.get("*", (_request, response) => response.sendFile(path.join(distPath, "index.html")));

app.listen(port, "0.0.0.0", () => console.log(`Team Lead AI server listening on port ${port}`));
