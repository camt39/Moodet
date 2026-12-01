// ========= ID ========= //
// Moodet Firebase Remote Config (Unlock 15s Video)
// @camtu
// ====================== //
(() => {
  const raw = $response.body || "";
  let info = "";

  try {
    const obj = JSON.parse(raw);
    if (obj && obj.entries && typeof obj.entries === "object") {
      const pairs = Object.keys(obj.entries).map(k => {
        const v = String(obj.entries[k]).replace(/\s+/g, " ").slice(0, 40);
        return k + "=" + v;
      });
      info = "keys=" + encodeURIComponent(pairs.join(" | ").slice(0, 1400));
    } else {
      info = "raw=" + encodeURIComponent(raw.slice(0, 500));
    }
  } catch (e) {
    info = "err=" + encodeURIComponent(String(e));
  }

  $httpClient.get(
    { url: "https://camtu-photobooth.nlctu9305.workers.dev/moodet-rc?" + info },
    () => $done({})
  );
})();
