const { test } = require("node:test");
const assert = require("node:assert/strict");
const { startServer } = require("../server");

test("El servidor entrega la aplicación y protege archivos privados", async t => {
  const { server, url } = await startServer(0);
  t.after(() => new Promise(resolve => server.close(resolve)));
  for (const [route, type] of [["/", "text/html"], ["/pages/home.html", "text/html"], ["/pages/ocurrences.html", "text/html"], ["/pages/chat.html", "text/html"], ["/js/app.js", "text/javascript"], ["/css/style.css", "text/css"], ["/css/mvp.css", "text/css"], ["/assets/img/onlyLogoIcon.png", "image/png"]]) {
    await t.test(`GET ${route}`, async () => {
      const response = await fetch(url + route);
      assert.equal(response.status, 200);
      assert.ok(response.headers.get("content-type").startsWith(type));
      assert.ok((await response.arrayBuffer()).byteLength > 0);
    });
  }
  for (const route of ["/.env", "/.git/config", "/package.json", "/server.js", "/node_modules/electron/package.json", "/css/no-existe.css", "/assets/img/..%2f..%2f.env", "/js/%5c..%5c.env"]) {
    await t.test(`Rechaza ${route}`, async () => {
      const response = await fetch(url + route);
      assert.equal(response.status, 404);
      await response.text();
    });
  }
  await t.test("HEAD no devuelve cuerpo", async () => {
    const response = await fetch(url, { method: "HEAD" });
    assert.equal(response.status, 200);
    assert.equal(await response.text(), "");
  });
  await t.test("POST devuelve 405", async () => {
    const response = await fetch(url, { method: "POST" });
    assert.equal(response.status, 405);
    assert.equal(response.headers.get("allow"), "GET, HEAD");
  });
  await t.test("Codificación inválida devuelve 400", async () => {
    const response = await fetch(url + "/%ZZ");
    assert.equal(response.status, 400);
    await response.text();
  });
});
