const test = require("node:test");
const assert = require("node:assert/strict");
const queue = require("../js/incident-queue");
const allowed = [
    { id: "RYO-245", title: "Migración de la API", requester: "Ana", category: "Integraciones", status: "En curso", priority: "Alta", assignees: ["support"] },
    { id: "RYO-244", title: "Contraseña de acceso", requester: "Iván", category: "Accesos", status: "Pendiente", priority: "Media", assignees: [] },
    { id: "RYO-243", title: "Pago duplicado", requester: "Ana", category: "Pagos", status: "Resuelta", priority: "Alta", assignees: ["billing"] }
];
test("queue: filters intersect over the permitted tickets in both views", () => {
    const results = queue.match(allowed, { query: "api migracion", status: "En curso", priority: "Alta", requester: "Ana", category: "Integraciones", assignee: "support", activeOnly: true });
    assert.deepEqual(results.map(x => x.id), ["RYO-245"]);
    assert.deepEqual(queue.group(results).flatMap(x => x.items), results);
    assert.deepEqual(queue.match(allowed, { activeOnly: true }).map(x => x.id), ["RYO-245", "RYO-244"]);
    assert.deepEqual(queue.match(allowed, { query: "ivan 244" }).map(x => x.id), ["RYO-244"]);
    assert.deepEqual(queue.match(allowed, { query: "soporte api" }, item => item.assignees.includes("support") ? ["Soporte"] : []).map(x => x.id), ["RYO-245"]);
});
test("queue: empty columns remain visible and imported states are not lost", () => {
    const archive = { ...allowed[0], id: "RYO-246", status: "Archivada" };
    const grouped = queue.group([...allowed, archive]);
    assert.deepEqual(grouped.map(x => x.status), ["Abierta", "En curso", "Pendiente", "Resuelta", "Otros estados"]);
    assert.equal(grouped[0].items.length, 0);
    assert.equal(grouped[4].items[0], archive);
});
test("queue: unknown saved layouts fall back to table", () => {
    assert.equal(queue.cleanView("kanban"), "kanban");
    assert.equal(queue.cleanView("calendar"), "table");
    assert.equal(queue.cleanView(null), "table");
});
test("queue: uncategorized distribution filter excludes categorized incidents", () => {
    const ticket = { ...allowed[0], id: "uncategorized", category: "" };
    assert.deepEqual(queue.match([...allowed, ticket], { category: queue.uncategorized }), [ticket]);
    assert.equal(queue.match(allowed, { category: queue.uncategorized }).length, 0);
});
