
import path from "node:path";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { packager } from "@electron/packager";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { version } = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8"));
const out = path.resolve(root, process.env.RYO_PACKAGE_OUT || path.join("dist", "portable", "v" + version));
const outputPath = path.join(out, "RYO-win32-x64");
const icon = path.join(root, "assets", "ryo-favicon.ico");
const included = new Set([
  "package.json", "electron-main.js", "electron-preload.js", "electron-updates.js", "server.js",
  "sw.js", "index.html", "assets", "css", "js", "pages"
]);

if (existsSync(outputPath)) {
  throw new Error("Ya existe " + outputPath + ". Usa RYO_PACKAGE_OUT para generar otra copia sin sobrescribirla.");
}

const [output] = await packager({
  dir: root,
  name: "RYO",
  platform: "win32",
  arch: "x64",
  icon,
  extraResource: icon,
  out,
  overwrite: false,
  prune: true,
  ...(process.env.RYO_ELECTRON_ZIP_DIR ? { electronZipDir: path.resolve(root, process.env.RYO_ELECTRON_ZIP_DIR) } : {}),
  ignore: file => {
    const relative = file.replace(/^[/\\]+/, "");
    return relative !== "" && !included.has(relative.split(/[/\\]/)[0]);
  }
});

if (!output || !existsSync(path.join(output, "RYO.exe"))) throw new Error("No se generó RYO.exe.");
process.stdout.write("RYO preparado en " + output + "\n");
