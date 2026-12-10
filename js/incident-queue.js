/* Shared queue selectors: browser and Node tests use the same rules. */
(function attachQueue(root) {
    "use strict";
    const stages = Object.freeze(["Abierta", "En curso", "Pendiente", "Resuelta"]);
    const uncategorized = "__ryo_uncategorized__";
    const defaults = Object.freeze({ query: "", status: "", priority: "", assignee: "", requester: "", category: "", activeOnly: false });
    const fold = value => String(value ?? "").normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("es");
    const cleanView = value => value === "kanban" ? "kanban" : "table";
    function match(items, filters, names = () => []) {
        const f = { ...defaults, ...filters };
        const terms = fold(f.query).trim().split(/\s+/).filter(Boolean);
        return items.filter(item => {
            if (f.activeOnly && item.status === "Resuelta" || f.status && item.status !== f.status || f.priority && item.priority !== f.priority || f.assignee && !item.assignees?.includes(f.assignee) || f.requester && item.requester !== f.requester || f.category && (f.category === uncategorized ? !!item.category : item.category !== f.category)) return false;
            const haystack = fold([item.id, item.title, item.requester, item.category, ...names(item)].join(" "));
            return terms.every(term => haystack.includes(term));
        });
    }
    function group(items) {
        const columns = stages.map(status => ({ status, items: [] }));
        const other = { status: "Otros estados", items: [] };
        for (const item of items) (columns.find(column => column.status === item.status) || other).items.push(item);
        return other.items.length ? [...columns, other] : columns;
    }
    const queue = Object.freeze({ stages, defaults, match, group, cleanView, uncategorized });
    if (typeof module !== "undefined" && module.exports) module.exports = queue;
    else root.RyoIncidentQueue = queue;
})(globalThis);
