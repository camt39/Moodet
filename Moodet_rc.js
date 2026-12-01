// ========= ID ========= //
// Moodet Remote Config (No Ads + Clean)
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

    // 1. Tắt toàn bộ quảng cáo, thẻ promo và popup nhắc cập nhật
    const disableJsonKeys = [
      "feed_native_ads",
      "feed_promo_cards",
      "app_icon_ads",
      "gallery_rewarded_ad_config",
      "streak_rewarded_ad_config",
      "theme_rewarded_ad_config",
      "video_long_rewarded_ad_config",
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

    // 2. Mở cờ xem người xem bài (gốc đang khóa ở mốc năm 2100)
    e.post_viewers_enabled = "true";
    e.post_viewers_since_ms = "0";
  }

  $done({ body: JSON.stringify(obj) });
})();
