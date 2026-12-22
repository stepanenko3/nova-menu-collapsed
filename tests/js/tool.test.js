// Runs the built dist/js/tool.js the way Nova loads it (a plain script) with a mocked Nova and localStorage.
// Run: npm run build && npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const script = readFileSync(new URL("../../dist/js/tool.js", import.meta.url), "utf8");

function boot({ collapsed, stored = {} } = {}) {
    const storage = new Map(Object.entries(stored));
    const localStorage = {
        getItem: (k) => (storage.has(k) ? storage.get(k) : null),
        setItem: (k, v) => storage.set(k, String(v)),
    };
    const menu = [
        { key: "resources", collapsable: true, items: [
            { key: "users-group", collapsable: true, items: [{ key: "users" }] },
            { key: "empty-group", collapsable: true, items: [] },
            { key: "plain-group", collapsable: false, items: [{ key: "posts" }] },
        ] },
        { key: "dashboard", collapsable: false, items: [{ key: "main" }] },
        { key: "tools", collapsable: true, items: [{ key: "health" }] },
    ];
    const config = { mainMenu: menu, novaMenuCollapsed: collapsed };
    const callbacks = [];
    const Nova = { booting: (cb) => callbacks.push(cb), config: (k) => config[k] };

    vm.runInNewContext(script, { Nova, window: { localStorage }, localStorage, JSON, Array, Object, Symbol });
    callbacks.forEach((cb) => cb());

    return { menu, storage };
}

test("collapses every collapsable section and group by default", () => {
    const { menu, storage } = boot({ collapsed: true });

    assert.deepEqual(Object.fromEntries(storage), {
        "nova.navigation.resources.collapsed": "true",
        "nova.navigation.users-group.collapsed": "true",
        "nova.navigation.tools.collapsed": "true",
    });
    assert.equal(menu[0].collapsedByDefault, true);
    assert.equal(menu[0].items[0].collapsedByDefault, true);
    assert.equal(menu[0].items[1].collapsedByDefault, undefined, "empty group left alone");
    assert.equal(menu[0].items[2].collapsedByDefault, undefined, "not collapsable");
    assert.equal(menu[1].collapsedByDefault, undefined);
});

test("collapsed => false opens them", () => {
    const { menu, storage } = boot({ collapsed: false });

    assert.equal(storage.get("nova.navigation.tools.collapsed"), "false");
    assert.equal(menu[2].collapsedByDefault, false);
});

test("defaults to collapsed when the config value is missing", () => {
    assert.equal(boot({ collapsed: undefined }).storage.get("nova.navigation.tools.collapsed"), "true");
});

test("a state the user chose is kept, including an opened section", () => {
    const { storage } = boot({ collapsed: true, stored: { "nova.navigation.tools.collapsed": "false" } });

    assert.equal(storage.get("nova.navigation.tools.collapsed"), "false");
    assert.equal(storage.get("nova.navigation.resources.collapsed"), "true");
});
