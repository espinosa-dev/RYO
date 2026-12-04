const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const source = fs.readFileSync(require.resolve('../js/app'), 'utf8');
function fixture() {
    const context = { structuredClone, Date, result: null };
    vm.createContext(context);
    vm.runInContext(source.slice(source.indexOf('const STORE'), source.indexOf('\n\tlet state;')) + '\nglobalThis.result={seed,migrate};', context);
    return context.result;
}
test('Recargar conserva referencias compartidas, reacciones y administradores', () => {
    const { seed, migrate } = fixture();
    seed.conversations[0].admins = ['emp-alvaro'];
    seed.conversations[0].messages.push({ id: 'm-test', authorId: 'emp-alvaro', text: '', incidentId: 'RYO-248', at: new Date().toISOString(), reactions: { '👍': ['emp-alvaro', 'emp-maria'] }, attachments: [] });
    const loaded = migrate(JSON.parse(JSON.stringify(seed)));
    assert.equal(loaded.conversations[0].messages.at(-1).incidentId, 'RYO-248');
    assert.equal(loaded.conversations[0].messages.at(-1).reactions['👍'].length, 2);
    assert.equal(loaded.conversations[0].admins[0], 'emp-alvaro');
});
test('La migración no resucita incidencias, chats ni grupos eliminados', () => {
    const { seed, migrate } = fixture();
    seed.incidents = []; seed.conversations = []; seed.groups = [];
    const loaded = migrate(seed);
    assert.equal(loaded.incidents.length, 0); assert.equal(loaded.conversations.length, 0); assert.equal(loaded.groups.length, 0);
});
test('Caducidad de presencia restaura Disponible y respeta Siempre', () => {
    const a = source.indexOf('function expirePresence()'), b = source.indexOf('function reactionMarkup', a);
    const context = { state: { profile: { status: 'away' }, employees: [{ id: 'a', status: 'away', statusUntil: 1 }, { id: 'b', status: 'busy', statusUntil: null }] }, saved: 0, Date };
    context.me = () => context.state.employees[0]; context.save = () => context.saved++;
    vm.createContext(context); vm.runInContext(source.slice(a, b) + '\nglobalThis.changed=expirePresence();', context);
    assert.equal(context.changed, true); assert.equal(context.state.profile.status, 'active'); assert.equal(context.state.employees[1].status, 'busy'); assert.equal(context.saved, 1);
});

test('Incidencia compartida deja de ser accesible al perder participación', () => {
    const a = source.indexOf('function involved(i)'), b = source.indexOf('function groupInitials', a);
    const context = { state: { profile: { role: 'Empleado' }, conversations: [] }, Date };
    context.me = () => ({ id: 'local-fixture', name: 'Persona de prueba' }); context.isAdmin = () => false; context.group = () => null; context.activeTickets = () => [];
    vm.createContext(context); vm.runInContext(source.slice(a, b) + '\nglobalThis.check=canViewIncident;globalThis.admin=chatAdmin;', context);
    assert.equal(context.check({ assignees: ['local-fixture'], comments: [] }), true);
    assert.equal(context.check({ assignees: [], comments: [] }), false);
    assert.equal(context.admin({ members: ['local-fixture'], admins: [] }), false);
    assert.equal(context.admin({ members: ['local-fixture'], admins: ['local-fixture'] }), true);
    assert.equal(context.admin({ members: [], admins: ['local-fixture'] }), false);
});
