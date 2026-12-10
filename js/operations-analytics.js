(function initAnalytics(root) {
    "use strict";
    const dayMs = 864e5;
    const windows = { 7: "7 días", 30: "30 días", 90: "90 días" };
    const prepareRange = value => Object.hasOwn(windows, Number(value)) ? Number(value) : 30;
    function calendar(timezone = "Europe/Madrid") {
        let formatter;
        try { formatter = new Intl.DateTimeFormat("en-CA", { timeZone: timezone, year: "numeric", month: "2-digit", day: "2-digit" }); }
        catch { formatter = new Intl.DateTimeFormat("en-CA", { timeZone: "UTC", year: "numeric", month: "2-digit", day: "2-digit" }); }
        return value => {
            if (value == null || value === "") return null;
            const date = new Date(value);
            if (!Number.isFinite(+date)) return null;
            const parts = Object.fromEntries(formatter.formatToParts(date).map(p => [p.type, p.value]));
            return Math.floor(Date.UTC(+parts.year, +parts.month - 1, +parts.day) / dayMs);
        };
    }
    const dateLabel = day => new Date(day * dayMs).toLocaleDateString("es-ES", { day: "numeric", month: "short", timeZone: "UTC" });
    function milestones(item, employeeIdByName = () => "") {
        const created = Date.parse(item.createdAt);
        if (!Number.isFinite(created)) return {};
        const clean = events => events.filter(event => Number.isFinite(event.at) && event.at >= created).sort((a,b) => a.at-b.at);
        const firstResponse = clean((item.comments || []).map(x => ({ at: Date.parse(x.createdAt), id: x.authorId || employeeIdByName(x.author) })))[0];
        const events = (item.timeline || []).filter(x => /^(?:Incidencia resuelta\b|Estado cambiado.*(?:→|->|\ba)\s*Resuelta\s*$)/i.test(x.label || ""));
        const timelineClose = clean(events.map(x => ({ at: Date.parse(x.at), id: x.actorId || employeeIdByName(x.detail) })))[0];
        const explicitAt = Date.parse(item.resolvedAt);
        const explicitClose = Number.isFinite(explicitAt) && explicitAt >= created ? { at: explicitAt, id: item.resolvedBy || "" } : null;
        const firstClose = timelineClose && (!explicitClose || timelineClose.at <= explicitClose.at) ? timelineClose : explicitClose;
        return { created, firstResponse, firstClose };
    }
    function report({ incidents = [], employees = [], groups = [], timezone, now = Date.now(), days = 30 } = {}) {
        const toDay = calendar(timezone), end = toDay(now) ?? toDay(Date.now()), range = prepareRange(days), start = end-range+1;
        const step = range === 7 ? 1 : range === 30 ? 3 : 7;
        const buckets = Array.from({ length: Math.ceil(range / step) }, (_, index) => {
            const from = start + step*index, to = Math.min(end, from+step-1);
            return { from, to, label: from === to ? dateLabel(from) : dateLabel(from)+" – "+dateLabel(to), created: 0, closed: 0 };
        });
        const names = new Map(), repeated = new Set();
        for (const person of employees) {
            if (names.has(person.name)) repeated.add(person.name);
            names.set(person.name, person.id);
        }
        const byName = name => name && !repeated.has(name) ? names.get(name) || "" : "";
        const team = new Map(employees.map(person => [person.id, { id: person.id, name: person.name, role: person.role, assigned: 0, responses: 0, closed: 0 }]));
        const inRange = value => {
            const day = toDay(value);
            return day !== null && day>=start && day<=end && value<=now ? day : null;
        };
        const seen = new Set(), states = Object.create(null);
        let visible = 0, created = 0, closed = 0, active = 0, unassigned = 0, responseSum = 0, responses = 0;
        for (const item of incidents) {
            if (item.id && seen.has(item.id)) continue;
            if (item.id) seen.add(item.id);
            visible++;
            states[item.status] = (states[item.status] || 0) + 1;
            if (item.status !== "Resuelta") {
                active++;
                const assignments = [...new Set(item.assignees || [])].filter(Boolean);
                if (!assignments.length) unassigned++;
                for (const id of assignments) if (team.has(id)) team.get(id).assigned++;
            }
            const m = milestones(item, byName), daysCreated = inRange(m.created), daysClosed = inRange(m.firstClose?.at);
            if (daysCreated !== null) { created++; buckets[Math.floor((daysCreated-start)/step)].created++; }
            if (daysClosed !== null) {
                closed++; buckets[Math.floor((daysClosed-start)/step)].closed++;
                if (team.has(m.firstClose.id)) team.get(m.firstClose.id).closed++;
            }
            if (inRange(m.firstResponse?.at) !== null) {
                responses++; responseSum += (m.firstResponse.at-m.created)/60000;
                if (team.has(m.firstResponse.id)) team.get(m.firstResponse.id).responses++;
            }
        }
        return { buckets, start, end, range, totals: { visible, created, closed, active, unassigned, responses, response: responses ? responseSum/responses : null }, states, groups: groups.length, team: [...team.values()].sort((a,b) => b.assigned-a.assigned || a.name.localeCompare(b.name,"es")) };
    }
    /** A zero count receives no arc; the start and share are fractions of one turn. */
    function distribution(items) {
        const total = items.reduce((sum, item) => sum + item.count, 0);
        let used = 0;
        const segments = items.map(item => {
            const start = total ? used / total : 0;
            used += item.count;
            return { ...item, start, share: total ? item.count / total : 0 };
        });
        return { total, segments };
    }
    const api = Object.freeze({ report, calendar, windows, prepareRange, milestones, dateLabel, distribution });
    if (typeof module !== "undefined" && module.exports) module.exports = api;
    else root.RyoOperations = api;
})(globalThis);
