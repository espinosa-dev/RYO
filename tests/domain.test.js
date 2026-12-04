const { test } = require('node:test');
const assert = require('node:assert/strict');
const M = require('../js/domain');
const from = new Date('2026-12-01T00:00:00Z'), to = new Date('2027-01-01T00:00:00Z');
test('Las métricas distinguen creación, atención y resolución sin inventar respuestas', () => {
    const items = [{ createdAt: '2026-11-30T23:00:00Z', comments: [{ createdAt: '2026-12-01T00:00:00Z' }], timeline: [] }, { createdAt: '2026-12-02T10:00:00Z', comments: [], timeline: [{ label: 'Incidencia resuelta', at: '2026-12-02T11:00:00Z' }] }, { createdAt: '2027-01-01T00:00:00Z', comments: [], timeline: [] }];
    assert.equal(M.value(items, 'total', from, to), 1);
    assert.equal(M.value(items, 'attended', from, to), 2);
    assert.equal(M.value(items, 'resolved', from, to), 1);
    assert.equal(M.value(items, 'response', from, to), 60);
    assert.equal(M.value([], 'response', from, to), null);
});
test('Crecimiento positivo, negativo y ausencia de denominador', () => {
    assert.equal(M.growth(15, 10), 50); assert.equal(M.growth(5, 10), -50);
    assert.equal(M.growth(0, 0), 0); assert.equal(M.growth(1, 0), null); assert.equal(M.growth(null, 4), null);
});
test('Semanas comienzan en lunes y meses respetan cambio de año', () => {
    const monday = M.start(new Date(2026, 11, 6, 16)); assert.equal(monday.getDay(), 1); assert.equal(monday.getDate(), 30);
    const january = M.shift(M.start(new Date(2026, 11, 31), 'month'), 1, 'month'); assert.equal(january.getFullYear(), 2027); assert.equal(january.getMonth(), 0); assert.equal(january.getDate(), 1);
});
test('Respuesta ignora fechas anteriores a la creación e inválidas', () => {
    const i = { createdAt: '2026-12-02T10:00:00Z', comments: [{ createdAt: 'invalid' }, { createdAt: '2026-12-01T10:00:00Z' }] }; assert.equal(M.responseAt(i), null);
});
