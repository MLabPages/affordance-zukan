(() => {
  // The generated index lists published articles newest first.
  if (new URLSearchParams(location.search).has("latest")) {
    const newest = document.querySelector('main a[href^="entries/"]');
    if (newest) return location.replace(newest.href);
  }

  const box = document.getElementById("home-add");
  if (!box || matchMedia("(display-mode: standalone)").matches || navigator.standalone) return;

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "＋ ホーム画面に追加";
  const help = document.createElement("aside");
  help.setAttribute("role", "status");
  box.append("毎日の読みものを、ホーム画面から。", button, help);
  box.hidden = false;

  let pending;
  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    pending = event;
  });
  window.addEventListener("appinstalled", () => { box.hidden = true; });

  button.addEventListener("click", async () => {
    if (pending) {
      const request = pending;
      pending = null;
      try {
        await request.prompt();
        return;
      } catch {
        // Continue with manual instructions if the prompt expired.
      }
    }
    const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    help.textContent = apple
      ? "Safariの共有メニューから「ホーム画面に追加」を選び、「追加」をタップしてください。"
      : "ブラウザのメニューで「ホーム画面に追加」または「アプリをインストール」を選んでください。項目がない場合は、追加済みか、ブラウザが対応していない可能性があります。";
  });
})();
