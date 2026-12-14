import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

/* Cloudflare Pages deploy hook 触发（用户定 2026-12-14）：URL 不进仓库，
   读 `CLOUDFLARE_DEPLOY_HOOK` 环境变量，缺省回退仓库根 `.env` 的同名键。 */

const url =
  process.env.CLOUDFLARE_DEPLOY_HOOK ??
  (() => {
    const envFile = join(process.cwd(), ".env");
    if (!existsSync(envFile)) return undefined;
    const line = readFileSync(envFile, "utf8")
      .split(/\r?\n/u)
      .find((l) => l.startsWith("CLOUDFLARE_DEPLOY_HOOK="));
    return line?.slice("CLOUDFLARE_DEPLOY_HOOK=".length).trim() || undefined;
  })();

if (!url) {
  console.error(
    "[deploy:pages] 缺 CLOUDFLARE_DEPLOY_HOOK：请设环境变量，或在仓库根 .env 写 " +
      "CLOUDFLARE_DEPLOY_HOOK=<Cloudflare Pages 的 deploy hook URL>",
  );
  process.exit(1);
}

const response = await fetch(url, { method: "POST", body: "" });
const payload = await response.json();
if (!response.ok || payload.success !== true) {
  console.error(`[deploy:pages] 触发失败：HTTP ${response.status}`, payload.errors ?? "");
  process.exit(1);
}
console.log("[deploy:pages] Cloudflare Pages 部署已触发");
