const test = require("node:test");
const assert = require("node:assert/strict");
const analytics = require("../js/operations-analytics");
const now = Date.parse("2026-03-29T22:30:00Z");
const staff = [{ id: "p1", name: "Ana", role: "Agente" }, { id: "p2", name: "Luis", role: "Agente" }];
const incidents = [
 {id:"x",status:"Resuelta",createdAt:"2026-03-28T15:00:00Z",assignees:["p2"],comments:[{authorId:"p1",createdAt:"2026-03-28T15:20:00Z"}],timeline:[{label:"Estado cambiado: Pendiente → Resuelta",detail:"Luis",at:"2026-03-29T03:00:00Z"},{label:"Estado cambiado: Resuelta → En curso",actorId:"p2",at:"2026-03-29T15:00:00Z"},{label:"Incidencia resuelta",actorId:"p1",at:"2026-03-29T20:00:00Z"}]},
 {id:"y",status:"En curso",createdAt:"2026-03-29T22:15:00Z",assignees:["p1","p1","g1"],comments:[],timeline:[]},
 {id:"z",status:"Pendiente",createdAt:"2026-03-29T01:00:00Z",assignees:[]},
 {id:"no-evidence",status:"Resuelta",createdAt:"2026-03-29T08:00:00Z",assignees:[]},
 {id:"future",status:"Abierta",createdAt:"2026-03-29T23:00:00Z",assignees:["g1"]}
];
test("analytics: use recorded events only, keep group and person assignments distinct",()=>{
 const data=analytics.report({incidents,employees:staff,groups:[{id:"g1",members:["p1","p2"]}],timezone:"Europe/Madrid",now,days:7});
 assert.equal(data.totals.created,4);
 assert.equal(data.totals.closed,1);
 assert.equal(data.totals.response,20);
 assert.equal(data.totals.unassigned,1);
 assert.equal(data.buckets.at(-1).created,1);
 assert.deepEqual(data.team.map(x=>[x.id,x.assigned,x.responses,x.closed]),[["p1",1,1,0],["p2",0,0,1]]);
});
test("analytics: scope supplied by caller, zero-filled ranges, ambiguous names not attributed",()=>{
 const filtered=analytics.report({incidents:[incidents[0]],employees:[...staff,{id:"p3",name:"Luis"}],now,days:90});
 assert.equal(filtered.totals.visible,1);
 assert.equal(filtered.totals.closed,1);
 assert.equal(filtered.team.reduce((n,x)=>n+x.closed,0),0);
 assert.equal(filtered.buckets.filter(x=>x.closed===0).length,filtered.buckets.length-1);
 assert.equal(analytics.report({now,days:18}).range,30);
});
test("analytics: calendar buckets follow organization time zone across a DST weekend",()=>{
 const madrid=analytics.calendar("Europe/Madrid");
 const utc=analytics.calendar("UTC");
 assert.equal(madrid("2026-03-29T22:15:00Z"),utc("2026-03-30T00:00:00Z"));
 assert.equal(madrid("2026-03-28T22:15:00Z"),utc("2026-03-28T00:00:00Z"));
});

test("distributions: arc lengths represent counts, including single and zero values", () => {
    const { total, segments } = analytics.distribution([{ count: 2 }, { count: 0 }, { count: 1 }, { count: 5 }]);
    assert.equal(total, 8);
    assert.deepEqual(segments.map(({ start, share }) => [start, share]), [[0, .25], [.25, 0], [.25, .125], [.375, .625]]);
    assert.equal(analytics.distribution([{ count: 5 }]).segments[0].share, 1);
    assert.deepEqual(analytics.distribution([{ count: 0 }]), { total: 0, segments: [{ count: 0, start: 0, share: 0 }] });
    assert.deepEqual(analytics.distribution([]), { total: 0, segments: [] });
});
