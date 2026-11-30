function preventWindowNavigation(webContents) {
  webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  const prevent = event => event.preventDefault();
  webContents.on("will-navigate", prevent);
  webContents.on("will-redirect", prevent);
}

module.exports = { preventWindowNavigation };
