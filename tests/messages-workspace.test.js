const test = require("node:test");
const assert = require("node:assert/strict");
const { reactionPosition } = require("../js/messages-workspace.js");
const picker = {width: 216, height: 110};
test("reaction overlay opens below the button and stays inside a narrow viewport", () => {
    assert.deepEqual(reactionPosition({left:345, top:140, bottom:167}, picker, {x:0,y:0,width:390,height:700}), {left:164,top:174});
});
test("reaction overlay flips above a button near the composer", () => {
    assert.deepEqual(reactionPosition({left:28,top:600,bottom:627}, picker, {x:0,y:0,width:390,height:700}), {left:28,top:483});
});
test("reaction overlay clamps to the visual viewport with a zoom offset", () => {
    assert.deepEqual(reactionPosition({left:20,top:50,bottom:77}, picker, {x:30,y:20,width:250,height:180}), {left:40,top:80});
});
