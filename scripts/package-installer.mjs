import path from "node:path";
import { fileURLToPath } from "node:url";
import { existsSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import installer from "electron-winstaller";

if (process.platform !== "win32" || process.arch !== "x64") throw new Error("Empaqueta el instalador en Windows x64.");
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { version, description } = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8"));
if (!/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(version)) throw new Error("Usa una versión estable x.y.z.");
const staging = path.join(root, "dist", "installer", "v" + version, "payload");
const output = path.join(root, "dist", "installer", "v" + version, "release");
const icon = path.join(root, "assets", "ryo-favicon.ico");
if (existsSync(output)) throw new Error("Ya existe " + output + ". Conserva o mueve esa compilación antes de repetir.");
const release = process.argv.includes("--release");
const signWithParams = process.env.RYO_SIGN_PARAMS;
if (release && !signWithParams) throw new Error("Una compilación de distribución exige RYO_SIGN_PARAMS para Authenticode.");
execFileSync(process.execPath, [path.join(root, "scripts", "package-win.mjs")], {
    cwd: root, env: { ...process.env, RYO_PACKAGE_OUT: staging }, stdio: "inherit"
});
await installer.createWindowsInstaller({
    appDirectory: path.join(staging, "RYO-win32-x64"), outputDirectory: output,
    name: "RYO", title: "RYO", version, description, authors: "espinosadev",
    exe: "RYO.exe", setupExe: "RYO-Setup.exe", setupIcon: icon, noMsi: true, noDelta: true,
    iconUrl: "https://raw.githubusercontent.com/espinosa-dev/RYO/HEAD/assets/ryo-favicon.ico",
    ...(signWithParams ? { signWithParams } : {})
});
console.log("Instalador, paquete y RELEASES: " + output);
console.log("No se ha publicado nada en GitHub.");
