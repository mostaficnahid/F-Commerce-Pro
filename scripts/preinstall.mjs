import { rmSync } from "node:fs";
import process from "node:process";

const packageManager = process.env.npm_config_user_agent ?? "";
const executablePath = process.env.npm_execpath ?? "";

if (!packageManager.startsWith("pnpm/") && !executablePath.toLowerCase().includes("pnpm")) {
  console.error("Use pnpm instead");
  process.exit(1);
}

rmSync("package-lock.json", { force: true });
rmSync("yarn.lock", { force: true });
