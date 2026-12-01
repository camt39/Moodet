// ========= ID ========= //
// Moodet Firebase Remote Config (Unlock 15s Video)
// @camtu
// ====================== //

(() => {
  let obj;
  try {
    obj = JSON.parse($response.body || "{}");
  } catch (e) {
    return $done({});
  }

  if (obj && obj.entries && typeof obj.entries === "object") {
    const entries = obj.entries;

    for (const key of Object.keys(entries)) {
      const lowerKey = key.toLowerCase();
      const val = entries[key];

      // 1. Nâng các biến giới hạn thời lượng video (3 -> 15)
      if (/(video|record|clip|camera).*(dur|sec|len|limit|time|max)|(dur|sec|len|limit|time|max).*(video|record|clip|camera)/i.test(lowerKey)) {
        if (String(val).trim() === "3" || String(val).trim() === "3.0") {
          entries[key] = "15";
        } else if (typeof val === "string" && val.trim().startsWith("{")) {
          try {
            const sub = JSON.parse(val);
            for (const sk of Object.keys(sub)) {
              if (/(dur|sec|len|limit|time|max)/i.test(sk) && Number(sub[sk]) === 3) {
                sub[sk] = 15;
              }
              if (/(longer_video|video_15|premium_video|hd_video)/i.test(sk)) {
                sub[sk] = typeof sub[sk] === "boolean" ? true : "enabled";
              }
            }
            entries[key] = JSON.stringify(sub);
          } catch (e) {}
        }
      }

      // 2. Bật các cờ mở khóa video dài nếu có
      if (/(longer_video|video_15|extended_video|max_video|premium_video)/i.test(lowerKey)) {
        if (val === "false") entries[key] = "true";
        else if (val === "disabled") entries[key] = "enabled";
      }
    }
  }

  $done({ body: JSON.stringify(obj) });
})();
