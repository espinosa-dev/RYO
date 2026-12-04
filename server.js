const http = require("node:http");
const path = require("node:path");
const fs = require("node:fs/promises");

const ROOT = __dirname;
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".png": "image/png", ".ico": "image/x-icon" };

// Serve only application assets. Local config, repository data and dependencies
// must never be exposed by the development or desktop server.
function createServer() {
  return http.createServer(async (request, response) => {
    if (!["GET", "HEAD"].includes(request.method)) {
      response.writeHead(405, { Allow: "GET, HEAD" }).end();
      return;
    }
    let pathname;
    try { pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname); }
    catch { response.writeHead(400).end("Invalid path"); return; }
    const relative = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
    const allowed = relative === "index.html" || /^(pages\/[^/]+\.html|css\/[^/]+\.css|js\/[^/]+\.js|assets\/img\/[^/]+\.png|assets\/ryo-favicon\.ico)$/.test(relative);
    if (!allowed || relative.split("/").includes("..") || /[\\\0]/.test(relative)) {
      response.writeHead(404).end("Not found");
      return;
    }
    try {
      const content = await fs.readFile(path.join(ROOT, relative));
      response.writeHead(200, { "Content-Type": TYPES[path.extname(relative)], "X-Content-Type-Options": "nosniff", "Cache-Control": "no-cache" });
      response.end(request.method === "HEAD" ? undefined : content);
    } catch { response.writeHead(404).end("Not found"); }
  });
}

function startServer(port = 4173) {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.once("error", reject);
    server.listen(port, "127.0.0.1", () => resolve({ server, url: `http://127.0.0.1:${server.address().port}` }));
  });
}

if (require.main === module) {
  startServer(Number(process.env.PORT || 4173)).then(({ url }) => {
    process.stdout.write(`RYO web: ${url}\nPulsa Ctrl+C para detener el servidor.\n`);
  }).catch(error => { process.stderr.write(`No se puede iniciar RYO: ${error.message}\n`); process.exitCode = 1; });
}

module.exports = { createServer, startServer };
