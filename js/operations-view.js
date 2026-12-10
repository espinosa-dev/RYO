(function initOperationsView(root) {
    "use strict";
    const esc = (x = "") => String(x).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const number = new Intl.NumberFormat("es-ES", { maximumFractionDigits: 1 });
    const quantity = n => n == null ? "Sin datos" : number.format(n);
    const minute = n => n == null ? "Sin datos" : quantity(n)+" min";
    const api = root.RyoOperations;
    const mark = (label, value, note, tone = "") => `<article class="analytics-kpi ${tone}"><span>${esc(label)}</span><strong>${esc(value)}</strong><small>${esc(note)}</small></article>`;
    function hero(title, eyebrow, copy, extra = "") {
        return `<header class="analytics-hero"><div><p class="analytics-kicker">${eyebrow}</p><h1>${esc(title)}<span>.</span></h1><p>${esc(copy)}</p></div>${extra}</header>`;
    }
    function rangeControl(report, page) {
        return `<nav class="analytics-range" aria-label="Intervalo de datos">${Object.entries(api.windows).map(([days, label]) => `<a href="${page}?range=${days}" ${report.range === Number(days) ? 'aria-current="true"' : ""}>${esc(label)}</a>`).join("")}</nav>`;
    }
    function curve(points) {
        return points.map(([x, y], i) => {
            if (!i) return `M${x},${y}`;
            const [px, py] = points[i-1], mid = (px+x)/2;
            return `C${mid},${py} ${mid},${y} ${x},${y}`;
        }).join(" ");
    }
    function chart(report) {
        if (!report.totals.created && !report.totals.closed) return '<div class="analytics-empty">No se registraron entradas ni resoluciones en este intervalo.</div>';
        const W = 940, H = 270, left = 43, right = 920, top = 14, bottom = 236;
        const max = Math.max(1,...report.buckets.flatMap(x => [x.created,x.closed]));
        const interval = Math.max(1, Math.ceil(max/4)), ceiling = Math.ceil(max/interval)*interval;
        const point = (row, index, name) => [left+(right-left)*index/(report.buckets.length-1), bottom-(bottom-top)*row[name]/ceiling];
        const ticks = Array.from({ length: ceiling/interval+1 }, (_,i) => i*interval).map(t => {
            const y = bottom-(bottom-top)*t/ceiling;
            return `<path class="analytics-grid" d="M${left} ${y} H${right}"/><text x="32" y="${y+4}" text-anchor="end">${t}</text>`;
        }).join("");
        const showLabels = index => index === 0 || index === report.buckets.length-1 || index % Math.ceil(report.buckets.length/5) === 0 && index < report.buckets.length-2;
        const labels = report.buckets.map((row,index) => {
            if (!showLabels(index)) return "";
            const [x] = point(row,index,"created");
            return `<path class="analytics-grid" d="M${x} ${top} V${bottom}"/><text x="${x}" y="259" text-anchor="${index === 0 ? "start" : index === report.buckets.length-1 ? "end" : "middle"}">${esc(api.dateLabel(row.from))}</text>`;
        }).join("");
        const series = ["closed","created"].map(name => {
            const points = report.buckets.map((x,i) => point(x,i,name)), path = curve(points);
            return `<g class="analytics-series ${name}"><path class="analytics-fill" d="${path} L${right},${bottom} H${left} Z"/><path class="analytics-line" d="${path}"/>${points.map(([x,y],i) => `<circle cx="${x}" cy="${y}" r="3"><title>${esc(report.buckets[i].label)}: ${report.buckets[i][name]} ${name === "created" ? "recibidas" : "resueltas"}</title></circle>`).join("")}</g>`;
        }).join("");
        return `<div class="analytics-chart-window"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Evolución de incidencias recibidas y resueltas"><g>${ticks}${labels}</g>${series}</svg></div>`;
    }
    function analysis(report) {
        const t = report.totals;
        return `<div class="operations-analytics" id="operations-analytics">
            ${hero("Análisis", "RYO / OPERACIONES", "Entradas y primeras resoluciones de las incidencias que puedes consultar.")}
            <section class="analytics-panel" aria-labelledby="analytics-series-title">
                <header class="analytics-head"><div><h2 id="analytics-series-title">Evolución de incidencias</h2><p>${esc(api.dateLabel(report.start))} a ${esc(api.dateLabel(report.end))}, ambos incluidos.</p></div>${rangeControl(report,"analisis.html")}</header>
                <div class="analytics-legend"><div class="created"><i></i><strong>${quantity(t.created)}</strong><span>Recibidas</span></div><div class="closed"><i></i><strong>${quantity(t.closed)}</strong><span>Resueltas</span></div><span class="analytics-scale">${report.range === 7 ? "Por día" : report.range === 30 ? "Por bloques de 3 días" : "Por bloques de 7 días"}</span></div>
                ${chart(report)}
                <details class="analytics-data"><summary>Consultar los valores del gráfico</summary><div class="analytics-table-wrap" role="region" aria-label="Valores del gráfico" tabindex="0"><table><thead><tr><th scope="col">Fechas</th><th scope="col">Recibidas</th><th scope="col">Resueltas</th></tr></thead><tbody>${report.buckets.map(row=>`<tr><th scope="row">${esc(row.label)}</th><td>${quantity(row.created)}</td><td>${quantity(row.closed)}</td></tr>`).join("")}</tbody></table></div></details>
            </section>
            <div class="analytics-kpis">
              ${mark("Actividades abiertas", quantity(t.active), "Incidencias que aún no están resueltas.")}
              ${mark("Sin asignar", quantity(t.unassigned), "Incidencias activas sin persona ni grupo.")}
              ${mark("Primera respuesta", minute(t.response), t.responses ? `${t.responses} incidencias con primer comentario registrado.` : "No hay respuestas registradas en este intervalo.")}
            </div>
            <p class="analytics-note">Fuente: registros de este espacio local de demostración. Recibidas cuenta altas y resueltas cuenta la primera resolución registrada por incidencia. Sin eventos en el intervalo, el valor es 0.</p>
        </div>`;
    }
    function organization(report, company) {
        const t = report.totals;
        return `<div class="operations-analytics" id="operations-company">
            ${hero("Empresa", "RYO / ADMINISTRACIÓN", `${company.name} · Indicadores del espacio local de trabajo.`, '<button class="analytics-config" type="button" data-settings-tab="company">Configurar empresa</button>')}
            <div class="analytics-kpis">
              ${mark("Empleados", quantity(report.team.length), "Personas registradas en este espacio.")}
              ${mark("Grupos", quantity(report.groups), "Equipos de trabajo registrados.")}
              ${mark("Incidencias activas", quantity(t.active), `${quantity(t.unassigned)} todavía sin asignar.`)}
            </div>
            <section class="analytics-panel" aria-labelledby="company-people">
             <header class="analytics-head"><div><h2 id="company-people">Actividad por empleado</h2><p>${esc(api.dateLabel(report.start))} a ${esc(api.dateLabel(report.end))} · Asignación directa actual y actividad registrada.</p></div>${rangeControl(report,"empresa.html")}</header>
             <div class="analytics-table-wrap" role="region" aria-label="Actividad por empleado" tabindex="0"><table class="analytics-people"><thead><tr><th scope="col">Empleado</th><th scope="col">Activas asignadas</th><th scope="col">Primeras respuestas</th><th scope="col">Resoluciones</th></tr></thead><tbody>${report.team.length ? report.team.map(person => `<tr><th scope="row"><b>${esc(person.name)}</b><small>${esc(person.role)}</small></th><td>${quantity(person.assigned)}</td><td>${quantity(person.responses)}</td><td>${quantity(person.closed)}</td></tr>`).join("") : '<tr><td colspan="4">No hay empleados registrados.</td></tr>'}</tbody></table></div>
             <footer class="analytics-foot"><button class="analytics-link" type="button" data-settings-tab="employees">Gestionar empleados</button><button class="analytics-link" type="button" data-settings-tab="groups">Gestionar grupos</button></footer>
            </section>
            <p class="analytics-note">Las asignaciones a grupos no se imputan a cada integrante. Las primeras respuestas y resoluciones solo se atribuyen si consta su autor. Esta vista usa datos locales de demostración; no hay una API de permisos por organización.</p>
        </div>`;
    }
    function restricted(why) {
        return `<div class="operations-analytics">${hero("Acceso restringido", "RYO / ESPACIO DE TRABAJO", why)}
            <section class="analytics-panel"><div class="analytics-empty"><a class="analytics-config" href="../index.html">Volver a iniciar sesión</a></div></section></div>`;
    }
    root.RyoOperationsView = Object.freeze({ analysis, organization, restricted, quantity, minute });
})(globalThis);
