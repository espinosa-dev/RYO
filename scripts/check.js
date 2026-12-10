const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const root = path.resolve(__dirname, "..");
const walk = directory => fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
	if ([".git", "node_modules", "dist", "output", ".playwright-cli"].includes(entry.name)) return [];
	const full = path.join(directory, entry.name);
	return entry.isDirectory() ? walk(full) : [full];
});
let references = 0;
for (const file of walk(root)) {
	if (file.endsWith(".js")) execFileSync(process.execPath, ["--check", file], { stdio: "inherit" });
	if (!/\.(html|css)$/.test(file)) continue;
	const source = fs.readFileSync(file, "utf8");
	const pattern = file.endsWith(".html") ? /(?:src|href)=["']([^"']+)["']/g : /(?:url\(\s*["']?|@import\s+["'])([^"')\s;]+)/g;
	for (const match of source.matchAll(pattern)) {
		const ref = match[1];
		if (/^(https?:|mailto:|data:|#|\/\/)/.test(ref)) continue;
		const target = path.resolve(path.dirname(file), ref.split(/[?#]/)[0]);
		if (!fs.existsSync(target)) throw new Error(`Referencia local ausente: ${path.relative(root, file)} → ${ref}`);
		references++;
	}
}
const logo = path.join(root, "assets", "img", "onlyLogoIcon.png");
if (!fs.existsSync(logo)) throw new Error("Falta el logo de la aplicación");
process.stdout.write(`Sintaxis JavaScript correcta y ${references} referencias locales resueltas.\n`);
