(() => {
	const STORE = "ryo-demo-v2";
	const LEGACY_STORE = "ryo-demo-v1";
	const helpEmail = "alvaroespinosamontesinos@gmail.com";
	const uid = prefix => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
	const ago = hours => new Date(Date.now() - hours * 3600000).toISOString();
	const employeeSeed = [
		{ id: "emp-alvaro", name: "Álvaro Ruiz", email: helpEmail, role: "Administrador", initials: "AR", status: "active", groups: ["grp-support", "grp-leads"], color: "blue" },
		{ id: "emp-maria", name: "María López", email: "maria@northstar.demo", role: "Agente de soporte", initials: "ML", status: "active", groups: ["grp-support"], color: "rose" },
		{ id: "emp-daniel", name: "Daniel Ruiz", email: "daniel@northstar.demo", role: "Desarrollador", initials: "DR", status: "busy", groups: ["grp-product"], color: "green" },
		{ id: "emp-paula", name: "Paula Gómez", email: "paula@northstar.demo", role: "Agente de soporte", initials: "PG", status: "away", groups: ["grp-support", "grp-product"], color: "violet" },
		{ id: "emp-carlos", name: "Carlos Vega", email: "carlos@northstar.demo", role: "Empleado", initials: "CV", status: "offline", groups: ["grp-leads"], color: "amber" },
	];
	const seed = {
		company: { name: "Northstar Studio", logo: "", timezone: "Europe/Madrid" },
		profile: { employeeId: "emp-alvaro", name: "Álvaro Ruiz", email: helpEmail, role: "Administrador", initials: "AR", photo: "", status: "active", fontSize: "normal", theme: "light", notifications: { assignment: true, updates: true, mentions: true, all: true } },
		employees: employeeSeed,
		groups: [
			{ id: "grp-support", name: "Soporte", members: ["emp-alvaro", "emp-maria", "emp-paula"] },
			{ id: "grp-product", name: "Producto", members: ["emp-daniel", "emp-paula"] },
			{ id: "grp-leads", name: "Responsables", members: ["emp-alvaro", "emp-carlos"] },
		],
		incidents: [
			{ id: "RYO-248", title: "No se puede completar el pago con tarjeta", category: "Pagos", status: "En curso", priority: "Alta", requester: "Lucía Martín", requesterEmail: "lucia@cliente.demo", team: "Soporte", assignees: ["emp-alvaro", "grp-support"], updated: "hace 12 min", createdAt: ago(1), description: "Al confirmar el pedido aparece un error y el pago no llega a procesarse. Probado con dos tarjetas distintas desde la web.", comments: [{ id: uid("c"), authorId: "emp-maria", body: "Hemos reproducido el problema con el proveedor de pagos. Lo está revisando el equipo.", createdAt: ago(.25) }], timeline: [{ label: "Incidencia creada", detail: "Lucía Martín · Portal de soporte", at: ago(1), icon: "add_circle" }, { label: "Estado cambiado a En curso", detail: "Álvaro Ruiz", at: ago(.7), icon: "sync" }, { label: "Asignados Álvaro Ruiz y Soporte", detail: "Álvaro Ruiz", at: ago(.5), icon: "group_add" }] },
			{ id: "RYO-247", title: "La aplicación se cierra al exportar el informe", category: "Aplicación", status: "Abierta", priority: "Alta", requester: "Daniel Ruiz", requesterEmail: "daniel@northstar.demo", team: "Producto", assignees: ["emp-daniel"], updated: "hace 38 min", createdAt: ago(3), description: "Al exportar informes de más de 30 días la aplicación se cierra sin mostrar ningún mensaje.", comments: [], timeline: [{ label: "Incidencia creada", detail: "Daniel Ruiz", at: ago(3), icon: "add_circle" }] },
			{ id: "RYO-246", title: "Añadir a Marta como administradora del espacio", category: "Accesos", status: "Pendiente", priority: "Media", requester: "Carlos Vega", requesterEmail: "carlos@northstar.demo", team: "Soporte", assignees: ["emp-alvaro"], updated: "hace 1 h", createdAt: ago(7), description: "Necesitamos que Marta López tenga permisos de administración para gestionar el equipo.", comments: [], timeline: [{ label: "Incidencia creada", detail: "Carlos Vega", at: ago(7), icon: "add_circle" }] },
			{ id: "RYO-245", title: "Datos de facturación incorrectos en la factura", category: "Facturación", status: "En curso", priority: "Media", requester: "Ana Torres", requesterEmail: "ana@cliente.demo", team: "Finanzas", assignees: ["emp-maria"], updated: "hace 2 h", createdAt: ago(18), description: "La dirección fiscal de la última factura no coincide con los datos del espacio de trabajo.", comments: [], timeline: [{ label: "Incidencia creada", detail: "Ana Torres", at: ago(18), icon: "add_circle" }] },
			{ id: "RYO-244", title: "No recibimos el correo para restablecer contraseña", category: "Accesos", status: "Resuelta", priority: "Baja", requester: "Javier Soto", requesterEmail: "javier@cliente.demo", team: "Soporte", assignees: ["emp-maria"], updated: "ayer", createdAt: ago(29), description: "El correo de restablecimiento estaba llegando a la carpeta de correo no deseado.", comments: [], timeline: [{ label: "Incidencia creada", detail: "Javier Soto", at: ago(29), icon: "add_circle" }, { label: "Incidencia resuelta", detail: "María López", at: ago(27), icon: "check_circle" }] },
			{ id: "RYO-243", title: "Consulta sobre la integración con Slack", category: "Integraciones", status: "Resuelta", priority: "Baja", requester: "Paula Gómez", requesterEmail: "paula@northstar.demo", team: "Producto", assignees: ["emp-daniel"], updated: "ayer", createdAt: ago(46), description: "Consulta sobre las notificaciones de nuevas incidencias en Slack.", comments: [], timeline: [{ label: "Incidencia creada", detail: "Paula Gómez", at: ago(46), icon: "add_circle" }, { label: "Incidencia resuelta", detail: "Daniel Ruiz", at: ago(43), icon: "check_circle" }] },
		],
		conversations: [
			{ id: "chat-support", type: "group", groupId: "grp-support", name: "Soporte", initials: "SP", members: ["emp-alvaro", "emp-maria", "emp-paula"], time: "10:42", unread: 2, messages: [{ id: uid("m"), authorId: "emp-maria", text: "¿Alguien puede revisar el pago RYO-248?", at: ago(1), attachments: [] }, { id: uid("m"), authorId: "emp-alvaro", text: "Lo tengo. Voy a comprobar el proveedor.", at: ago(.8), attachments: [] }] },
			{ id: "chat-product", type: "group", groupId: "grp-product", name: "Producto", initials: "PR", members: ["emp-alvaro", "emp-daniel", "emp-paula"], time: "09:18", unread: 0, messages: [{ id: uid("m"), authorId: "emp-daniel", text: "He subido una compilación con el arreglo del exportador.", at: ago(2), attachments: [] }] },
			{ id: "chat-maria", type: "direct", name: "María López", initials: "ML", members: ["emp-alvaro", "emp-maria"], time: "Ayer", unread: 0, messages: [{ id: uid("m"), authorId: "emp-maria", text: "Ya he resuelto la incidencia del restablecimiento de contraseña.", at: ago(20), attachments: [] }] },
			{ id: "chat-daniel", type: "direct", name: "Daniel Ruiz", initials: "DR", members: ["emp-alvaro", "emp-daniel"], time: "Ayer", unread: 0, messages: [{ id: uid("m"), authorId: "emp-alvaro", text: "Te asigno el error al exportar el informe.", at: ago(27), attachments: [] }] },
		],
		notifications: [
			{ id: uid("n"), title: "Incidencia asignada", body: "Te han asignado RYO-248 · Pago con tarjeta", at: ago(.2), read: false },
			{ id: uid("n"), title: "Nuevo comentario", body: "María López comentó en RYO-248", at: ago(1), read: true },
			{ id: uid("n"), title: "Cambio de estado", body: "RYO-244 se marcó como resuelta", at: ago(4), read: true },
		],
		activity: [],
	};

	function migrate(data) {
		if (!data) return structuredClone(seed);
		const s = { ...structuredClone(seed), ...data, ui: { sidebarCollapsed: false, ...(data.ui || {}) } };
		s.company = { ...seed.company, ...data.company };
		s.profile = { ...seed.profile, ...data.profile, notifications: { ...seed.profile.notifications, ...data.profile?.notifications } };
		s.employees = data.employees?.length ? data.employees : seed.employees;
		s.groups = Array.isArray(data.groups) ? data.groups : seed.groups;
		s.incidents = (Array.isArray(data.incidents) ? data.incidents : seed.incidents).map(old => ({ ...old, assignees: old.assignees || [], comments: old.comments || [], timeline: old.timeline || [], createdAt: old.createdAt || ago(24) }));
		const hasInternalChatModel = Array.isArray(data.conversations) && data.conversations.every(c => c.members?.length && c.type);
		s.conversations = hasInternalChatModel ? data.conversations.map(c => ({ ...c, id: c.id || uid("chat"), members: c.members, messages: (c.messages || []).map(m => typeof m === "string" ? ({ id: uid("m"), authorId: "emp-alvaro", text: m, at: ago(1), attachments: [] }) : ({ ...m, id: m.id || uid("m"), authorId: m.authorId || (m.mine ? "emp-alvaro" : "emp-maria"), text: m.text || "", at: m.at || ago(1), attachments: m.attachments || [] })) })) : structuredClone(seed.conversations);
		s.notifications = data.notifications || seed.notifications;
		s.activity = data.activity || [];
		return s;
	}
	let state;
	try { state = migrate(JSON.parse(localStorage.getItem(STORE) || localStorage.getItem(LEGACY_STORE))); }
	catch { state = structuredClone(seed); }
	const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch { notify("No se pudo guardar el cambio. Puede que los archivos adjuntos superen el espacio disponible."); } };
	const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const lineIcons = {
        space_dashboard: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M10 9v12"/>',
        confirmation_number: '<path d="M4 5h16a1 1 0 0 1 1 1v3a3 3 0 0 0 0 6v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a3 3 0 0 0 0-6V6a1 1 0 0 1 1-1Z"/><path d="M13 8v1m0 2v2m0 2v1"/>',
        forum: '<path d="M16 17h3l3 2V8h-4M2 4h16v11H6l-4 3z"/>',
        help: '<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 1 1 5 2.2c-2.1 1.4-2.1 1.7-2.1 2.3m0 2.8h.01"/>',
        notifications: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0"/>',
        expand_more: '<path d="m6 9 6 6 6-6"/>',
        more_horiz: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="2.8"/>',
        left_panel_open: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16m4-11 3 3-3 3"/>',
        left_panel_close: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16m7-11-3 3 3 3"/>',
        add: '<path d="M12 5v14M5 12h14"/>',
        search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',
        table_rows: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14h18"/>',
        view_kanban: '<path d="M3 4h5v15H3zm7 0h4v11h-4zm6 0h5v13h-5z"/>',
        inbox: '<path d="M3 13 6 5h12l3 8v6H3z"/><path d="M3 13h5l2 3h4l2-3h5"/>',
        sync: '<path d="M20 5v5h-5M4 19v-5h5m-4-4a7 7 0 0 1 12-4l3 4m-1 4a7 7 0 0 1-12 4l-3-4"/>',
        schedule: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
        check_circle: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
        groups: '<path d="M3 19v-2a4 4 0 0 1 4-4h5a4 4 0 0 1 4 4v2m1-6a4 4 0 0 1 4 4v2"/><circle cx="9.5" cy="7" r="3"/><path d="M17 4a3 3 0 0 1 0 6"/>',
        person_off: '<circle cx="12" cy="7.5" r="3.5"/><path d="M5 20v-1a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v1M4 4l16 16"/>',
        mode_comment: '<path d="M3 4h18v13H8l-5 4z"/>',
        close: '<path d="m6 6 12 12M18 6 6 18"/>',
        download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
        auto_awesome: '<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z"/>'
    };
    const icon = name => Object.hasOwn(lineIcons, name) ? `<svg class="material-symbols-rounded ryo-symbol" aria-hidden="true" focusable="false" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${lineIcons[name]}</svg>` : `<span class="material-symbols-rounded" aria-hidden="true">${name}</span>`;
	const page = document.body.dataset.page || "home";
	const me = () => state.employees.find(x => x.id === state.profile.employeeId) || state.employees[0];
	const isAdmin = () => me()?.role === "Administrador";
	const activeTickets = () => state.incidents.filter(i => i.status !== "Resuelta");
	const myNotifications = () => state.notifications.filter(n => !n.recipientId || n.recipientId === me().id);
	const unreadTotal = () => myNotifications().filter(n => !n.read).length;
	const statusLabels = { active: "Disponible", away: "Ausente", busy: "Ocupado", offline: "Desconectado" };
	const presence = id => state.employees.find(x => x.id === id)?.status || "offline";
	const initials = s => String(s || "?").trim().split(/\s+/).map(x => x[0]).slice(0, 2).join("").toUpperCase();
	const employee = id => state.employees.find(x => x.id === id);
	const group = id => state.groups.find(x => x.id === id);
	const time = stamp => {
		try { return new Intl.DateTimeFormat("es-ES", { timeZone: state.company.timezone, day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(stamp)); }
		catch { return new Date(stamp).toLocaleString("es-ES"); }
	};
	const relative = stamp => { const diff = Math.max(0, (Date.now() - new Date(stamp).getTime()) / 60000); return diff < 1 ? "ahora" : diff < 60 ? `hace ${Math.floor(diff)} min` : diff < 1440 ? `hace ${Math.floor(diff / 60)} h` : "ayer"; };
	function notify(message) { const el = document.getElementById("toast"); if (!el) return; el.textContent = message; el.classList.add("show"); clearTimeout(notify.timer); notify.timer = setTimeout(() => el.classList.remove("show"), 3000); }
	function addNotification(title, body, enabled = true, recipientId = me().id, target = null) { if (!enabled) return; if (recipientId === me().id) systemNotification(title, body); state.notifications.unshift({ id: uid("n"), recipientId, target: target || notificationTarget(body), title, body, at: new Date().toISOString(), read: false }); save(); }
	function notificationTarget(body) { const incidentId=String(body).match(/RYO-\d+/)?.[0]; return incidentId ? { incidentId } : null; }
    function record(incident, label, detail, iconName = "history") { incident.timeline.unshift({ label, detail, actorId: me()?.id || "", at: new Date().toISOString(), icon: iconName }); incident.updated = "ahora"; save(); }
	function avatar(person, extra = "") { const src = person?.photo; return `<span class="avatar avatar-${esc(person?.color || "soft")} ${extra}">${src ? `<img src="${src}" alt="">` : esc(person?.initials || initials(person?.name))}<i class="presence-dot ${esc(person?.status || "offline")}" title="${esc(statusLabels[person?.status] || "Desconectado")}"></i></span>`; }
	const incidentStages = Object.freeze(["Abierta", "En curso", "Pendiente", "Resuelta"]);
	const visibleStatus = status => status === "Pendiente" ? "En revisión" : status;
	const historicStatusText = text => String(text ?? "").replace(/Pendiente/g, "En revisión");
	function statusBadge(status) { const klass = status.toLowerCase().replaceAll(" ", "-"); return `<span class="status status-${klass}"><i></i>${esc(visibleStatus(status))}</span>`; }
	function priorityBadge(value) { return `<span class="priority priority-${String(value).toLowerCase()}"><i></i>${esc(value)}</span>`; }
	function assignedNames(item) { return (item.assignees || []).map(id => employee(id)?.name || group(id)?.name).filter(Boolean); }
	function assigneesCell(item) { const names = assignedNames(item); return names.length ? `<span class="assignee-cell">${esc(names.join(", "))}</span>` : `<span class="muted">Sin asignar</span>`; }
	function ticketRow(i) { if(!canViewIncident(i)) return ""; return `<tr data-open="${esc(i.id)}"><td class="ticket-ref">${esc(i.id)}</td><td class="title-cell"><button type="button" class="ticket-title-button">${esc(i.title)}</button><small>${esc(i.category)} · ${(i.comments || []).length} comentarios</small></td><td><span class="person-cell">${avatar({ initials: initials(i.requester), color: "soft" })}${esc(i.requester)}</span></td><td>${assigneesCell(i)}</td><td>${priorityBadge(i.priority)}</td><td>${statusBadge(i.status)}</td><td class="muted">${esc(i.updated || relative(i.createdAt))}</td></tr>`; }
	const logoSrc = "../assets/img/onlyLogoIcon.png";
	function shell(crumb, body) {
		const p = me();
		return `<aside class="sidebar ${state.ui?.sidebarCollapsed ? "collapsed" : ""}" id="sidebar"><a class="brand" href="home.html"><img src="${logoSrc}" alt="Logo RYO"><span>ryo<span class="brand-dot">.</span></span></a><button class="company-switch" data-action="company-menu">${state.company.logo ? `<img class="company-logo" src="${state.company.logo}" alt="">` : `<span class="workspace-mark">${esc(initials(state.company.name).slice(0, 1))}</span>`}<span class="workspace-name"><b>${esc(state.company.name)}</b><small>${isAdmin() ? "Administrador" : esc(p.role)}</small></span>${icon("expand_more")}</button><div class="nav-label">ESPACIO DE TRABAJO</div><nav><a class="nav-link ${page === "home" ? "active" : ""}" href="home.html">${icon("space_dashboard")}<span>Resumen</span></a><a class="nav-link ${page === "incidents" ? "active" : ""}" href="ocurrences.html">${icon("confirmation_number")}<span>Incidencias</span><span class="nav-count">${myIncidents().length}</span></a><a class="nav-link ${page === "chat" ? "active" : ""}" href="chat.html">${icon("forum")}<span>Mensajes</span>${myChats().some(c => unreadChat(c)) ? `<i class="nav-unread" aria-label="Mensajes sin leer"></i>` : ""}</a>${analyticsNav()}<button class="nav-link mobile-profile" data-action="profile-menu" aria-label="Mi perfil">${avatar(p, "small-avatar")}<span>Perfil</span></button></nav><div class="sidebar-bottom"><button class="nav-link plain" data-action="settings">${icon("settings")}<span>Configuración</span></button><button class="profile profile-button" data-action="profile-menu">${avatar(p, "profile-avatar")}<span class="profile-copy"><b>${esc(state.profile.name)}</b><small>${esc(state.profile.role)} · ${esc(statusLabels[state.profile.status])}</small></span><span class="more-button">${icon("more_horiz")}</span></button><button class="sidebar-collapse" data-action="toggle-sidebar" aria-label="${state.ui?.sidebarCollapsed ? "Expandir" : "Minimizar"} barra lateral">${icon(state.ui?.sidebarCollapsed ? "left_panel_open" : "left_panel_close")}<span>Minimizar menú</span></button></div></aside><main class="main-area ${state.ui?.sidebarCollapsed ? "collapsed" : ""}"><header class="topbar"><div class="breadcrumbs"><span>${esc(state.company.name)}</span><span class="crumb-sep">/</span><b>${esc(crumb)}</b></div><div class="top-actions"><span class="sync-note"><i></i> Datos de prueba</span><button class="icon-button" data-action="help" aria-label="Ayuda">${icon("help")}</button><button class="icon-button notification" data-action="notifications" aria-label="Notificaciones">${icon("notifications")}${unreadTotal() ? `<i>${unreadTotal()}</i>` : ""}</button></div></header><div class="page-content">${body}</div></main><div id="overlay-root"></div><div id="toast" class="toast" role="status"></div><input hidden id="avatar-file" type="file" accept="image/*"><input hidden id="company-logo-file" type="file" accept="image/*"><input hidden id="import-file" type="file" accept="application/json,.json"><input hidden id="attachment-file" type="file" accept="image/*,.pdf,application/pdf" multiple>`;
	}

	function statusCounts() {
		const counts = new Map(incidentStages.map(status => [status, 0]));
		state.incidents.filter(canViewIncident).forEach(item => { if (typeof item.status === "string" && item.status) counts.set(item.status, (counts.get(item.status) || 0) + 1); });
		return Array.from(counts, ([status, count]) => ({ status, count, label: visibleStatus(status) }));
	}
	function categoryCounts() {
		const counts = new Map();
		state.incidents.filter(canViewIncident).forEach(item => { const name = item.category || ""; counts.set(name, (counts.get(name) || 0) + 1); });
		return Array.from(counts, ([category, count]) => ({ category, count, label: category || "Sin categoría" })).sort((a,b) => a.label.localeCompare(b.label, "es"));
	}
	const chartColors = ["#467fce", "#8d66cb", "#db9c41", "#388f72", "#bc618c", "#228a99", "#bc604f", "#6879a8"];
	function donutChart(items, kind) {
		const { total, segments } = window.RyoOperations.distribution(items);
		const format = new Intl.NumberFormat("es-ES", { style: "percent", maximumFractionDigits: 1 });
		const data = segments.map((item, index) => {
			const url = new URLSearchParams(kind === "status" ? { status: item.label } : item.category ? { category: item.category } : { uncategorized: "1" });
			return { ...item, href: "ocurrences.html?" + url, pct: format.format(item.share), color: chartColors[index] || "hsl(" + (index * 137.508 % 360).toFixed(2) + " 42% 52%)" };
		});
		const arcs = data.filter(x => x.count).map(x => `<a tabindex="-1" href="${esc(x.href)}"><circle cx="60" cy="60" r="44" pathLength="100" stroke="${x.color}" stroke-dasharray="${x.share * 100} 100" stroke-dashoffset="${-x.start * 100}" transform="rotate(-90 60 60)"><title>${esc(x.label)}: ${x.count} (${esc(x.pct)})</title></circle></a>`).join("");
		const legend = data.map(x => `<li><a href="${esc(x.href)}"><i aria-hidden="true" style="--donut-swatch:${x.color}"></i><span>${esc(x.label)}</span><strong>${x.count}</strong><small>${esc(x.pct)}</small></a></li>`).join("");
		return `<div class="distribution" data-distribution="${kind}"><div class="distribution-figure"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="distribution-track" cx="60" cy="60" r="44"></circle>${arcs}</svg><span class="distribution-total"><strong>${total}</strong><small>${total === 1 ? "incidencia" : "incidencias"}</small></span></div>${legend ? `<ul class="distribution-legend" aria-label="Valores y filtros por ${kind === "status" ? "estado" : "categoría"}">${legend}</ul>` : '<p class="distribution-empty">No hay incidencias visibles.</p>'}</div>`;
	}
	function homePage() {
		const stats = statusCounts();
		const recent = state.incidents.filter(canViewIncident).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);
		const dayLabel = new Intl.DateTimeFormat("es-ES", { weekday: "long", day: "numeric", month: "long", timeZone: state.company.timezone }).format(new Date()).toLocaleUpperCase("es-ES");
		const resolved = state.incidents.filter(i => i.status === "Resuelta").length;
		const high = activeTickets().filter(i => i.priority === "Alta").length;
		return `<section class="welcome-row"><div><div class="eyebrow">${esc(dayLabel)}</div><h1>Hola, ${esc(state.profile.name.split(" ")[0])} <span class="welcome-star">${icon("auto_awesome")}</span></h1><p>Este es el estado de ${esc(state.company.name)} esta semana.</p></div></section>${weeklyCards()}<section class="dashboard-grid"><article class="panel chart-panel"><div class="panel-heading"><div><h2>Incidencias por estado</h2><p>Selecciona un color o un estado para filtrar las incidencias.</p></div><span class="chart-period">Ahora</span></div>${donutChart(stats, "status")}</article><article class="panel chart-panel category-panel"><div class="panel-heading"><div><h2>Solicitudes por categoría</h2><p>Selecciona un color o una categoría para filtrar las incidencias.</p></div>${icon("donut_small")}</div>${donutChart(categoryCounts(), "category")}</article></section><section class="panel recent-panel dashboard-recent"><div class="panel-heading"><div><h2>Incidencias recientes</h2><p>Actividad de tu equipo</p></div><a class="text-link" href="ocurrences.html">Ver todas ${icon("arrow_forward")}</a></div><div class="table-wrap"><table class="incident-table"><colgroup><col class="col-ref"><col class="col-title"><col class="col-requester"><col class="col-assignee"><col class="col-priority"><col class="col-status"><col class="col-updated"></colgroup><thead><tr><th>REFERENCIA</th><th>INCIDENCIA</th><th>SOLICITANTE</th><th>ASIGNADA A</th><th>PRIORIDAD</th><th>ESTADO</th><th>ACTUALIZADA</th></tr></thead><tbody>${recent.map(ticketRow).join("")}</tbody></table></div></section>`;
	}
    const queue = window.RyoIncidentQueue;
    const queueViewKey = "ryo-incident-view";
    function readQueueView() {
        try { return queue.cleanView(localStorage.getItem(queueViewKey)); } catch { return "table"; }
    }
    let queueView = page === "incidents" ? readQueueView() : "table";
    const filters = page === "incidents" ? { ...queue.defaults } : null;
    const filterFields = { status: "filter-status", priority: "filter-priority", assignee: "filter-assignee", requester: "filter-requester", category: "filter-category", query: "incident-search" };
    function syncQueueURL() {
        if (!filters) return;
        const params = new URLSearchParams(location.search);
        const requested = params.get("status");
        const status = requested === "En revisión" ? "Pendiente" : requested;
        filters.status = queue.stages.includes(status) || state.incidents.some(item => canViewIncident(item) && item.status === status) ? status : "";
        filters.category = params.get("uncategorized") === "1" ? queue.uncategorized : params.get("category") || "";
        filters.activeOnly = params.get("active") === "1";
    }
    syncQueueURL();
    function setQueueURL() {
        const url = new URL(location.href);
        for (const [key, value] of Object.entries({ status: visibleStatus(filters.status), category: filters.category === queue.uncategorized ? "" : filters.category, uncategorized: filters.category === queue.uncategorized ? "1" : "", active: filters.activeOnly ? "1" : "" })) {
            if (value) url.searchParams.set(key, value);
            else url.searchParams.delete(key);
        }
        history.replaceState(null, "", url);
    }
    const queueStatusMeta = {
        "Abierta": ["tray", "inbox"],
        "En curso": ["work", "sync"],
        "Pendiente": ["wait", "schedule"],
        "Resuelta": ["done", "check_circle"]
    };
    const visibleQueue = () => state.incidents.filter(canViewIncident);
    function queueStatusStrip(items) {
        return queue.stages.map(status => {
            const [tone, symbol] = queueStatusMeta[status];
            const count = items.filter(item => item.status === status).length;
            return `<button type="button" class="queue-stage tone-${tone}" data-queue-stage="${esc(status)}" aria-pressed="${filters.status === status}"><span class="queue-stage-icon">${icon(symbol)}</span><span class="queue-stage-label">${esc(visibleStatus(status))}</span><strong>${count}</strong></button>`;
        }).join("");
    }
    function queueOption(value, label, selected) {
        return `<option value="${esc(value)}"${value === selected ? " selected" : ""}>${esc(label)}</option>`;
    }
    function queueSelect(key, label, first, options) {
        return `<label class="queue-field" for="${filterFields[key]}"><span>${label}</span><select id="${filterFields[key]}">${[["", first], ...options].map(([value, name]) => queueOption(value, name, filters[key])).join("")}</select></label>`;
    }
    function queueCard(item) {
        const names = assignedNames(item);
        const person = (item.assignees || []).map(employee).find(Boolean);
        const comments = (item.comments || []).length;
        return `<article class="queue-card" draggable="true" data-queue-card="${esc(item.id)}">
            <div class="queue-card-meta"><span class="queue-ref">${esc(item.id)}</span>${priorityBadge(item.priority)}</div>
            <button type="button" class="queue-card-title" data-open="${esc(item.id)}">${esc(item.title)}</button>
            <p class="queue-card-category">${esc(item.category)} <span aria-hidden="true">·</span> ${esc(item.requester)}</p>
            <div class="queue-card-footer"><span class="queue-card-owner">${person ? avatar(person, "queue-person") : icon(names.length ? "groups" : "person_off")}<span>${esc(names.join(", ") || "Sin asignar")}</span></span><span class="queue-comments" title="${comments} comentarios" aria-label="${comments} comentarios">${icon("mode_comment")} ${comments}</span></div>
        </article>`;
    }
    function queueBoard(items) {
        return `<div class="queue-board-scroll" tabindex="0" role="region" aria-label="Tablero de incidencias por estado"><div class="queue-board">${queue.group(items).map(({ status, items: records }) => {
            const tone = queueStatusMeta[status]?.[0] || "tray";
            const drop = queue.stages.includes(status) ? ` data-queue-drop="${esc(status)}"` : "";
            return `<section class="queue-lane tone-${tone}"${drop} aria-label="${esc(visibleStatus(status))}: ${records.length}"><h3><span></span>${esc(visibleStatus(status))} <b>${records.length}</b></h3><div class="queue-lane-cards">${records.length ? records.map(queueCard).join("") : '<p class="queue-empty-lane">Sin incidencias</p>'}</div></section>`;
        }).join("")}</div></div>`;
    }
    function queueTable(items) {
        return `<div class="queue-table-scroll" tabindex="0" role="region" aria-label="Tabla de incidencias"><table class="incident-table queue-table"><colgroup><col class="col-ref"><col class="col-title"><col class="col-requester"><col class="col-assignee"><col class="col-priority"><col class="col-status"><col class="col-updated"></colgroup><thead><tr><th scope="col">Referencia</th><th scope="col">Incidencia</th><th scope="col">Solicitante</th><th scope="col">Asignada a</th><th scope="col">Prioridad</th><th scope="col">Estado</th><th scope="col">Actualizada</th></tr></thead><tbody>${items.map(ticketRow).join("")}</tbody></table></div>`;
    }
    function queueResults(all, items) {
        if (!items.length && queueView === "table") return `<div class="queue-empty">${icon("inbox")}<strong>${all.length ? "No hay coincidencias" : "No tienes incidencias visibles"}</strong><span>${all.length ? "Prueba a cambiar la búsqueda o los filtros." : "Las nuevas solicitudes aparecerán aquí."}</span>${all.length ? '<button class="queue-text-button" type="button" data-action="clear-filters">Limpiar filtros</button>' : ""}</div>`;
        if (queueView === "kanban") return (items.length ? "" : `<p class="queue-board-empty">${all.length ? "No hay coincidencias con los filtros actuales." : "No tienes incidencias visibles."}</p>`) + queueBoard(items);
        return queueTable(items);
    }
    function queueCount(all, results) {
        return `${results.length} de ${all.length} ${all.length === 1 ? "incidencia" : "incidencias"}`;
    }
    function incidentPage() {
        const all = visibleQueue();
        const results = queue.match(all, filters, assignedNames);
        const listOptions = values => [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b, "es")).map(x => [x, x]);
        const categories = listOptions([...all.map(x => x.category), filters.category === queue.uncategorized ? "" : filters.category]);
        if (all.some(x => !x.category) || filters.category === queue.uncategorized) categories.push([queue.uncategorized, "Sin categoría"]);
        const states = [...new Set([...queue.stages, ...all.map(x => x.status).filter(Boolean)])];
        return `<div class="ops-desk">
            <section class="ops-header" aria-labelledby="ops-title">
                <div><p class="ops-kicker"><span></span> RYO / MESA DE SOPORTE</p><h1 id="ops-title">Incidencias<span>.</span></h1><p class="ops-description">Revisa la cola, asigna responsables y sigue cada solicitud hasta su resolución.</p></div>
                <button type="button" class="ops-new" data-action="new-ticket">${icon("add")} Nueva incidencia</button>
            </section>
            <div class="queue-stages" id="queue-stages" aria-label="Filtrar por estado">${queueStatusStrip(all)}</div>
            <section class="queue-workspace" aria-labelledby="queue-title">
                <div class="queue-header">
                    <div class="queue-heading"><h2 id="queue-title">Cola de trabajo</h2><span id="result-count" role="status">${queueCount(all, results)}</span></div>
                    <div class="queue-switch" role="group" aria-label="Vista de incidencias">
                        <button type="button" data-queue-view="table" aria-pressed="${queueView === "table"}">${icon("table_rows")} Tabla</button>
                        <button type="button" data-queue-view="kanban" aria-pressed="${queueView === "kanban"}">${icon("view_kanban")} Kanban</button>
                    </div>
                </div>
                <div class="queue-filters">
                    <label class="queue-field queue-find" for="incident-search"><span>Buscar</span><span class="queue-search-box">${icon("search")}<input id="incident-search" type="search" value="${esc(filters.query)}" placeholder="ID, asunto o persona"></span></label>
                    ${queueSelect("status", "Estado", "Todos", states.map(x => [x, visibleStatus(x)]))}
                    ${queueSelect("priority", "Prioridad", "Todas", ["Alta", "Media", "Baja"].map(x => [x, x]))}
                    ${queueSelect("assignee", "Asignada a", "Todas", [...state.employees.map(x => [x.id, x.name]), ...state.groups.map(x => [x.id, `Grupo: ${x.name}`])])}
                    ${queueSelect("requester", "Solicitante", "Todos", listOptions(all.map(x => x.requester)))}
                    ${queueSelect("category", "Categoría", "Todas", categories)}
                    <button class="queue-text-button" type="button" data-action="clear-filters">Limpiar</button>
                </div>
                <button class="queue-active-tag" type="button" id="queue-active-tag" data-action="clear-active" ${filters.activeOnly ? "" : "hidden"}>Solo activas ${icon("close")}</button>
                <div class="queue-results" id="queue-results">${queueResults(all, results)}</div>
                <footer class="queue-footer"><span id="queue-footer-hint">${queueView === "kanban" ? "Arrastra una tarjeta o cambia su estado desde el detalle." : "Selecciona una incidencia para abrir su detalle."}</span><button class="queue-text-button" type="button" data-action="export">${icon("download")} Exportar incidencias</button></footer>
            </section>
        </div>`;
    }

	function conversationTitle(c) { return c.type === "group" ? c.name : employee(c.members.find(id => id !== me().id))?.name || c.name; }
	function currentChat() { const id = sessionStorage.getItem("ryo-chat"); return myChats().find(x => x.id === id) || myChats()[0]; }
	function messageMarkup(m, c) {
		const author = employee(m.authorId) || { name: "Empleado", initials: "?", status: "offline", color: "soft" };
		const shared = m.incidentId ? state.incidents.find(i => i.id === m.incidentId && canViewIncident(i)) : null;
		return `<article data-message-id="${esc(m.id)}" class="message-row ${m.authorId === me().id ? "mine" : ""}">${m.authorId === me().id ? "" : avatar(author, "message-avatar")}<div class="message-wrap"><small>${esc(author.name)} · ${esc(time(m.at))}</small>${m.text ? `<div class="message-bubble">${esc(m.text).replace(/(^|\s)(@[\wáéíóúñ-]+)/gi, '$1<span class="mention">$2</span>')}</div>` : ""}${shared ? `<button class="shared-ticket-card" data-open="${esc(shared.id)}">${icon("confirmation_number")}<span><b>${esc(shared.id)} · ${esc(shared.title)}</b><small>${esc(shared.category)} · ${esc(visibleStatus(shared.status))}</small></span>${icon("arrow_forward")}</button>` : ""}${m.incidentId && !shared ? `<div class="shared-ticket-card unavailable">La incidencia no está disponible o se ha borrado</div>` : ""}${(m.attachments || []).map(f => f.type?.startsWith("image/") ? `<a class="attachment image-attachment" href="${f.data}" target="_blank"><img src="${f.data}" alt="${esc(f.name)}"></a>` : `<a class="attachment pdf-attachment" href="${f.data}" download="${esc(f.name)}">${icon("picture_as_pdf")}<span><b>${esc(f.name)}</b><small>PDF adjunto</small></span>${icon("download")}</a>`).join("")}${reactionMarkup(m, c)}</div></article>`;
	}
	function chatPage() {
		const c = currentChat();
		if (!c) return `<section class="panel empty-state"><h2>Mensajes</h2><p>No tienes conversaciones todavía.</p><button class="button primary" data-action="new-chat">Nueva conversación</button></section>`;
		const chatPerson = c.type === "direct" ? employee(c.members.find(id => id !== me().id)) : null;
		return `<section class="chat-panel" aria-label="Espacio de mensajes"><aside class="chat-list"><div class="chat-list-head"><h2>Mensajes</h2><span class="inbox-count">${myChats().reduce((n, x) => n + unreadChat(x), 0)}</span><button class="icon-button new-chat-button" data-action="new-chat" aria-label="Nuevo chat" title="Nuevo chat">${icon("edit_square")}</button></div><label class="search-box chat-search">${icon("search")}<input id="chat-search" type="search" placeholder="Buscar conversación"></label><div class="inbox-tabs"><button class="selected" data-inbox="all">Todos</button><button data-inbox="unread">No leídos</button></div><div class="conversation-list">${myChats().map(x => { const other = employee(x.members.find(id => id !== me().id)); const person = x.type === "direct" ? other : null; return `<button class="conversation ${x.id === c.id ? "selected" : ""}" data-chat="${esc(x.id)}"><span class="avatar avatar-soft chat-avatar ${person ? `presence-wrap ${person.status}` : "group-avatar"}">${person ? esc(person.initials) : chatLogo(x)}${person ? `<i class="presence-dot ${person.status}"></i>` : ""}</span><span class="conversation-copy"><span><b>${esc(conversationTitle(x))}</b><small>${esc(x.time || "")}</small></span><span><small>${esc(x.messages.at(-1)?.text || (x.messages.at(-1)?.incidentId ? "Incidencia compartida" : x.messages.at(-1)?.attachments?.length ? "Archivo adjunto" : "") || (x.type === "group" ? `${x.members.length} miembros` : "Conversación nueva"))}</small>${unreadChat(x) ? `<i class="unread-badge">${unreadChat(x)}</i>` : ""}</span></span></button>`; }).join("")}</div></aside><div class="chat-thread"><header class="thread-head"><button aria-label="Abrir detalles del grupo" data-action="group-details" class="chat-title-avatar ${chatPerson ? "with-presence" : ""}">${c.type === "group" ? chatLogo(c) : esc(chatPerson?.initials || "?")}${chatPerson ? `<i class="presence-dot ${chatPerson.status}"></i>` : ""}</button><button data-action="group-details" class="thread-title-copy"><b>${esc(conversationTitle(c))}</b><small>${c.type === "group" ? `${c.members.map(id => employee(id)?.name).filter(Boolean).join(", ")}` : statusLabels[presence(c.members.find(id => id !== me().id))] || "Empleado"}</small></button><div class="thread-actions"><button class="icon-button mobile-chat-back" data-action="chat-back" aria-label="Volver a conversaciones">${icon("arrow_back")}</button><button class="icon-button" data-action="search-chat" aria-label="Buscar en el chat">${icon("search")}</button><button class="icon-button" data-action="chat-menu" aria-label="Opciones del chat">${icon("more_vert")}</button></div></header><div class="thread-search hidden" id="thread-search"><label class="search-box">${icon("search")}<input id="message-search" type="search" placeholder="Buscar palabras en este chat..."></label><button class="icon-button" data-action="close-search">${icon("close")}</button></div><div class="messages-area" id="messages-area">${c.messages.length ? c.messages.map(m => messageMarkup(m, c)).join("") : `<div class="empty-chat">${icon("waving_hand")}<b>Empieza la conversación</b><span>Este chat es privado para los empleados seleccionados.</span></div>`}</div><div class="mention-suggestions hidden" id="mention-suggestions"></div><form class="composer" id="chat-form"><div class="composer-input"><button type="button" class="attach-button" data-action="attach-menu" aria-label="Adjuntar archivo">${icon("add")}</button><input id="message-input" name="text" placeholder="Escribe un mensaje… Usa @ para mencionar" autocomplete="off"><button type="submit" aria-label="Enviar mensaje">${icon("send")}</button></div><small>Intro para enviar · @todos notifica al grupo entero</small></form></div><aside id="group-panel" class="group-panel hidden"></aside></section>`;
	}
	function syncTheme() {
		const theme = state.profile.theme === "dark" ? "dark" : "light";
		document.documentElement.dataset.theme = theme;
		window.ryoDesktop?.setTheme?.(theme);
	}
	function render() {
        const reading = page === "chat" && (innerWidth > 760 || sessionStorage.getItem("ryo-chat")) ? currentChat() : null;
        if(reading && unreadChat(reading)) { reading.unreadBy ||= {}; reading.unreadBy[me().id]=0; save(); }
		const content = page === "home" ? homePage() : page === "incidents" ? incidentPage() : page === "chat" ? chatPage() : operationsPage();
		const root = document.getElementById("app"); root.innerHTML = shell(({home: "Resumen", incidents: "Incidencias", chat: "Mensajes", analysis: "Análisis", company: "Empresa"})[page], content);
		syncTheme();
		document.documentElement.dataset.reduceMotion = String(!!state.profile.reduceMotion);
		document.documentElement.dataset.fontSize = state.profile.fontSize || "normal";
		if (page === "chat") { const area = document.getElementById("messages-area"); if (area) { const target=sessionStorage.getItem("ryo-message-target"); const row=target && [...area.querySelectorAll(".message-row")].find(x=>x.dataset.messageId===target); if(row) {row.scrollIntoView({block:"center"}); row.classList.add("message-highlight"); sessionStorage.removeItem("ryo-message-target");} else area.scrollTop=area.scrollHeight; } document.body.classList.toggle("chat-open", !!sessionStorage.getItem("ryo-chat")); }
	}

	function addAssignee(incident, value) {
		if (!value) return;
		const fullscreen = !!document.querySelector(".ticket-fullscreen");
		const target = employee(value) || group(value); if (!target || incident.assignees.includes(value)) return;
		incident.assignees.push(value);
		const who = target.name;
		record(incident, `${employee(value) ? "Persona añadida" : "Grupo añadido"}: ${who}`, `${state.profile.name} · ${time(new Date())}`, "person_add");
		addNotification("Asignación de incidencia", `${state.profile.name} ha añadido ${who} a ${incident.id}`, state.profile.notifications.assignment);
		openIncident(incident.id, fullscreen);
		notify(`${who} se ha añadido a ${incident.id}`);
	}
	function detailDate(stamp) {
	    return Number.isFinite(Date.parse(stamp))
	        ? `<time datetime="${esc(stamp)}">${esc(time(stamp))}</time>`
	        : `<span class="incident-empty">Fecha no disponible</span>`;
	}
	function activityHTML(incident) {
	    const comments = (incident.comments || []).map(comment => ({
	        kind: "comment",
	        label: employee(comment.authorId)?.name || comment.author || "Empleado",
	        detail: comment.body,
	        at: comment.createdAt,
	        icon: "mode_comment"
	    }));
	    const events = (incident.timeline || []).filter(event => {
	        if (event.label !== "Nuevo comentario" || event.icon !== "mode_comment") return true;
	        // The separately stored audit entry and its comment are not two visible activities.
	        return !comments.some(comment => comment.label === event.detail &&
	            Math.abs(Date.parse(comment.at) - Date.parse(event.at)) < 2000);
	    }).map(event => ({ ...event, kind: "event" }));
	    const entries = [...events, ...comments].sort((a, b) => (Date.parse(a.at) || 0) - (Date.parse(b.at) || 0));
	    if (!entries.length) return `<p class="incident-empty">Todavía no hay actividad.</p>`;
	    return `<ol class="incident-history">${entries.map(entry =>
	        `<li class="incident-entry incident-entry--${entry.kind}">
	            <span class="incident-entry-marker">${icon(Object.hasOwn(lineIcons, entry.icon) ? entry.icon : "schedule")}</span>
	            <div class="incident-entry-text"><div class="incident-entry-title"><b>${esc(entry.kind === "event" && /^Estado cambiado/.test(entry.label) ? historicStatusText(entry.label) : entry.label)}</b>${detailDate(entry.at)}</div>${entry.detail ? `<p>${esc(entry.detail)}</p>` : ""}</div>
	        </li>`).join("")}</ol>`;
	}
	function detailMarkup(item, fullscreen = false) {
	    const id = esc(item.id);
	    const category = esc(item.category || "Sin categoría");
	    const requester = item.requester || "Sin solicitante";
	    const assignees = item.assignees || [];
	    const assignable = [...state.employees, ...state.groups].filter(candidate => !assignees.includes(candidate.id));
	    const assigneeOptions = assignable.map(candidate =>
	        `<option value="${esc(candidate.id)}">${candidate.members ? "Grupo · " : ""}${esc(candidate.name)}</option>`
	    ).join("");
	    const names = assignees.map(assigneeId => {
	        const person = employee(assigneeId) || group(assigneeId);
	        return person ? `<span class="assignment-chip">${person.members ? icon("groups") : avatar(person)}<b>${esc(person.name)}</b><button type="button" data-action="remove-assignee" data-id="${id}" data-value="${esc(assigneeId)}" aria-label="Quitar ${esc(person.name)}">×</button></span>` : "";
	    }).join("");
	    const resolved = item.status === "Resuelta";
	    const fullscreenLabel = fullscreen ? "Salir de pantalla completa" : "Ver a pantalla completa";
	    const statusOptions = [...new Set([...incidentStages, item.status].filter(Boolean))].map(status =>
	        `<option value="${esc(status)}"${item.status === status ? " selected" : ""}>${esc(visibleStatus(status))}</option>`).join("");
	    const comments = item.comments?.length || 0;
	    return `<div class="incident-layout">
	        <header class="incident-toolbar">
	            <div class="incident-trail"><span>Incidencias /</span><strong>${id}</strong></div>
	            <div class="incident-tools">
	                <button type="button" class="incident-quick ${resolved ? "" : "action-primary"}" data-action="toggle-resolve" data-id="${id}" aria-label="${resolved ? "Reabrir incidencia" : "Marcar resuelta"}">${icon(resolved ? "sync" : "check_circle")} ${resolved ? "Reabrir" : "Marcar resuelta"}</button>
	                ${isAdmin() ? `<button type="button" class="icon-button" data-action="ticket-menu" aria-label="Opciones de incidencia" title="Opciones de incidencia">${icon("more_horiz")}</button>` : ""}
	                <button type="button" class="icon-button" data-action="fullscreen-ticket" aria-label="${fullscreenLabel}" title="${fullscreenLabel}"><svg class="ryo-symbol" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${fullscreen ? '<path d="M4 10h6V4m10 10h-6v6"/>' : '<path d="M10 4H4v6m10 10h6v-6"/>'}</svg></button>
	                <button type="button" class="icon-button" data-action="close" aria-label="Cerrar" title="Cerrar">${icon("close")}</button>
	            </div>
	        </header>
	        <div class="incident-headline">
	            <h2 id="incident-dialog-title">${esc(item.title)}</h2>
	            <div class="incident-tags">${statusBadge(item.status)} ${priorityBadge(item.priority)} <span class="incident-category">${category}</span>
	                <button type="button" class="incident-jump" data-incident-jump="incident-properties">Ver propiedades</button>
	            </div>
	        </div>
	        <div class="incident-columns">
	            <div class="incident-content">
	                <article class="incident-original" aria-labelledby="incident-description-heading">
	                    <header>${icon("confirmation_number")}<h3 id="incident-description-heading">Descripción original</h3>${detailDate(item.createdAt)}</header>
	                    <p>${esc(item.description || "No se ha añadido una descripción.")}</p>
	                </article>
	                <section aria-labelledby="incident-activity-heading">
	                    <h3 id="incident-activity-heading" class="incident-section-heading">${icon("schedule")} Actividad de la incidencia <span class="incident-section-count">${comments} ${comments === 1 ? "comentario" : "comentarios"}</span></h3>
	                    ${activityHTML(item)}
	                    ${resolved ? `<p class="incident-empty" role="note">La incidencia está cerrada. Reábrela para añadir comentarios.</p>` : `
	                    <form class="incident-comment" id="comment-form" data-id="${id}">
	                        <label for="incident-comment-text">Añadir un comentario</label>
	                        <textarea id="incident-comment-text" name="comment" rows="3" placeholder="Escribe un comentario…" required></textarea>
	                        <button class="button primary" type="submit">${icon("mode_comment")} Comentar</button>
	                    </form>`}
	                </section>
	            </div>
	            <aside class="incident-properties" aria-labelledby="incident-properties">
	                <h3 id="incident-properties" class="incident-section-heading" tabindex="-1">Propiedades</h3>
	                <section class="incident-context-box" aria-labelledby="incident-properties-status">
	                    <h3 id="incident-properties-status">Seguimiento</h3>
	                    <label class="incident-control-label" for="status-select">Estado</label>
	                    <select id="status-select" data-id="${id}">${statusOptions}</select>
	                    <dl class="incident-context-field"><dt>Prioridad</dt><dd>${priorityBadge(item.priority)}</dd></dl>
	                    <dl class="incident-context-field"><dt>Categoría</dt><dd>${category}</dd></dl>
	                    ${item.team ? `<dl class="incident-context-field"><dt>Equipo</dt><dd>${esc(item.team)}</dd></dl>` : ""}
	                </section>
	                <section class="incident-context-box" aria-labelledby="incident-requester-heading">
	                    <h3 id="incident-requester-heading">Solicitante</h3>
	                    <div class="incident-requester">${avatar({ initials: initials(requester), color: "soft" })}
	                        <span><b>${esc(requester)}</b>${item.requesterEmail ? `<small>${esc(item.requesterEmail)}</small>` : ""}</span>
	                    </div>
	                </section>
	                <section class="incident-context-box" aria-labelledby="incident-assignment-heading">
	                    <h3 id="incident-assignment-heading">Personas y grupos asignados</h3>
	                    <div class="assignment-list">${names || `<span class="incident-empty">Nadie asignado todavía.</span>`}</div>
	                    <label class="incident-control-label" for="assignee-select">Asignar a</label>
	                    <div class="incident-assignment-control">
	                        <select id="assignee-select" data-id="${id}"${!assignable.length ? " disabled" : ""}><option value="">${assignable.length ? "Persona o grupo…" : "Sin asignaciones disponibles"}</option>${assigneeOptions}</select>
	                        <button type="button" class="button secondary" data-action="add-assignee" data-id="${id}"${!assignable.length ? " disabled" : ""}>${icon("add")} Añadir</button>
	                    </div>
	                </section>
	            </aside>
	        </div>
	    </div>`;
	}
	function openIncident(id, fullscreen = false) {
	    const item = state.incidents.find(x => x.id === id);
	    if (!item || !canViewIncident(item)) { notify("La incidencia no está disponible o se ha borrado"); return; }
	    const root = document.getElementById("overlay-root");
	    const previous = root.querySelector(".incident-workspace");
	    const active = previous?.contains(document.activeElement) ? document.activeElement : null;
	    const scroller = previous?.querySelector(".incident-columns");
	    const scrollTop = scroller?.scrollTop || 0;
	    root.innerHTML = `<div class="overlay ${fullscreen ? "full-overlay" : ""}" data-close><section class="${fullscreen ? "ticket-fullscreen" : "drawer"} incident-workspace" role="dialog" aria-modal="true" aria-labelledby="incident-dialog-title">${detailMarkup(item, fullscreen)}</section></div>`;
	    const dialog = root.querySelector(".incident-workspace");
	    dialog.querySelector(".incident-columns").scrollTop = scrollTop;
	    const controls = 'button:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], input:not(:disabled)';
	    const close = dialog.querySelector('[data-action="close"]');
	    const before = [...(previous?.querySelectorAll(controls) || [])];
	    const focus = [...dialog.querySelectorAll(controls)];
	    const same = active && focus.find(element => active.id ? element.id === active.id :
	        active.dataset.action ? element.dataset.action === active.dataset.action && element.dataset.value === active.dataset.value :
	        before.indexOf(active) === focus.indexOf(element));
	    (same || close)?.focus({ preventScroll: true });
	    dialog.addEventListener("click", event => {
	        const jump = event.target.closest("[data-incident-jump]");
	        if (jump) document.getElementById(jump.dataset.incidentJump)?.focus();
	    });
	    dialog.addEventListener("keydown", event => {
	        if (event.key !== "Tab") return;
	        const buttons = [...dialog.querySelectorAll(controls)].filter(element => element.getClientRects().length);
	        const first = buttons[0], last = buttons.at(-1);
	        if (!first) return;
	        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
	        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
	    });
	}
	function createIncidentModal() {
		document.getElementById("overlay-root").innerHTML = `<div class="overlay" data-close><section class="modal" role="dialog" aria-modal="true"><header class="modal-head"><div><div class="eyebrow">NUEVA SOLICITUD</div><h2>Crear incidencia</h2><p>Registra el problema y asígnalo a personas o grupos.</p></div><button class="icon-button" data-action="close">${icon("close")}</button></header><form id="new-ticket-form"><label class="field-label">Título <span>*</span><input name="title" required maxlength="120" placeholder="Ej. No puedo acceder a mi cuenta"></label><label class="field-label">Descripción <span>*</span><textarea name="description" required rows="3" placeholder="Cuéntanos qué ha ocurrido…"></textarea></label><div class="form-row"><label class="field-label">Categoría<select name="category"><option>Aplicación</option><option>Pagos</option><option>Accesos</option><option>Facturación</option><option>Integraciones</option><option>Otro</option></select></label><label class="field-label">Prioridad<select name="priority"><option>Baja</option><option selected>Media</option><option>Alta</option></select></label></div><div class="form-row"><label class="field-label">Solicitante<input name="requester" value="${esc(state.profile.name)}" required></label><label class="field-label">Asignar a<select name="assignee"><option value="">Sin asignar</option>${state.employees.map(x => `<option value="${x.id}">${esc(x.name)}</option>`).join("")}${state.groups.map(x => `<option value="${x.id}">Grupo · ${esc(x.name)}</option>`).join("")}</select></label></div><footer class="modal-foot"><button type="button" class="button secondary" data-action="close">Cancelar</button><button class="button primary" type="submit">Crear incidencia ${icon("arrow_forward")}</button></footer></form></section></div>`;
	}
	function ticketMenu(id) { showModal(`<header class="modal-head"><div><div class="eyebrow">${esc(id)}</div><h2>Gestionar incidencia</h2></div><button class="icon-button" data-action="close">${icon("close")}</button></header><div class="attachment-options"><button data-action="edit-ticket">${icon("edit")} Editar incidencia</button><button class="danger-option" data-action="delete-ticket">${icon("delete")} Eliminar incidencia</button></div>`, "attachment-modal"); }
	function editIncidentModal(id) { const i = state.incidents.find(x => x.id === id); if (!i) return; showModal(`<header class="modal-head"><div><div class="eyebrow">${esc(i.id)}</div><h2>Editar incidencia</h2></div><button class="icon-button" data-action="close">${icon("close")}</button></header><form id="edit-ticket-form" data-id="${esc(i.id)}"><label class="field-label">Título<input name="title" value="${esc(i.title)}" required></label><label class="field-label">Descripción<textarea name="description" rows="4" required>${esc(i.description)}</textarea></label><div class="form-row"><label class="field-label">Categoría<select name="category">${["Aplicación", "Pagos", "Accesos", "Facturación", "Integraciones", "Otro"].map(x => `<option ${i.category === x ? "selected" : ""}>${x}</option>`).join("")}</select></label><label class="field-label">Importancia<select name="priority">${["Alta", "Media", "Baja"].map(x => `<option ${i.priority === x ? "selected" : ""}>${x}</option>`).join("")}</select></label></div><footer class="modal-foot"><button type="button" class="button secondary" data-action="close">Cancelar</button><button class="button primary">Guardar cambios</button></footer></form>`); }
	function deleteIncident(id) { const item = state.incidents.find(x => x.id === id); if (!item || !confirm(`¿Eliminar la incidencia ${id}?`)) return; state.incidents = state.incidents.filter(x => x.id !== id); save(); document.getElementById("overlay-root").innerHTML = ""; if (page === "incidents") render(); notify(`Incidencia ${id} eliminada`); }
	function showModal(content, klass = "") { document.getElementById("overlay-root").innerHTML = `<div class="overlay" data-close><section class="modal ${klass}" role="dialog" aria-modal="true">${content}</section></div>`; }
	function profileMenu() {
        showPopover(`<b>${esc(me().name)}</b><small>${esc(me().role)}</small><div class="submenu-parent"><button>${statusLabels[me().status]} ${icon("chevron_right")}</button><div class="submenu">${Object.entries(statusLabels).map(([key,label]) => key === "active" ? `<button data-presence="active" data-duration="0">${label}</button>` : `<div class="submenu-parent"><button>${label} ${icon("chevron_right")}</button><div class="submenu">${[[15,"15 minutos"],[30,"30 minutos"],[60,"1 hora"],[480,"8 horas"],[1440,"24 horas"],[0,"Siempre"]].map(([n,t])=>`<button data-presence="${key}" data-duration="${n}">${t}</button>`).join("")}</div></div>`).join("")}</div></div><button data-action="my-profile">Mi perfil y ajustes</button><button data-action="change-avatar">Cambiar foto</button><button data-action="settings">Configuración</button><button data-action="logout">Cerrar sesión</button>`, "profile");
    }
	function settingsModal(tab = "personal") {
		if (!isAdmin() && ["company", "employees", "groups", "data"].includes(tab)) tab = "personal";
		const tabs = `${isAdmin() ? `<button data-settings-tab="company" class="${tab === "company" ? "selected" : ""}">${icon("apartment")} Empresa</button><button data-settings-tab="employees" class="${tab === "employees" ? "selected" : ""}">${icon("badge")} Empleados</button><button data-settings-tab="groups" class="${tab === "groups" ? "selected" : ""}">${icon("groups")} Grupos</button>` : ""}<button data-settings-tab="personal" class="${tab === "personal" ? "selected" : ""}">${icon("person")} Apariencia</button><button data-settings-tab="notifications" class="${tab === "notifications" ? "selected" : ""}">${icon("notifications")} Avisos</button>${isAdmin() ? `<button data-settings-tab="data" class="${tab === "data" ? "selected" : ""}">${icon("database")} Datos</button>` : ""}`;
		let panel = "";
		if (tab === "company") panel = `<h3>Configuración de empresa</h3><p>Nombre e identidad del espacio de trabajo.</p><form id="company-form"><label class="field-label">Nombre de la empresa<input name="name" value="${esc(state.company.name)}" required></label><label class="field-label">Logotipo<input type="file" name="logo" accept="image/*"><small>PNG o JPEG, recomendado cuadrado.</small></label>${state.company.logo ? `<img class="company-preview" src="${state.company.logo}" alt="Logotipo actual">` : ""}<button class="button primary">Guardar cambios</button></form>`;
		else if (tab === "employees") panel = `<div class="settings-panel-heading"><div><h3>Empleados</h3><p>Administra las personas y los grupos a los que pertenecen.</p></div><button class="button primary" data-action="add-employee">${icon("person_add")} Añadir empleado</button></div><div class="management-list">${state.employees.map(e => `<div class="management-row">${avatar(e)}<span><b>${esc(e.name)}</b><small>${esc(e.username || e.email)} · ${esc(e.role)}</small></span><span class="member-groups">${state.groups.filter(g => g.members.includes(e.id)).map(g => esc(g.name)).join(", ")}</span><button class="icon-button" data-action="edit-employee" data-id="${e.id}" aria-label="Editar">${icon("edit")}</button><button class="icon-button danger-icon" data-action="delete-employee" data-id="${e.id}" aria-label="Eliminar">${icon("delete")}</button></div>`).join("")}</div>`;
		else if (tab === "groups") panel = `<div class="settings-panel-heading"><div><h3>Grupos</h3><p>Un empleado puede pertenecer a varios grupos.</p></div><button class="button primary" data-action="add-group">${icon("group_add")} Crear grupo</button></div><div class="management-list">${state.groups.map(g => `<div class="management-row group-row">${icon("groups")}<span><b>${esc(g.name)}</b><small>${g.members.length} empleados · ${g.members.map(id => employee(id)?.name).filter(Boolean).join(", ")}</small></span><button class="icon-button" data-action="edit-group" data-id="${g.id}" aria-label="Editar">${icon("edit")}</button><button class="icon-button danger-icon" data-action="delete-group" data-id="${g.id}" aria-label="Eliminar">${icon("delete")}</button></div>`).join("")}</div>`;
		else if (tab === "notifications") panel = `<h3>Notificaciones</h3><p>Avisos del sistema: ${state.profile.notifications.system ? "activados" : "desactivados"}. En estado Ocupado se silencian los avisos automáticos.</p><button class="button secondary" data-action="enable-notifications">Activar avisos del sistema</button><button class="button secondary" data-action="test-notification">Probar aviso</button><p>Elige qué actividad quieres recibir como aviso.</p><div class="toggle-list">${[["assignment", "Cuando me añaden a una incidencia"], ["updates", "Cuando cambia una incidencia asignada"], ["mentions", "Cuando me mencionan en un chat"], ["all", "Cuando alguien menciona a @todos"]].map(([key, label]) => `<label class="toggle-row"><span><b>${label}</b><small>Aviso en el centro de notificaciones</small></span><input type="checkbox" data-notification-setting="${key}" ${state.profile.notifications[key] ? "checked" : ""}></label>`).join("")}</div>`;
		else if (tab === "data") panel = `<h3>Datos de la empresa</h3><p>Importa o exporta los datos de prueba en formato JSON.</p><div class="data-actions"><button class="button secondary" data-action="export">${icon("download")} Exportar incidencias</button><button class="button secondary" data-action="export-all">${icon("database")} Exportar todos los datos</button><button class="button secondary" data-action="import">${icon("upload_file")} Importar datos JSON</button></div><div class="settings-divider"></div><button class="button danger-button" data-action="reset">${icon("restart_alt")} Restablecer datos de demostración</button>`;
		else panel = `<h3>Mi perfil y preferencias</h3><p>Actualiza tus datos y personaliza RYO para trabajar a tu manera.</p><div class="preference-grid"><label class="field-label">Nombre<input id="setting-name" value="${esc(state.profile.name)}"></label><label class="field-label">Correo<input id="setting-email" type="email" value="${esc(state.profile.email)}"></label><label class="field-label">Apariencia<select id="setting-theme"><option value="light" ${state.profile.theme === "light" ? "selected" : ""}>Claro</option><option value="dark" ${state.profile.theme === "dark" ? "selected" : ""}>Oscuro</option></select></label><label class="field-label">Tamaño de letra<select id="setting-font"><option value="normal" ${state.profile.fontSize === "normal" ? "selected" : ""}>Normal</option><option value="large" ${state.profile.fontSize === "large" ? "selected" : ""}>Grande</option><option value="xlarge" ${state.profile.fontSize === "xlarge" ? "selected" : ""}>Muy grande</option></select></label><label class="field-label">Zona horaria<select id="setting-timezone"><option>Europe/Madrid</option><option>Atlantic/Canary</option><option>Europe/London</option><option>America/Mexico_City</option><option>America/Bogota</option><option>America/Argentina/Buenos_Aires</option></select></label><label class="field-label">Foto de perfil<input id="profile-photo-input" type="file" accept="image/*"></label></div><label class="toggle-row"><span>Pasar a ausente tras 15 minutos sin actividad</span><input type="checkbox" data-preference="autoAway" ${state.profile.autoAway !== false ? "checked" : ""}></label><label class="toggle-row"><span>Reducir animaciones</span><input type="checkbox" data-preference="reduceMotion" ${state.profile.reduceMotion ? "checked" : ""}></label><button class="button primary" data-action="save-preferences">Guardar preferencias</button>`;
		showModal(`<header class="modal-head settings-modal-head"><div><div class="eyebrow">PREFERENCIAS</div><h2>Configuración</h2></div><button class="icon-button" data-action="close">${icon("close")}</button></header><div class="settings-layout"><nav class="settings-tabs">${tabs}</nav><section class="settings-content">${panel}</section></div>`, "settings-modal");
		const tz = document.getElementById("setting-timezone"); if (tz) tz.value = state.company.timezone;
	}
	function employeeForm(id = "") {
		const e = employee(id) || { name: "", email: "", role: "Empleado", groups: [] };
		showModal(`<header class="modal-head"><div><div class="eyebrow">EQUIPO</div><h2>${id ? "Editar empleado" : "Añadir empleado"}</h2></div><button class="icon-button" data-action="close">${icon("close")}</button></header><form id="employee-form" data-id="${esc(id)}"><label class="field-label">Nombre<input name="name" value="${esc(e.name)}" required></label><label class="field-label">Usuario<input name="username" pattern="[A-Za-z0-9_.-]{3,32}" value="${esc(e.username || "")}" required autocomplete="off"><small>3–32 letras, números, puntos o guiones.</small></label>${!id ? `<label class="field-label">Contraseña inicial<input name="initialPassword" type="password" minlength="8" required autocomplete="new-password"><small>Se solicitará una contraseña nueva al primer acceso.</small></label>` : ""}<label class="field-label">Rol<select name="role"><option ${e.role === "Empleado" ? "selected" : ""}>Empleado</option><option ${e.role === "Agente de soporte" ? "selected" : ""}>Agente de soporte</option><option ${e.role === "Desarrollador" ? "selected" : ""}>Desarrollador</option><option ${e.role === "Administrador" ? "selected" : ""}>Administrador</option></select></label><fieldset class="member-picker"><legend>Grupos</legend>${state.groups.map(g => `<label><input type="checkbox" name="groups" value="${g.id}" ${e.groups.includes(g.id) ? "checked" : ""}> ${esc(g.name)}</label>`).join("")}</fieldset><footer class="modal-foot"><button class="button secondary" type="button" data-action="back-settings" data-tab="employees">Cancelar</button><button class="button primary">${id ? "Guardar cambios" : "Añadir empleado"}</button></footer></form>`);
	}
	function groupForm(id = "") {
		const g = group(id) || { name: "", members: [me().id] };
		showModal(`<header class="modal-head"><div><div class="eyebrow">EQUIPO</div><h2>${id ? "Editar grupo" : "Crear grupo"}</h2></div><button class="icon-button" data-action="close">${icon("close")}</button></header><form id="group-form" data-id="${esc(id)}">${!id ? `<label class="toggle-row"><span>Crear chat automáticamente</span><input type="checkbox" name="createChat" checked></label>` : ""}<label class="field-label">Nombre del grupo<input name="name" value="${esc(g.name)}" required></label><fieldset class="member-picker"><legend>Miembros</legend>${state.employees.map(e => `<label>${avatar(e)}<input type="checkbox" name="members" value="${e.id}" ${g.members.includes(e.id) ? "checked" : ""}> ${esc(e.name)}</label>`).join("")}</fieldset><footer class="modal-foot"><button type="button" class="button secondary" data-action="close">Cancelar</button><button class="button primary">${id ? "Guardar cambios" : "Crear grupo"}</button></footer></form>`);
	}
    let pendingGroupLogo="";
    function newChatModal(groupMode = false) {
        showModal(`<header class="modal-head"><h2>${groupMode ? "Crear grupo" : "Nueva conversación"}</h2><button class="icon-button" data-action="close">${icon("close")}</button></header>${groupMode ? `<form id="new-chat-form"><input type="hidden" name="type" value="group"><button type="button" class="group-logo-editor" data-action="new-group-logo">${pendingGroupLogo ? `<img src="${pendingGroupLogo}" alt="">` : `<span>GR</span>`}<i>${icon("edit")}</i></button><label class="field-label">Nombre del grupo<input name="name" required maxlength="80"></label><label class="field-label">Buscar empleados<input type="search" data-contact-search placeholder="Escribe un nombre"></label><div class="contact-picker">${state.employees.filter(p=>p.id!==me().id).map(p=>`<label class="contact-choice">${avatar(p)}<span>${esc(p.name)}</span><input type="checkbox" name="members" value="${esc(p.id)}"></label>`).join("")}</div><button class="button primary">Crear grupo</button></form>` : `<button class="button primary" data-action="create-chat-group">${icon("group_add")} Crear grupo</button><label class="field-label">Buscar empleado<input id="employee-search" type="search" placeholder="Nombre o usuario"></label><div class="contact-picker">${state.employees.filter(p=>p.id!==me().id).map(p=>`<button data-direct="${esc(p.id)}">${avatar(p)}<span>${esc(p.name)}<small>${esc(p.username || "")}</small></span></button>`).join("")}</div>`}`);
    }
    function unreadChat(c) { return c?.unreadBy?.[me().id] || 0; }
    function receivedByOthers(c) { c.unreadBy ||= {}; c.members.filter(id=>id!==me().id).forEach(id=>c.unreadBy[id]=(c.unreadBy[id] || 0)+1); }
    function myChats() { return state.conversations.filter(c => c.members.includes(me().id)); }
    function involved(i) {
        return (i.assignees || []).some(id => id === me().id || group(id)?.members.includes(me().id)) || (i.mentionedIds || []).includes(me().id) || (i.participantIds || []).includes(me().id) || (i.comments || []).some(c => c.authorId === me().id || c.body?.toLowerCase().includes(`@${me().name.split(" ")[0].toLowerCase()}`));
    }
    function myIncidents() { return activeTickets().filter(involved); }
    function canViewIncident(i) { return isAdmin() || involved(i) || i.createdBy === me().id || i.requester === me().name; }
    function chatAdmin(c) { return c?.members.includes(me().id) && (c.admins || [c.createdBy || c.members[0]]).includes(me().id); }
    function groupInitials(name) { const parts=String(name).trim().split(/\s+/); return (parts.length>1 ? parts[0][0]+parts[1][0] : parts[0].slice(0,2)).toUpperCase(); }
    function chatLogo(c) { return c.logo ? `<span class="group-photo-slot"><img src="${esc(c.logo)}" alt=""></span>` : esc(groupInitials(c.name)); }
    const analysisSession = () => employee(sessionStorage.getItem("ryo-employee-id"));
    const canOpenCompany = () => analysisSession()?.role === "Administrador";
    function analyticsNav() {
        const link = (key, href, label, pictogram) => `<a class="nav-link analytics-nav-link ${page === key ? "active" : ""}" href="${href}" ${page === key ? 'aria-current="page"' : ""}>${pictogram}<span>${label}</span></a>`;
        const graph = '<svg class="material-symbols-rounded" aria-hidden="true" focusable="false" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 3v17h17M6 15l4-4 4 2 6-7"/></svg>';
        const building = '<svg class="material-symbols-rounded" aria-hidden="true" focusable="false" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 21h18M6 21V5h12v16M9 8h2m2 0h2m-6 4h2m2 0h2m-6 4h2m2 0h2"/></svg>';
        return link("analysis", "analisis.html", "Análisis", graph) + (canOpenCompany() ? link("company", "empresa.html", "Empresa", building) : "");
    }
    function operationsPage() {
        const ui = window.RyoOperationsView;
        if (!analysisSession()) return ui.restricted("Inicia sesión para consultar la actividad del espacio de trabajo.");
        if (page === "company" && !canOpenCompany()) return ui.restricted("Solo los administradores del espacio pueden consultar las métricas por empleado.");
        const days = new URLSearchParams(location.search).get("range");
        const report = RyoOperations.report({
            incidents: state.incidents.filter(canViewIncident),
            employees: page === "company" ? state.employees : [],
            groups: page === "company" ? state.groups : [],
            timezone: state.company.timezone, days
        });
        return page === "company" ? ui.organization(report, state.company) : ui.analysis(report);
    }
    function weeklyCards() {
        const t = RyoOperations.report({ incidents: state.incidents.filter(canViewIncident), timezone: state.company.timezone, days: 7 }).totals;
        const nf = new Intl.NumberFormat("es-ES", { maximumFractionDigits: 1 });
        const metrics = [["Incidencias recibidas", t.created], ["Incidencias resueltas", t.closed], ["Incidencias activas", t.active], ["Primera respuesta", t.response === null ? "Sin datos" : nf.format(t.response)+" min"]];
        return `<section class="stat-grid">${metrics.map(([label, amount], index) => `<a class="stat-card" href="analisis.html?range=7"><div class="stat-top"><span>${label}</span>${icon(index === 3 ? "schedule" : "space_dashboard")}</div><strong>${esc(amount)}</strong><small>${index === 2 ? "Sin resolver actualmente" : "Últimos 7 días"}</small><span class="card-chart-hint">Ver análisis ${icon("arrow_outward")}</span></a>`).join("")}</section>`;
    }

    function showPopover(content,kind) {
        const root = document.getElementById("overlay-root");
        root.innerHTML = `<div class="popover-dismiss" data-popover-close></div><section class="quick-popover ${kind}-popover" role="dialog" aria-label="${kind === "company" ? "Empresa" : "Perfil"}">${content}</section>`;
        if(kind === "company") { const rect=document.querySelector(".company-switch").getBoundingClientRect(); const el=root.querySelector("section"); el.style.top=`${rect.bottom+6}px`; el.style.left=`${rect.left}px`; }
    }
    function companyMenu() { showPopover(`<b>${esc(state.company.name)}</b>${[["company","Configuración"],["employees","Empleados"],["groups","Grupos"]].filter(([key])=>isAdmin() || key === "company").map(([key,label])=>`<button data-settings-tab="${key}">${label}</button>`).join("")}`,"company"); }
    function expirePresence() {
        let changed=false;
        state.employees.forEach(p=>{ if(p.statusUntil && Date.now() >= p.statusUntil) { p.status="active"; p.statusUntil=null; changed=true; } });
        if(me().status !== state.profile.status) { state.profile.status=me().status; changed=true; }
        if(changed) save(); return changed;
    }
    function reactionMarkup(m,c) {
        const reactions=m.reactions || {}, popupId=`reacciones-${esc(m.id)}`;
        const choices=[["👍","Me gusta"],["❤️","Me encanta"],["😂","Risa"],["😮","Sorpresa"],["😢","Tristeza"],["🔥","Excelente"],["🎉","Celebrar"],["👏","Aplausos"]];
        return `<div class="message-reactions">${Object.entries(reactions).filter(([,ids])=>ids.length).map(([emoji,ids])=>`<button type="button" data-react="${esc(emoji)}" data-message="${esc(m.id)}" class="${ids.includes(me().id) ? "selected" : ""}" title="${esc(ids.map(id=>employee(id)?.name || "Empleado eliminado").join(", "))}" aria-pressed="${ids.includes(me().id)}" aria-label="${esc(emoji)}: ${ids.length} reacciones">${esc(emoji)}${ids.length>1 ? ` ${ids.length}` : ""}</button>`).join("")}<button type="button" class="reaction-trigger" popovertarget="${popupId}" aria-label="Añadir reacción" title="Añadir reacción">${icon("add_reaction")}</button><div id="${popupId}" class="reaction-popup" popover role="group" aria-label="Elegir una reacción">${choices.map(([emoji,label],index)=>`<button type="button" data-react="${emoji}" data-message="${esc(m.id)}" aria-label="${label}" ${index===0 ? "autofocus" : ""}>${emoji}</button>`).join("")}</div>${chatAdmin(c) || m.authorId===me().id ? `<button type="button" data-delete-message="${esc(m.id)}" aria-label="Borrar mensaje">${icon("delete")}</button>` : ""}</div>`;
    }
    function groupDetails() {
        const c=currentChat(); if(!c || c.type!=="group") return; const admin=chatAdmin(c);
        const panel=document.getElementById("group-panel"); if(!panel) return;
        panel.innerHTML=`<div class="group-panel-head"><b>Detalles del grupo</b><button class="icon-button" data-action="close-group-panel" aria-label="Cerrar">${icon("close")}</button></div><div class="group-panel-body"><div class="group-avatar-editor"><span class="group-logo-editor" aria-hidden="true">${chatLogo(c)}</span>${admin ? `<button type="button" class="button secondary" data-action="group-logo-edit">${icon("edit")} Cambiar foto</button>` : ""}</div><label class="field-label">Nombre del grupo<input id="group-display-name" value="${esc(c.name)}" ${admin ? "" : "readonly"} maxlength="80"></label><h3>Miembros · ${c.members.length}</h3><div class="group-members-list">${c.members.map(id=>{const p=employee(id);return p ? `<div class="group-member-row">${avatar(p)}<span>${esc(p.name)}${id===me().id ? " (Tú)" : ""}</span><select data-group-role="${esc(id)}" ${!admin ? "disabled" : ""}><option value="member" ${!(c.admins||[]).includes(id) ? "selected" : ""}>Miembro</option><option value="admin" ${(c.admins||[]).includes(id) ? "selected" : ""}>Administrador</option><option value="remove">Quitar del grupo</option></select></div>` : ""}).join("")}</div>${admin ? `<label class="field-label">Añadir miembro<input id="group-add-search" type="search" placeholder="Buscar por nombre"></label><div class="contact-picker group-add-results">${state.employees.filter(p=>!c.members.includes(p.id)).map(p=>`<button data-add-group-member="${esc(p.id)}">${avatar(p)} ${esc(p.name)}</button>`).join("")}</div>` : ""}${!c.groupId ? `<button class="button secondary" data-action="leave-group">Abandonar grupo</button>` : ""}</div>`;
        panel.classList.remove("hidden");
    }
    async function deliverSystemNotification(title,body) {
        try {
            if(window.ryoDesktop) return await window.ryoDesktop.notify(title,body);
            if(!("Notification" in window) || Notification.permission!=="granted") return false;
            if("serviceWorker" in navigator) {
                const reg=await navigator.serviceWorker.getRegistration("/");
                if(reg && typeof reg.showNotification==="function") { await reg.showNotification(title,{body,icon:"/assets/ryo-favicon.ico"}); return true; }
            }
            new Notification(title,{body,icon:"/assets/ryo-favicon.ico"}); return true;
        } catch { notify("No se pudo mostrar el aviso del sistema."); return false; }
    }
    async function systemNotification(title,body) {
        if(!state.profile.notifications.system || state.profile.status === "busy") return false;
        return deliverSystemNotification(title,body);
    }
    document.addEventListener("click",async e=>{
        if(e.target.closest("[data-popover-close]")) document.getElementById("overlay-root").innerHTML="";
        const presence=e.target.closest("[data-presence]"); if(presence) { const p=me(); p.status=presence.dataset.presence; p.statusChangedAt=new Date().toISOString(); p.statusUntil=Number(presence.dataset.duration) ? Date.now()+Number(presence.dataset.duration)*60000 : null; state.profile.status=p.status; save(); render(); activeNow(); }
        const action=e.target.closest("[data-action]")?.dataset.action;
        if(action === "create-chat-group") newChatModal(true);
        if(action === "new-group-logo") { const draft=document.querySelector("#new-chat-form [name=name]")?.value || ""; const input=document.createElement("input");input.type="file";input.accept="image/*";input.onchange=async()=>{if(input.files[0]) {pendingGroupLogo=await readImage(input.files[0]);newChatModal(true);document.querySelector("#new-chat-form [name=name]").value=draft;}};input.click(); }

        const add=e.target.closest("[data-add-group-member]");if(add){const c=currentChat(),id=add.dataset.addGroupMember;if(chatAdmin(c)&&!c.members.includes(id)){c.members.push(id);if(c.groupId && group(c.groupId) && !group(c.groupId).members.includes(id))group(c.groupId).members.push(id);save();render();groupDetails();}}
        if(action === "leave-group") {const c=currentChat();if(c?.type==="group"&&!c.groupId){c.members=c.members.filter(id=>id!==me().id);c.admins=(c.admins||[]).filter(id=>id!==me().id);if(!c.admins.length&&c.members.length)c.admins=[c.members[0]];sessionStorage.removeItem("ryo-chat");save();render();}}

        if(action === "group-details") groupDetails();
        if(action === "close-group-panel") document.getElementById("group-panel")?.classList.add("hidden");
        if(action === "chat-back") { sessionStorage.removeItem("ryo-chat"); document.body.classList.remove("chat-open"); }
        if(action === "group-logo-edit") { const c=currentChat(); if(c?.type!=="group" || !chatAdmin(c)) return; const input=document.createElement("input"); input.type="file"; input.accept="image/*"; input.onchange=async()=>{const file=input.files[0]; if(file?.type.startsWith("image/")) { try { c.logo=await readImage(file); save(); if(currentChat()?.id===c.id) { const before=document.getElementById("messages-area")?.scrollTop ?? 0; render(); groupDetails(); const area=document.getElementById("messages-area"); if(area) area.scrollTop=before; document.querySelector('[data-action="group-logo-edit"]')?.focus({preventScroll:true}); } } catch { notify("No se pudo abrir la imagen del grupo"); } }}; input.click(); }
        const direct=e.target.closest("[data-direct]"); if(direct) { const id=direct.dataset.direct; let c=myChats().find(c=>c.type==="direct" && c.members.includes(id)); if(!c) { c={id:uid("chat"),type:"direct",members:[me().id,id],name:employee(id).name,messages:[],unread:0}; state.conversations.unshift(c); } sessionStorage.setItem("ryo-chat",c.id); save(); render(); }
        const reaction=e.target.closest("[data-react]"); if(reaction) { const c=currentChat(), m=c?.messages.find(m=>m.id===reaction.dataset.message); if(!m) return; m.reactions ||= {}; const emoji=reaction.dataset.react, ids=m.reactions[emoji] || []; m.reactions[emoji]=ids.includes(me().id) ? ids.filter(id=>id!==me().id) : [...ids,me().id]; const scroll=document.getElementById("messages-area").scrollTop; save(); render(); const area=document.getElementById("messages-area"); area.scrollTop=scroll; const row=[...area.querySelectorAll(".message-row")].find(node=>node.dataset.messageId===m.id); const activeChip=[...(row?.querySelectorAll(".message-reactions > [data-react]") || [])].find(node=>node.dataset.react===emoji); (activeChip || row?.querySelector(".reaction-trigger"))?.focus({preventScroll:true}); }
        const deletion=e.target.closest("[data-delete-message]"); if(deletion) { const c=currentChat(), m=c?.messages.find(m=>m.id===deletion.dataset.deleteMessage); if(m && (chatAdmin(c) || m.authorId===me().id) && confirm("¿Borrar este mensaje?")) { c.messages=c.messages.filter(x=>x.id!==m.id); save(); render(); } }
        if(action === "enable-notifications") { if(window.ryoDesktop) { state.profile.notifications.system=true; save(); notify("Avisos de escritorio activados"); return; } if(!("Notification" in window)) { notify("Este navegador no admite notificaciones del sistema"); return; } const permission=await Notification.requestPermission(); state.profile.notifications.system=permission === "granted"; if(permission==="granted" && "serviceWorker" in navigator) { try { await navigator.serviceWorker.register("/sw.js"); await navigator.serviceWorker.ready; } catch {} } save(); notify(permission==="granted" ? "Avisos del sistema activados" : "Permiso no concedido; revísalo en los ajustes del navegador"); }
        if(action === "test-notification") { if(!state.profile.notifications.system) notify("Activa primero los avisos del sistema"); else { const shown=await deliverSystemNotification("RYO · Aviso de prueba","Las notificaciones están activadas."); notify(shown ? "Aviso enviado al sistema" : "El sistema no pudo mostrar el aviso. Revisa los permisos del sistema."); } }
    });
    document.addEventListener("keydown",e=>{ if(e.key==="Escape") closeOverlay(); });
    document.addEventListener("input",e=>{if(e.target.id==="group-display-name") {const c=currentChat(),name=e.target.value.trim();if(chatAdmin(c)&&name){c.name=name;save();document.querySelector(".thread-title-copy b").textContent=name;const row=[...document.querySelectorAll(".conversation")].find(x=>x.dataset.chat===c.id);if(row)row.querySelector("b").textContent=name;}} if(e.target.matches("[data-contact-search],#group-add-search")) {const box=e.target.closest("form,.group-panel-body").querySelector(".contact-picker");box?.querySelectorAll("label,button").forEach(row=>row.hidden=!row.textContent.toLowerCase().includes(e.target.value.toLowerCase()));} if(e.target.id==="employee-search") document.querySelectorAll("[data-direct]").forEach(row=>row.hidden=!row.textContent.toLowerCase().includes(e.target.value.toLowerCase()));});
    document.addEventListener("change",e=>{
        if(e.target.id==="group-display-name") {const c=currentChat(),name=e.target.value.trim();if(chatAdmin(c)&&name&&name!==c.name){c.name=name;save();document.querySelector(".thread-title-copy b").textContent=name;document.querySelector(`.conversation[data-chat="${CSS.escape(c.id)}"] b`).textContent=name;} }
        if(e.target.dataset.groupRole){const c=currentChat(),id=e.target.dataset.groupRole;if(!chatAdmin(c))return;const role=e.target.value,originalMembers=[...c.members],originalAdmins=[...(c.admins||[])];if(role==="remove"){c.members=c.members.filter(x=>x!==id);if(c.groupId && group(c.groupId))group(c.groupId).members=group(c.groupId).members.filter(x=>x!==id);c.admins=(c.admins||[]).filter(x=>x!==id);}else{c.admins=(c.admins||[]).filter(x=>x!==id);if(role==="admin")c.admins.push(id);}if(!c.admins.length){c.members=originalMembers;c.admins=originalAdmins;if(c.groupId && group(c.groupId))group(c.groupId).members=[...originalMembers];notify("Debe quedar al menos un administrador");groupDetails();return;}save();render();groupDetails();}
        if(e.target.dataset.preference) {state.profile[e.target.dataset.preference]=e.target.checked; save(); document.documentElement.dataset.reduceMotion=String(!!state.profile.reduceMotion); activeNow();}
    });
    document.addEventListener("submit",e=>{ if(e.target.id!=="chat-members-form") return; e.preventDefault(); const c=currentChat(); if(!chatAdmin(c)) return; const f=new FormData(e.target), members=f.getAll("members"), admins=f.getAll("admins").filter(id=>members.includes(id)); if(!admins.length) {notify("Debe quedar al menos un administrador que sea miembro"); return;} c.members=members; c.admins=admins; save(); render(); if(members.includes(me().id)) groupDetails(); });
    window.addEventListener("storage", event=>{
        if(event.key!==STORE || !event.newValue) return;
        try {
            const previous=state, profile={...state.profile};
            state=migrate(JSON.parse(event.newValue));
            const person=state.employees.find(p=>p.id===profile.employeeId);
            if(!person) { location.href="../index.html"; return; }
            state.profile={...profile,name:person.name,role:person.role,status:person.status};
            myChats().forEach(c=>{
                const old=previous.conversations.find(p=>p.id===c.id);
                const unseen=c.messages.filter(m=>m.authorId!==me().id && !old?.messages.some(o=>o.id===m.id));
                if(unseen.length) systemNotification(`Nuevo mensaje · ${conversationTitle(c)}`,unseen.at(-1).text || "Archivo o incidencia compartida");
            });
            myNotifications().filter(n=>!previous.notifications.some(p=>p.id===n.id)).forEach(n=>systemNotification(n.title,n.body));
            const input=document.getElementById("message-input"), draft=input?.value;
            if(!document.querySelector("#overlay-root>*") && (!document.activeElement?.matches("input,textarea,select") || input===document.activeElement)) { render(); if(draft && document.getElementById("message-input")) {document.getElementById("message-input").value=draft; document.getElementById("message-input").focus();} }
        } catch { notify("No se pudo sincronizar el cambio local"); }
    });
    const sessionId=sessionStorage.getItem("ryo-employee-id");
    if(sessionId && employee(sessionId)) { const p=employee(sessionId); state.profile={...state.profile,employeeId:p.id,name:p.name,role:p.role,email:p.email || "",initials:p.initials,status:p.status}; }
    // Restore the original administrator if an older local profile changed its role.
    const owner=state.employees.find(p=>p.id==="emp-alvaro");
    if(owner && owner.role!=="Administrador") { owner.role="Administrador"; if(state.profile.employeeId===owner.id) state.profile.role="Administrador"; save(); }
    state.conversations.forEach(c=>{ c.unreadBy ||= { [c.members[0]]: c.unread || 0 }; if(c.type==="group") { c.createdBy ||= c.members[0]; c.admins ||= [c.createdBy]; } });
    expirePresence();
    save();
    setInterval(()=>{ if(expirePresence()) render(); },10000);
    document.addEventListener("visibilitychange",()=>{if(!document.hidden && expirePresence()) render();});

	render();
	let currentIncidentId = "";
    let queueDetailOpener = null;
    function closeOverlay() {
        const overlay = document.getElementById("overlay-root");
        if (!overlay) return;
        const restoreQueueFocus = !!overlay.querySelector(".drawer,.ticket-fullscreen") && !!queueDetailOpener;
        overlay.innerHTML = "";
        if (!restoreQueueFocus) return;
        const button = queueDetailOpener.isConnected ? queueDetailOpener : [...document.querySelectorAll(".queue-results [data-open]")].find(node => node.dataset.open === currentIncidentId);
        const focusTarget = button?.matches("button") ? button : button?.querySelector("button") || document.querySelector("[data-queue-view][aria-pressed=true]");
        queueDetailOpener = null;
        focusTarget?.focus({ preventScroll: true });
    }
	document.addEventListener("click", e => {
        const switcher = e.target.closest("[data-queue-view]");
        if (switcher) {
            queueView = queue.cleanView(switcher.dataset.queueView);
            try { localStorage.setItem(queueViewKey, queueView); } catch {}
            applyIncidentFilters();
            return;
        }
        const stage = e.target.closest("[data-queue-stage]");
        if (stage) {
            filters.status = filters.status === stage.dataset.queueStage ? "" : stage.dataset.queueStage;
            document.getElementById(filterFields.status).value = filters.status;
            setQueueURL();
            applyIncidentFilters();
            return;
        }

		const open = e.target.closest("[data-open]"); if (open) { e.preventDefault(); currentIncidentId = open.dataset.open; queueDetailOpener = open.closest(".queue-results") ? (open.matches("button") ? open : open.querySelector("button")) : null; openIncident(currentIncidentId); document.querySelector("#overlay-root [data-action=close]")?.focus({ preventScroll: true }); return; }
		const ticketChat = e.target.closest("[data-chat]"); if (ticketChat) { sessionStorage.setItem("ryo-chat", ticketChat.dataset.chat); const c = state.conversations.find(x => x.id === ticketChat.dataset.chat); if (c) { c.unreadBy ||= {}; c.unreadBy[me().id] = 0; } save(); render(); return; }
		const summary = e.target.closest("[data-summary-filter]"); if (summary) { window.location.href = "ocurrences.html?status=" + encodeURIComponent(summary.dataset.summaryFilter); return; }
		const tab = e.target.closest("[data-settings-tab]"); if (tab) { settingsModal(tab.dataset.settingsTab); return; }
		const inbox = e.target.closest("[data-inbox]"); if (inbox) { document.querySelectorAll("[data-inbox]").forEach(x => x.classList.toggle("selected", x === inbox)); document.querySelectorAll(".conversation").forEach(row => row.hidden = inbox.dataset.inbox === "unread" && !unreadChat(state.conversations.find(x => x.id === row.dataset.chat))); return; }
		const action = e.target.closest("[data-action]")?.dataset.action;
		if (action === "close" || (e.target.classList.contains("overlay") && e.target.hasAttribute("data-close"))) { closeOverlay(); return; }
		if (action === "back-settings") {settingsModal(e.target.closest("[data-tab]").dataset.tab);return;}
		if (action === "new-ticket") createIncidentModal();
		if (action === "toggle-sidebar") { state.ui = { ...state.ui, sidebarCollapsed: !state.ui?.sidebarCollapsed }; save(); render(); }
		if (action === "settings") settingsModal(isAdmin() ? "company" : "personal");
		if (action === "company-menu") companyMenu();
		if (action === "profile-menu" || action === "top-profile") profileMenu();
		if (action === "change-avatar") document.getElementById("avatar-file").click();
		if (action === "my-profile") settingsModal("personal");
		if (action === "logout") { sessionStorage.clear(); window.location.href = "../index.html"; }
		if (action === "set-presence") { state.profile.status = e.target.closest("[data-status]").dataset.status; me().status = state.profile.status; save(); if (state.profile.status === "active") activeNow(); render(); profileMenu(); notify(`Estado: ${statusLabels[state.profile.status]}`); }
		if (action === "notifications") notificationsPanel();
		if (action === "help") helpPanel();
		if (action === "fullscreen-ticket") openIncident(currentIncidentId, !document.querySelector(".ticket-fullscreen"));
		if (action === "ticket-menu") ticketMenu(currentIncidentId);
		if (action === "edit-ticket") editIncidentModal(currentIncidentId);
		if (action === "delete-ticket") deleteIncident(currentIncidentId);
		if (action === "show-response") showMetric("Tiempo de respuesta", "24 min", "Media de primera respuesta en esta demo.", state.incidents.filter(x => x.comments.length));
		if (action === "show-satisfaction") showMetric("Satisfacción", "96%", "Valor de encuesta de ejemplo. Las encuestas se conectarán en una fase posterior.", state.incidents.filter(x => x.status === "Resuelta"));
		if (action === "show-active") { window.location.href = "ocurrences.html?active=1"; }
		if (action === "send-ticket") { const item = state.incidents.find(x => x.id === e.target.closest("[data-id]").dataset.id); const c = currentChat(); c.messages.push({ id: uid("m"), authorId: me().id, text: "", at: new Date().toISOString(), attachments: [], incidentId: item.id }); receivedByOthers(c); c.time="Ahora"; save(); document.getElementById("overlay-root").innerHTML = ""; render(); }
        if (action === "toggle-resolve") { const item = state.incidents.find(x => x.id === e.target.closest("[data-id]").dataset.id); changeIncidentStatus(item, item?.status === "Resuelta" ? "En curso" : "Resuelta", { reopenDetail: true, fullscreen: !!e.target.closest(".ticket-fullscreen"), quick: true }); }
		if (action === "add-assignee") { const btn = e.target.closest("[data-id]"); const select = document.getElementById("assignee-select"); addAssignee(state.incidents.find(x => x.id === btn.dataset.id), select?.value); }
		if (action === "remove-assignee") { const fullscreen = !!document.querySelector(".ticket-fullscreen"); const btn = e.target.closest("[data-value]"); const item = state.incidents.find(x => x.id === btn.dataset.id); const id = btn.dataset.value; const target = employee(id) || group(id); item.assignees = item.assignees.filter(x => x !== id); record(item, `${target.members ? "Grupo" : "Persona"} quitado: ${target.name}`, state.profile.name, "person_remove"); openIncident(item.id, fullscreen); }
		if (action === "toggle-filters") document.getElementById("filter-panel")?.classList.toggle("hidden");
        if (action === "clear-filters") clearQueueFilters();
        if (action === "clear-active" && filters) { filters.activeOnly = false; setQueueURL(); applyIncidentFilters(); }
		if (action === "add-employee") employeeForm();
		if (action === "edit-employee") employeeForm(e.target.closest("[data-id]").dataset.id);
		if (action === "delete-employee") deleteEmployee(e.target.closest("[data-id]").dataset.id);
		if (action === "add-group") groupForm();
		if (action === "edit-group") groupForm(e.target.closest("[data-id]").dataset.id);
		if (action === "delete-group") deleteGroup(e.target.closest("[data-id]").dataset.id);
		if (action === "save-preferences") savePreferences();
		if (action === "company-logo") document.getElementById("company-logo-file").click();
		if (action === "export") exportData(false);
		if (action === "export-all") exportData(true);
		if (action === "import") document.getElementById("import-file").click();
		if (action === "reset") { if (confirm("¿Restablecer toda la información local de demostración?")) { localStorage.removeItem(STORE); localStorage.removeItem(LEGACY_STORE); state = structuredClone(seed); save(); render(); notify("Datos de demo restablecidos"); } }
		if (action === "new-chat") newChatModal();
		if (action === "attach-menu") attachmentMenu();
		if (action === "attach-file") document.getElementById("attachment-file").click();
		if (action === "share-ticket") shareTicketModal();
		if (action === "search-chat") { document.getElementById("thread-search")?.classList.toggle("hidden"); document.getElementById("message-search")?.focus(); }
		if (action === "close-search") { document.getElementById("thread-search")?.classList.add("hidden"); document.getElementById("message-search").value = ""; document.querySelectorAll(".message-row").forEach(x => x.classList.remove("search-match", "search-dim")); }
		if (action === "chat-menu") chatMenu();
		if (action === "clear-chat") clearChat();
		if (action === "delete-chat") deleteChat();
		if (action === "copy-email") navigator.clipboard?.writeText(helpEmail).then(() => notify("Correo copiado al portapapeles")).catch(() => notify(helpEmail));
		if (action === "mark-all-read") { myNotifications().forEach(n => n.read = true); save(); render(); notificationsPanel(); }
		if (action === "mark-notification") { const n = state.notifications.find(x => x.id === e.target.closest("[data-id]").dataset.id); if (!n) return; n.read=true; save(); const target=n.target || notificationTarget(n.body); if(target?.incidentId) { document.getElementById("overlay-root").innerHTML=""; render(); openIncident(target.incidentId); } else if(target?.chatId) { sessionStorage.setItem("ryo-chat",target.chatId); sessionStorage.setItem("ryo-message-target",target.messageId || ""); location.href="chat.html"; } else { render(); notificationsPanel(); notify("Este aviso no tiene un destino concreto"); } }
	});

    function applyIncidentFilters() {
        const container = document.getElementById("queue-results");
        if (!container) return;
        const all = visibleQueue();
        const results = queue.match(all, filters, assignedNames);
        container.innerHTML = queueResults(all, results);
        document.getElementById("result-count").textContent = queueCount(all, results);
        document.getElementById("queue-active-tag").hidden = !filters.activeOnly;
        document.getElementById("queue-footer-hint").textContent = queueView === "kanban" ? "Arrastra una tarjeta o cambia su estado desde el detalle." : "Selecciona una incidencia para abrir su detalle.";
        document.querySelectorAll("[data-queue-stage]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.queueStage === filters.status)));
        document.querySelectorAll("[data-queue-view]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.queueView === queueView)));
    }
    function clearQueueFilters() {
        if (!filters) return;
        Object.assign(filters, queue.defaults);
        for (const id of Object.values(filterFields)) {
            const field = document.getElementById(id);
            if (field) field.value = "";
        }
        setQueueURL();
        applyIncidentFilters();
    }
    function changeIncidentStatus(item, next, { reopenDetail = false, fullscreen = false, quick = false } = {}) {
        if (!item || !canViewIncident(item) || !incidentStages.includes(next) || item.status === next) return;
        const from = item.status;
        item.status = next;
        const label = quick ? (next === "Resuelta" ? "Incidencia resuelta" : "Incidencia reabierta") : `Estado cambiado: ${visibleStatus(from)} → ${visibleStatus(next)}`;
        record(item, label, state.profile.name, quick ? (next === "Resuelta" ? "check_circle" : "refresh") : "sync");
        addNotification(quick ? "Incidencia actualizada" : "Cambio en una incidencia", `${item.id} ahora está ${visibleStatus(next)}`, state.profile.notifications.updates);
        if (page === "incidents") {
            const strip = document.getElementById("queue-stages");
            if (strip) strip.innerHTML = queueStatusStrip(visibleQueue());
            applyIncidentFilters();
        }
        if (page === "home") {
            const donut = document.querySelector('[data-distribution="status"]');
            if (donut) donut.outerHTML = donutChart(statusCounts(), "status");
            const row = Array.from(document.querySelectorAll(".dashboard-recent [data-open]")).find(el => el.dataset.open === item.id);
            if (row) row.outerHTML = ticketRow(item);
        }
        if (reopenDetail) openIncident(item.id, fullscreen);
        notify("Estado actualizado");
    }
    if (page === "incidents") {
        document.addEventListener("input", e => {
            if (e.target.id === filterFields.query) {
                filters.query = e.target.value;
                applyIncidentFilters();
            }
        });
        document.addEventListener("change", e => {
            const key = Object.keys(filterFields).find(k => k !== "query" && filterFields[k] === e.target.id);
            if (!key) return;
            filters[key] = e.target.value;
            if (key === "status" || key === "category") setQueueURL();
            applyIncidentFilters();
        });
        window.addEventListener("popstate", () => { syncQueueURL(); render(); });
        let dragged = "";
        const clearDrop = () => document.querySelectorAll(".queue-lane.is-drop").forEach(lane => lane.classList.remove("is-drop"));
        document.addEventListener("dragstart", e => {
            const card = e.target.closest?.("[data-queue-card]");
            if (!card || !e.dataTransfer) return;
            dragged = card.dataset.queueCard;
            e.dataTransfer.effectAllowed = "move";
            e.dataTransfer.setData("text/plain", dragged);
            card.classList.add("is-dragging");
        });
        document.addEventListener("dragover", e => {
            if (!dragged) return;
            const lane = e.target.closest("[data-queue-drop]");
            clearDrop();
            if (!lane) return;
            e.preventDefault();
            e.dataTransfer.dropEffect = "move";
            lane.classList.add("is-drop");
        });
        document.addEventListener("drop", e => {
            const lane = e.target.closest("[data-queue-drop]");
            if (!lane || !dragged) return;
            e.preventDefault();
            const item = visibleQueue().find(x => x.id === dragged);
            dragged = "";
            clearDrop();
            document.querySelector(".queue-card.is-dragging")?.classList.remove("is-dragging");
            changeIncidentStatus(item, lane.dataset.queueDrop);
        });
        document.addEventListener("dragend", () => {
            dragged = "";
            clearDrop();
            document.querySelector(".queue-card.is-dragging")?.classList.remove("is-dragging");
        });
    }

	document.addEventListener("change", e => {
        if (e.target.id === "status-select") { const item = state.incidents.find(x => x.id === e.target.dataset.id); changeIncidentStatus(item, e.target.value, { reopenDetail: true, fullscreen: !!document.querySelector(".ticket-fullscreen") }); }
		if (e.target.id === "setting-theme") { state.profile.theme = e.target.value; save(); syncTheme(); }
		if (e.target.id === "setting-font") { state.profile.fontSize = e.target.value; save(); document.documentElement.dataset.fontSize = e.target.value; }
		if (e.target.name === "type" && e.target.closest("#new-chat-form")) e.target.closest("form").querySelector(".group-name-field")?.classList.toggle("hidden", e.target.value !== "group");
		if (e.target.matches("[data-notification-setting]")) { state.profile.notifications[e.target.dataset.notificationSetting] = e.target.checked; save(); }
	});
	document.addEventListener("input", e => {
		if (e.target.id === "chat-search") { const q = e.target.value.toLowerCase(); document.querySelectorAll(".conversation").forEach(row => row.hidden = !row.textContent.toLowerCase().includes(q)); }
		if (e.target.id === "message-search") { const q = e.target.value.toLowerCase(); document.querySelectorAll(".message-row").forEach(row => { const hit = row.textContent.toLowerCase().includes(q); row.classList.toggle("search-match", !!q && hit); row.classList.toggle("search-dim", !!q && !hit); }); }
		if (e.target.id === "message-input") mentionSuggestions(e.target.value);
	});
	document.addEventListener("submit", async e => {
		e.preventDefault(); const f = new FormData(e.target);
		if (e.target.id === "new-ticket-form") {
			const requester = f.get("requester").trim(); const id = `RYO-${String(Math.max(240, ...state.incidents.map(x => Number(x.id.replace(/\D/g, "")))) + 1)}`;
			const item = { id, title: f.get("title").trim(), description: f.get("description").trim(), category: f.get("category"), priority: f.get("priority"), status: "Abierta", requester, requesterEmail: "", team: "Soporte", assignees: f.get("assignee") ? [f.get("assignee")] : [], updated: "ahora", createdAt: new Date().toISOString(), createdBy: me().id, comments: [], timeline: [{ label: "Incidencia creada", detail: state.profile.name, at: new Date().toISOString(), icon: "add_circle" }] };
			state.incidents.unshift(item); if (item.assignees.length) { const target = employee(item.assignees[0]) || group(item.assignees[0]); item.timeline.unshift({ label: `Asignado a ${target.name}`, detail: state.profile.name, at: new Date().toISOString(), icon: "person_add" }); addNotification("Nueva incidencia asignada", `${id} · ${target.name}`, state.profile.notifications.assignment); } save(); document.getElementById("overlay-root").innerHTML = ""; render(); notify(`Incidencia ${id} creada`);
		}
		if (e.target.id === "comment-form") {
			const item = state.incidents.find(x => x.id === e.target.dataset.id); if (item.status === "Resuelta") return;
			const fullscreen = !!document.querySelector(".ticket-fullscreen"); item.comments.push({ id: uid("comment"), authorId: me().id, body: f.get("comment").trim(), createdAt: new Date().toISOString() }); record(item, "Nuevo comentario", state.profile.name, "mode_comment"); addNotification("Nuevo comentario", `${state.profile.name} comentó en ${item.id}`, state.profile.notifications.updates); openIncident(item.id, fullscreen); notify("Comentario añadido");
		}
		if (e.target.id === "edit-ticket-form") {
			const item = state.incidents.find(x => x.id === e.target.dataset.id); const fields = ["title", "description", "category", "priority"]; const changed = fields.some(key => item[key] !== f.get(key)); fields.forEach(key => item[key] = f.get(key).trim()); if (changed) record(item, "Incidencia modificada", state.profile.name, "edit_note"); save(); document.getElementById("overlay-root").innerHTML = ""; openIncident(item.id); notify("Incidencia actualizada");
		}
		if (e.target.id === "chat-form") {
			const c = currentChat(); if(!c) return; const text = f.get("text")?.trim() || document.getElementById("message-input").value.trim(); const attachments = JSON.parse(sessionStorage.getItem("ryo-pending-attachments") || "[]"); if (!text && !attachments.length) return;
			const msg = { id: uid("m"), authorId: me().id, text, at: new Date().toISOString(), attachments }; c.messages.push(msg); receivedByOthers(c); c.time = "Ahora"; sessionStorage.removeItem("ryo-pending-attachments");
			const everyone = /@(all|todos)\b/i.test(text); const mentioned = state.employees.filter(x => x.id !== me().id && new RegExp(`@${x.name.split(" ")[0]}`, "i").test(text));
			if (everyone && c.type === "group") state.employees.filter(x => c.members.includes(x.id) && x.id !== me().id).forEach(x => addNotification("Mención a todo el grupo", `${me().name} mencionó a @todos en ${c.name}`, state.profile.notifications.all, x.id, {chatId:c.id,messageId:msg.id}));
			else mentioned.forEach(x => addNotification("Te han mencionado", `${me().name} te mencionó en ${c.name}`, state.profile.notifications.mentions, x.id, {chatId:c.id,messageId:msg.id}));
			save(); render();
		}
		if (e.target.id === "company-form") {
			state.company.name = f.get("name").trim(); const file = f.get("logo"); if (file?.size) state.company.logo = await readImage(file); save(); settingsModal("company"); notify("Configuración de empresa guardada");
		}
		if (e.target.id === "employee-form") {
			const id = e.target.dataset.id; const groups = f.getAll("groups");
            const username = f.get("username").trim();
            if (username.toLowerCase() === "alvaro" && id !== "emp-alvaro" || state.employees.some(p => p.id !== id && p.username?.toLowerCase() === username.toLowerCase())) { notify("Este usuario ya existe"); return; }
            const credential = !id ? await RyoCredentials.create(f.get("initialPassword")) : null; let person = employee(id); if (!person) { person = { id: uid("emp"), status: "active", color: ["blue", "rose", "green", "violet", "amber"][state.employees.length % 5] }; state.employees.push(person); } Object.assign(person, { name: f.get("name").trim(), username, ...(credential ? { credential, mustChangePassword: true } : {}), role: f.get("role"), initials: initials(f.get("name")), groups }); state.groups.forEach(g => g.members = g.members.filter(x => x !== person.id)); groups.forEach(gid => group(gid)?.members.push(person.id)); state.groups.forEach(g => { const chat = state.conversations.find(c => c.groupId === g.id); if (chat) { chat.members = [...new Set([chat.createdBy, ...g.members])].filter(Boolean); chat.admins = (chat.admins || []).filter(id=>chat.members.includes(id)); if(!chat.admins.length && chat.members.length) chat.admins=[chat.members[0]]; } }); save(); settingsModal("employees"); notify("Empleado guardado");
		}
		if (e.target.id === "group-form") {
			const id = e.target.dataset.id; let g = group(id); const isNew = !g; if (!g) { g = { id: uid("grp"), members: [] }; state.groups.push(g); } g.name = f.get("name").trim(); g.members = f.getAll("members"); let chat = state.conversations.find(c => c.groupId === g.id); if (!chat && f.has("createChat")) { chat = { admins: [me().id], createdBy: me().id, id: uid("chat"), type: "group", groupId: g.id, name: g.name, initials: initials(g.name), members: [...new Set([me().id, ...g.members])], time: "Ahora", unread: 0, messages: [] }; state.conversations.unshift(chat); } else if (chat) { chat.name = g.name; chat.initials = initials(g.name); chat.members = [...new Set([chat.createdBy || me().id, ...g.members])]; chat.admins = (chat.admins || [me().id]).filter(id=>chat.members.includes(id)); if(!chat.admins.length) chat.admins=[chat.members[0]]; } save(); settingsModal("groups"); notify(isNew ? (chat ? "Grupo creado con chat privado" : "Grupo creado") : "Grupo actualizado");
		}
		if (e.target.id === "new-chat-form") {
			const members = [me().id, ...f.getAll("members")]; if (members.length < 2) { notify("Selecciona al menos a otro empleado"); return; } const type = f.get("type"); const person = employee(members[1]); const name = type === "group" ? f.get("name").trim() : person.name; if (type === "group" && !name) { notify("Escribe el nombre del grupo"); return; }
			const selectedMembers = type === "group" ? members : members.slice(0, 2); const c = { admins: [me().id], createdBy: me().id, logo: pendingGroupLogo, id: uid("chat"), type, name, initials: initials(name), members: selectedMembers, time: "Ahora", unread: 0, messages: [] }; state.conversations.unshift(c); pendingGroupLogo=""; save(); sessionStorage.setItem("ryo-chat", c.id); document.getElementById("overlay-root").innerHTML = ""; render();
		}
	});

	function notificationsPanel() { const items = myNotifications(); showModal(`<header class="modal-head"><div><div class="eyebrow">CENTRO DE AVISOS</div><h2>Notificaciones ${unreadTotal() ? `<span class="notification-count">${unreadTotal()}</span>` : ""}</h2></div><button class="icon-button" data-action="close">${icon("close")}</button></header>${items.length ? `<div class="notification-list">${items.map(n => `<button class="notification-row ${n.read ? "read" : "unread"}" data-action="mark-notification" data-id="${n.id}"><i class="notification-dot"></i><span><b>${esc(n.title)}</b><small>${esc(n.title === "Cambio en una incidencia" ? historicStatusText(n.body) : n.body)}</small><time>${esc(relative(n.at))}</time></span></button>`).join("")}</div><button class="text-button" data-action="mark-all-read">Marcar todas como leídas</button>` : `<div class="empty-state">${icon("notifications_off")}<b>Sin notificaciones</b><span>Cuando haya novedades aparecerán aquí.</span></div>`}`, "notifications-modal"); }
	function showMetric(title, value, description, items) { showModal(`<header class="modal-head"><div><div class="eyebrow">DETALLE DEL INDICADOR</div><h2>${esc(title)}</h2></div><button class="icon-button" data-action="close">${icon("close")}</button></header><div class="metric-detail"><strong>${esc(value)}</strong><p>${esc(description)}</p><h3>Incidencias relacionadas · ${items.length}</h3>${items.length ? `<div class="share-ticket-list">${items.map(i => `<button data-open="${esc(i.id)}"><b>${esc(i.id)}</b><span>${esc(i.title)}</span>${statusBadge(i.status)}</button>`).join("")}</div>` : `<p class="muted">Aún no hay registros vinculados a este indicador.</p>`}</div>`, "metric-modal"); }
	function helpPanel() { showModal(`<header class="modal-head"><div><div class="eyebrow">CENTRO DE AYUDA</div><h2>Preguntas frecuentes</h2></div><button class="icon-button" data-action="close">${icon("close")}</button></header><div class="faq-list"><details><summary>¿Cómo creo una incidencia?</summary><p>Abre Incidencias y pulsa «Nueva incidencia». Puedes añadir personas o grupos después desde el detalle.</p></details><details><summary>¿Dónde veo los cambios de una incidencia?</summary><p>Abre una incidencia y pulsa el icono de pantalla completa para ver la línea de vida.</p></details><details><summary>¿Cómo creo un chat grupal?</summary><p>En Mensajes, pulsa el botón de nuevo chat, elige «Chat grupal» y selecciona sus miembros.</p></details><details><summary>¿Dónde están los datos de prueba?</summary><p>Configuración → Datos permite exportar, importar o restablecer la información local.</p></details></div><div class="help-contact"><span>¿No encuentras lo que buscas?</span><b>${helpEmail}</b><button class="button secondary" data-action="copy-email">${icon("content_copy")} Copiar correo</button></div>`, "help-modal"); }
	function deleteEmployee(id) { if (id === me().id) { notify("No puedes eliminar tu propio usuario de demo"); return; } if (!confirm(`¿Eliminar a ${employee(id)?.name}?`)) return; state.employees = state.employees.filter(x => x.id !== id); state.groups.forEach(g => g.members = g.members.filter(x => x !== id)); state.conversations = state.conversations.filter(c => !c.members.includes(id) || c.type === "group"); state.conversations.forEach(c => { c.members = c.members.filter(x => x !== id); if(c.type === "group") { c.admins = (c.admins || []).filter(x=>x!==id); if(!c.admins.length && c.members.length) c.admins=[c.members[0]]; } }); state.incidents.forEach(i => i.assignees = i.assignees.filter(x => x !== id)); save(); settingsModal("employees"); }
	function deleteGroup(id) { const g = group(id); if (!g || !confirm(`¿Eliminar el grupo ${g.name}?`)) return; state.groups = state.groups.filter(x => x.id !== id); state.conversations = state.conversations.filter(c => c.groupId !== id); state.incidents.forEach(i => i.assignees = i.assignees.filter(x => x !== id)); save(); settingsModal("groups"); }
	function savePreferences() { const tz = document.getElementById("setting-timezone"); if (tz) state.company.timezone = tz.value; const name = document.getElementById("setting-name")?.value.trim(); const email = document.getElementById("setting-email")?.value.trim(); if (name) { state.profile.name = name; state.profile.initials = initials(name); me().name = name; me().initials = initials(name); } if (email) { state.profile.email = email; me().email = email; } const file = document.getElementById("profile-photo-input")?.files?.[0]; if (file) readImage(file).then(data => { me().photo = data; state.profile.photo = data; save(); render(); notify("Foto de perfil actualizada"); }); else { save(); render(); notify("Perfil y preferencias guardados"); } }
	function readData(file) { return new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = reject; reader.readAsDataURL(file); }); }
	async function readImage(file) { const source = await readData(file); if (!file.type.startsWith("image/")) return source; const image = await new Promise((resolve, reject) => { const el = new Image(); el.onload = () => resolve(el); el.onerror = reject; el.src = source; }); const scale = Math.min(1, 1200 / Math.max(image.width, image.height)); if (scale === 1 && file.size < 450000) return source; const canvas = document.createElement("canvas"); canvas.width = Math.round(image.width * scale); canvas.height = Math.round(image.height * scale); canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height); return canvas.toDataURL(file.type === "image/png" ? "image/png" : "image/jpeg", .82); }
	async function exportData(all) { const employeeStats = state.employees.map(e => ({ id: e.id, name: e.name, role: e.role, groups: state.groups.filter(g => g.members.includes(e.id)).map(g => g.name), assignedIncidents: state.incidents.filter(i => i.assignees.includes(e.id)).length, resolvedIncidents: state.incidents.filter(i => i.assignees.includes(e.id) && i.status === "Resuelta").length, comments: state.incidents.reduce((n, i) => n + i.comments.filter(c => c.authorId === e.id).length, 0) })); const data = all ? { ...state, employeeStats } : { company: state.company, employees: state.employees, employeeStats, groups: state.groups, incidents: state.incidents }; const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }); const link = document.createElement("a"); link.href = URL.createObjectURL(blob); link.download = `ryo-${all ? "datos" : "incidencias"}-${new Date().toISOString().slice(0, 10)}.json`; link.click(); URL.revokeObjectURL(link.href); notify("Exportación descargada"); }
	function importData(file) { const reader = new FileReader(); reader.onload = () => { try { const data = JSON.parse(reader.result); state = migrate(data); save(); render(); notify("Datos importados"); } catch { notify("No se ha podido leer ese JSON"); } }; reader.readAsText(file); }
	function attachmentMenu() { showModal(`<header class="modal-head"><div><div class="eyebrow">COMPARTIR</div><h2>Adjuntar al chat</h2></div><button class="icon-button" data-action="close">${icon("close")}</button></header><div class="attachment-options"><button data-action="attach-file">${icon("attach_file")} Adjuntar imágenes o PDF</button><button data-action="share-ticket">${icon("confirmation_number")} Compartir una incidencia</button></div>`, "attachment-modal"); }
	function shareTicketModal() { showModal(`<header class="modal-head"><div><div class="eyebrow">COMPARTIR EN EL CHAT</div><h2>Selecciona una incidencia</h2></div><button class="icon-button" data-action="close">${icon("close")}</button></header><div class="share-ticket-list">${state.incidents.filter(canViewIncident).map(i => `<button data-action="send-ticket" data-id="${i.id}"><b>${esc(i.id)}</b><span>${esc(i.title)}</span>${statusBadge(i.status)}</button>`).join("")}</div>`, "attachment-modal"); }
	function chatMenu() {
        const c=currentChat(); if(!c) return;
        showModal(`<header class="modal-head"><h2>${esc(conversationTitle(c))}</h2><button class="icon-button" data-action="close">${icon("close")}</button></header><div class="attachment-options">${c.type === "group" ? `<button data-action="group-details">${icon("group")} Miembros y administradores</button>` : ""}${c.type !== "group" || chatAdmin(c) ? `<button data-action="clear-chat">${icon("delete_sweep")} Vaciar mensajes</button><button class="danger-option" data-action="delete-chat">${icon("delete")} Eliminar chat</button>` : `<p>Solo los administradores del grupo pueden vaciar o eliminar este chat.</p>`}</div>`,"attachment-modal");
    }
	function clearChat() { const c = currentChat(); if (!c || (c.type === "group" && !chatAdmin(c)) || !confirm("¿Vaciar todos los mensajes de esta conversación?")) return; c.messages = []; save(); document.getElementById("overlay-root").innerHTML = ""; render(); notify("Conversación vaciada"); }
	function deleteChat() { const c = currentChat(); if (!c || (c.type === "group" && !chatAdmin(c)) || !confirm("¿Eliminar esta conversación de tu bandeja?")) return; state.conversations = state.conversations.filter(x => x.id !== c.id);  sessionStorage.removeItem("ryo-chat"); save(); document.getElementById("overlay-root").innerHTML = ""; render(); notify("Conversación eliminada"); }
	function mentionSuggestions(value) { const box = document.getElementById("mention-suggestions"); const match = value.match(/(?:^|\s)@([\wáéíóúñ-]*)$/i); if (!box || !match) { box?.classList.add("hidden"); return; } const c = currentChat(); const query = match[1].toLowerCase(); const candidates = state.employees.filter(x => c?.members.includes(x.id) && x.id !== me().id && (x.name.toLowerCase().startsWith(query) || !query)); const all = c?.type === "group" && ("all todos".includes(query) || !query); box.innerHTML = `${all ? `<button data-mention="all">${icon("campaign")} @all <small>Notifica a todo el grupo</small></button><button data-mention="todos">${icon("campaign")} @todos <small>Notifica a todo el grupo</small></button>` : ""}${candidates.map(x => `<button data-mention="${esc(x.name.split(" ")[0])}">${avatar(x)} @${esc(x.name.split(" ")[0])}</button>`).join("")}`; box.classList.toggle("hidden", !all && !candidates.length); }
	document.addEventListener("click", e => {
		const mention = e.target.closest("[data-mention]"); if (mention) { const input = document.getElementById("message-input"); input.value = input.value.replace(/@([\wáéíóúñ-]*)$/i, `@${mention.dataset.mention} `); document.getElementById("mention-suggestions").classList.add("hidden"); input.focus(); }
	});
	document.addEventListener("change", async e => {
		if (e.target.id === "avatar-file") { const f = e.target.files[0]; if (f) { me().photo = await readImage(f); state.profile.photo = me().photo; save(); render(); profileMenu(); } }
		if (e.target.id === "company-logo-file") { const f = e.target.files[0]; if (f) { state.company.logo = await readImage(f); save(); settingsModal("company"); } }
		if (e.target.id === "import-file" && e.target.files[0]) importData(e.target.files[0]);
		if (e.target.id === "attachment-file") { const files = [...e.target.files].slice(0, 5); const accepted = files.filter(f => f.type.startsWith("image/") || f.type === "application/pdf"); const attachments = await Promise.all(accepted.map(async f => ({ name: f.name, type: f.type, data: await readImage(f) }))); if (attachments.reduce((n, f) => n + f.data.length, 0) > 2600000) { notify("Los adjuntos superan el límite local de 2 MB. Prueba con archivos más pequeños."); return; } sessionStorage.setItem("ryo-pending-attachments", JSON.stringify(attachments)); document.getElementById("overlay-root").innerHTML = ""; const input = document.getElementById("message-input"); if (input) { input.placeholder = `${attachments.length} archivo(s) listos · añade un mensaje o pulsa enviar`; input.focus(); } notify(`${attachments.length} archivo(s) preparados`); }
	});
	let activityTimer; function activeNow() { clearTimeout(activityTimer); if (state.profile.status !== "active" || state.profile.autoAway === false) return; activityTimer = setTimeout(() => { if (state.profile.status === "active" && state.profile.autoAway !== false) { state.profile.status = "away"; me().status = "away"; save(); if (document.getElementById("app")) render(); } }, 15 * 60 * 1000); }
	["pointerdown", "keydown", "mousemove", "touchstart"].forEach(name => document.addEventListener(name, activeNow, { passive: true })); activeNow();
})();
