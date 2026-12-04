import path from "node:path";
import { fileURLToPath } from "node:url";
import { packager } from "@electron/packager";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const included = new Set([
  "package.json", "electron-main.js", "electron-preload.js", "server.js",
  "sw.js", "index.html", "assets", "css", "js", "pages"
]);

const [output] = await packager({
  dir: root,
  name: "RYO",
  platform: "win32",
  arch: "x64",
  icon: path.join(root, "assets", "ryo-favicon.ico"),
  extraResource: path.join(root, "assets", "ryo-favicon.ico"),
  out: path.join(root, "dist"),
  overwrite: true,
  prune: true,
  ignore: file => {
    const relative = file.replace(/^[/\\]+/, "");
    return relative !== "" && !included.has(relative.split(/[/\\]/)[0]);
  }
});

process.stdout.write(`RYO preparado en ${output}\n`);
