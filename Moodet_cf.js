// ========= ID ========= //
// Moodet Cloud Functions (Unlock 15s Video & Limits)
// @camtu
// ====================== //

(() => {
  let obj;
  try {
    obj = JSON.parse($response.body || "{}");
  } catch (e) {
    return $done({});
  }

  // Chỉ can thiệp đúng API trả về gói cước / giới hạn quay (tránh ảnh hưởng các API khác)
  if (obj && obj.result && typeof obj.result === "object") {
    const r = obj.result;

    if ("tier" in r || "videoMaxDurationMs" in r || "videoDailyLimit" in r) {
      if ("tier" in r) r.tier = "premium";
      if ("videoMaxDurationMs" in r) r.videoMaxDurationMs = 15000;

      for (const k of Object.keys(r)) {
        const v = r[k];

        if (typeof v === "number") {
          if (/durationms|maxduration/i.test(k) && v < 15000) {
            r[k] = 15000;
          } else if (/(limit|remaining|quota|allowance)/i.test(k) && !/duration|ms|size/i.test(k)) {
            r[k] = 999;
          } else if (/used$/i.test(k)) {
            r[k] = 0;
          }
        } else if (typeof v === "boolean") {
          if (/(premium|pro|vip|unlimited|longvideo|unlock|allow|can|enable|active)/i.test(k)) {
            r[k] = true;
          }
        }
      }

      return $done({ body: JSON.stringify(obj) });
    }
  }

  $done({});
})();
