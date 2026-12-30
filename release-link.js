(() => {
  const downloadLink = document.querySelector("[data-release-download]");
  if (!downloadLink || !window.location.hostname.endsWith(".github.io")) return;

  const owner = window.location.hostname.slice(0, -".github.io".length);
  const repository = window.location.pathname.split("/").filter(Boolean)[0];
  const asset = downloadLink.dataset.releaseAsset;
  const version = asset?.match(/^feedfence-(\d+\.\d+\.\d+)\.zip$/)?.[1];
  if (!owner || !repository || !version) return;

  downloadLink.href = `https://github.com/${owner}/${repository}/releases/download/v${version}/${asset}`;
  downloadLink.removeAttribute("download");

  const previewNote = document.querySelector("[data-preview-note]");
  if (previewNote) previewNote.textContent = "Download from the official FeedFence GitHub Release.";
})();
