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
    const keys = Object.keys(obj.entries);
    // Bắn thông báo liệt kê toàn bộ tên biến có trong Firebase Remote Config của Moodet
    $notification.post(
      "Moodet RC (" + keys.length + " biến)",
      "Danh sách key:",
      keys.join(", ").slice(0, 800)
    );
  }

  $done({});
})();
