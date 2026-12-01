// ========= ID ========= //
// Moodet Remote Config (No Ads Only)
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
    const e = obj.entries;

    const disableJsonKeys = [
      "feed_native_ads",
      "feed_promo_cards",
      "app_icon_ads",
      "streak_rewarded_ad_config",
      "theme_rewarded_ad_config",
      "soft_update_prompt",
      "whats_new_release"
    ];

    for (const k of disableJsonKeys) {
      if (e[k]) {
        try {
          const parsed = JSON.parse(e[k]);
          parsed.enabled = false;
          e[k] = JSON.stringify(parsed);
        } catch (_) {}
      }
    }
  }

  $done({ body: JSON.stringify(obj) });
})();
