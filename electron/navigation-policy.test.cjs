const assert = require("node:assert/strict");
const test = require("node:test");
const { preventWindowNavigation } = require("./navigation-policy.cjs");

test("blocks renderer-created windows and top-level navigations", () => {
  const listeners = new Map();
  let windowHandler;
  const webContents = {
    setWindowOpenHandler(handler) {
      windowHandler = handler;
    },
    on(name, listener) {
      listeners.set(name, listener);
    },
  };
  preventWindowNavigation(webContents);

  assert.deepEqual(windowHandler({ url: "https://example.com" }), { action: "deny" });
  for (const eventName of ["will-navigate", "will-redirect"]) {
    let prevented = false;
    listeners.get(eventName)({
      preventDefault() {
        prevented = true;
      },
    });
    assert.equal(prevented, true, `${eventName} should be blocked`);
  }
});
