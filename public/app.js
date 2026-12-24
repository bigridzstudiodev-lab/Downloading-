const input = document.getElementById("urlInput");
const statusBox = document.getElementById("status");
const downloadBtn = document.getElementById("downloadBtn");

document.getElementById("pasteBtn").addEventListener("click", async () => {
  try { input.value = await navigator.clipboard.readText(); input.focus(); }
  catch { show("Clipboard access is unavailable. Paste your link into the box.", "error"); }
});

document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("light");
});

function show(message, type = "") {
  statusBox.className = "status " + type;
  statusBox.textContent = message;
}

function platformName(key) {
  return ({tiktok:"TikTok",instagram:"Instagram",facebook:"Facebook",youtube:"YouTube",x:"X (Twitter)",pinterest:"Pinterest"})[key] || key;
}

downloadBtn.addEventListener("click", async () => {
  const url = input.value.trim();
  if (!url) return show("Paste a social media link first.", "error");
  downloadBtn.disabled = true;
  downloadBtn.textContent = "Checking link…";
  show("Checking your link…");
  try {
    const inspect = await fetch("/api/inspect", {
      method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({url})
    });
    const info = await inspect.json();
    if (!inspect.ok) throw new Error(info.error || "Could not recognize this link.");
    show(`${platformName(info.platform)} link recognized. This app needs an authorized media provider configured for this platform before it can fetch a downloadable file.`, "success");

    const result = await fetch("/api/download", {
      method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({url})
    });
    const data = await result.json();
    if (!result.ok) show(data.detail || data.error || "Download provider unavailable.", "error");
  } catch (err) {
    show(err.message || "Something went wrong. Please try again.", "error");
  } finally {
    downloadBtn.disabled = false;
    downloadBtn.innerHTML = "<span>↓</span> Get download";
  }
});

input.addEventListener("keydown", e => { if (e.key === "Enter") downloadBtn.click(); });