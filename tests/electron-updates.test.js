"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { EventEmitter } = require("node:events");
const { installedLayout, handleLifecycle, configureUpdates } = require("../electron-updates");

const windows = {
    app: { isPackaged: true, getVersion: () => "1.1.0" },
    platform: "win32", arch: "x64",
    execPath: "C:\\Users\\Test\\AppData\\Local\\RYO\\app-1.1.0\\RYO.exe",
    exists: filename => filename.endsWith("\\RYO\\Update.exe")
};
test("uses a stable named GitHub feed and the installed sibling updater", () => {
    const { updater, feedUrl, relaunchCommand } = installedLayout(windows);
    assert.ok(updater.endsWith("\\RYO\\Update.exe"));
    assert.ok(relaunchCommand.endsWith('Update.exe" --processStart RYO.exe'));
    assert.equal(feedUrl, "https://update.electronjs.org/espinosa-dev/RYO/win32-x64/1.1.0");
});
test("skips portable, development, missing helper and unsupported targets", () => {
    for (const patch of [
        { execPath: "C:\\portable\\RYO.exe" }, { exists: () => false }, { arch: "arm64" },
        { platform: "linux" }, { app: { isPackaged:false } },
        { app: { isPackaged: true, getVersion: () => "1.1.0-beta.1" } }
    ]) assert.equal(installedLayout({ ...windows, ...patch }), null);
});
test("delegates shortcuts only on official Squirrel lifecycle invocations", () => {
    const installation = installedLayout(windows);
    let exited = 0;
    for (const [event, expected] of [["--squirrel-install","--createShortcut"],["--squirrel-updated","--createShortcut"],["--squirrel-uninstall","--removeShortcut"]]) {
        const child = new EventEmitter();
        const didHandle = handleLifecycle({ app: { quit() { exited++; } }, installation, event,
            start(exe, args, options) { assert.equal(exe, installation.updater); assert.deepEqual(args, [expected,"RYO.exe"]); assert.equal(options.windowsHide, true); return child; }
        });
        assert.equal(didHandle, true);
        child.emit("exit", 0);
    }
    assert.equal(exited, 3);
    assert.equal(handleLifecycle({ installation, event:"--squirrel-firstrun" }), false);
});
test("checks automatically, allows decline and installs only with consent", async () => {
    for (const response of [0,1]) {
        let installed = 0, checked = 0, dialogCount = 0, run;
        const autoUpdater = Object.assign(new EventEmitter(), {
            setFeedURL({ url }) { assert.ok(url.includes("espinosa-dev/RYO")); },
            checkForUpdates() { checked++; }, quitAndInstall() { installed++; }
        });
        const app = new EventEmitter();
        assert.equal(configureUpdates({ app, autoUpdater, firstRun: true, installation: installedLayout(windows),
            dialog: { async showMessageBox(opts) { dialogCount++; assert.equal(opts.defaultId, 1); return { response }; } },
            schedule(callback, ms) { assert.equal(ms, 12000); run = callback; }
        }), true);
        assert.equal(checked, 0);
        run();
        assert.equal(checked, 1);
        autoUpdater.emit("update-downloaded");
        autoUpdater.emit("update-downloaded");
        await new Promise(resolve => setImmediate(resolve));
        assert.equal(dialogCount, 1);
        assert.equal(installed, response === 0 ? 1 : 0);
    }
});
test("a feed error is nonfatal and the portable build never checks", () => {
    let warned = 0;
    const autoUpdater = Object.assign(new EventEmitter(), { setFeedURL() { throw new Error("offline"); } });
    assert.equal(configureUpdates({ autoUpdater, installation: null }), false);
    assert.equal(configureUpdates({ autoUpdater, installation: installedLayout(windows), log: { warn() { warned++; } } }), false);
    assert.equal(warned, 1);
});
