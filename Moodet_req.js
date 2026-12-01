// ========= ID ========= //
// Moodet Bypass Reserve Gallery Limit
// @camtu
// ====================== //

(() => {
  const url = $request.url || "";

  if (/\/reserveGalleryImagePost(\?|$)/i.test(url)) {
    let clientPostId = "temp_" + Date.now();
    try {
      const req = JSON.parse($request.body || "{}");
      if (req && req.data && req.data.clientPostId) {
        clientPostId = req.data.clientPostId;
      }
    } catch (e) {}

    return $done({
      response: {
        status: 200,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "no-store"
        },
        body: JSON.stringify({
          result: {
            ok: true,
            allowed: true,
            reserved: true,
            success: true,
            tier: "premium",
            clientPostId: clientPostId,
            reservationId: "res_" + clientPostId,
            galleryDailyLimit: 999,
            galleryUsed: 0,
            galleryRemaining: 999
          }
        })
      }
    });
  }

  $done({});
})();
