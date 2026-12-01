// ========= ID ========= //
// Moodet Cloud Functions (Unlock 15s Video - Safe)
// @camtu
// ====================== //

(() => {
  let obj;
  try {
    obj = JSON.parse($response.body || "{}");
  } catch (e) {
    return $done({});
  }

  if (obj && obj.result && typeof obj.result === "object") {
    const r = obj.result;

    if ("tier" in r || "videoMaxDurationMs" in r) {
      if ("tier" in r) r.tier = "premium";
      if ("videoMaxDurationMs" in r) r.videoMaxDurationMs = 15000;
      if ("videoDailyLimit" in r) r.videoDailyLimit = 999;
      if ("videoRemaining" in r) r.videoRemaining = 999;
      if ("videoUsed" in r) r.videoUsed = 0;
      if ("longVideoRemaining" in r) r.longVideoRemaining = 999;
      if ("longVideoUsed" in r) r.longVideoUsed = 0;

      return $done({ body: JSON.stringify(obj) });
    }
  }

  $done({});
})();
