(function (root) {
	const start = (value, period = 'week') => {
		const d = new Date(value); d.setHours(0, 0, 0, 0);
		if (period === 'month') d.setDate(1);
		else d.setDate(d.getDate() - (d.getDay() + 6) % 7);
		return d;
	};
	const shift = (value, n, period) => {
		const d = new Date(value);
		if (period === 'month') d.setMonth(d.getMonth() + n);
		else d.setDate(d.getDate() + n * 7);
		return d;
	};
	const responseAt = i => {
		const dates = (i.comments || []).map(c => Date.parse(c.createdAt)).filter(n => Number.isFinite(n) && n >= Date.parse(i.createdAt));
		return dates.length ? Math.min(...dates) : null;
	};
	const resolvedAt = i => i.resolvedAt || (i.timeline || []).filter(t => /resuelta/i.test(t.label) && !/reabierta|Resuelta →/.test(t.label)).map(t => t.at).sort().at(-1);
	const value = (items, metric, from, to) => {
		const within = date => Number.isFinite(+new Date(date)) && +new Date(date) >= +from && +new Date(date) < +to;
		if (metric === 'response') {
			const responses = items.filter(i => responseAt(i) !== null && within(responseAt(i))).map(i => (responseAt(i) - Date.parse(i.createdAt)) / 60000);
			return responses.length ? responses.reduce((a, b) => a + b, 0) / responses.length : null;
		}
		if (metric === 'attended') return items.filter(i => within(responseAt(i) ?? resolvedAt(i))).length;
		if (metric === 'resolved') return items.filter(i => within(resolvedAt(i))).length;
		return items.filter(i => within(i.createdAt)).length;
	};
	const growth = (current, previous) => current == null || previous == null || (previous === 0 && current !== 0) ? null : previous === 0 ? 0 : (current - previous) / previous * 100;
	const api = { start, shift, responseAt, resolvedAt, value, growth };
	if (typeof module !== 'undefined') module.exports = api;
	else root.RyoMetrics = api;
})(globalThis);
