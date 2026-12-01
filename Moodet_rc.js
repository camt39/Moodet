// ========= ID ========= //
// Moodet Firebase Remote Config 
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
      info = encodeURIComponent(pairs.join(" | ").slice(0, 1200));
    } else {
      info = "raw_" + encodeURIComponent(raw.slice(0, 500));
    }
  } catch (e) {
    info = "err_" + encodeURIComponent(String(e));
  }

  $httpClient.get(
    { url: "https://camtu-photobooth.nlctu9305.workers.dev/moodet-rc/dump/" + info },
    () => $done({})
  );
})();
