# FeedFence

Official download and release-information repository for FeedFence, a private,
local-first browser extension for X.

- [Website](https://feedfence.buhussy.xyz)
- [Privacy Policy](https://feedfence.buhussy.xyz/privacy/)
- [Support FeedFence](https://feedfence.buhussy.xyz/support/)
- [Latest release](https://github.com/buhusa/feedfence/releases/latest)

## FeedFence 2.5.0

[Download FeedFence 2.5.0](https://github.com/buhusa/feedfence/releases/download/v2.5.0/feedfence-2.5.0.zip) · [Release notes and checksum](https://github.com/buhusa/feedfence/releases/tag/v2.5.0)

This version restores account checks on the redesigned X timeline. It checks
saved results first and waits for scrolling to settle before looking up new
accounts. Turn on **Cache only** in the popup to skip new automatic requests
and use saved results and profile data X already loads.

Hover over a post indicator for details. Green **◎** means checked, gray
**…** means waiting and amber **Ⅱ** means paused. A completed check may
have no reported location.

## Updating an unpacked installation

1. Keep the existing extension installed. If available, use **Backup & restore → Export all data** first. Keep the backup private.
2. Extract the new ZIP and replace the extension files in the same folder you originally loaded. Keep `manifest.json` at the top level.
3. Open `chrome://extensions` or `brave://extensions` and click **Reload** on FeedFence. Refresh your open X tabs.

## First installation

1. Download **feedfence-2.5.0.zip** from the release assets. The automatic GitHub source archives contain the download page.
2. Extract the ZIP to a folder you want to keep.
3. Open `chrome://extensions` in Chrome or `brave://extensions` in Brave.
4. Enable **Developer mode**, select **Load unpacked** and choose the folder containing `manifest.json`.
5. Select your filters and refresh any open X tabs.

Manual installations need manual updates. Use only one copy of FeedFence at a time.

## Source and license

This is a distribution repository, not the FeedFence development repository.
FeedFence is proprietary software and is **not open source**. Public access to
the repository or a release does not grant permission to modify, republish,
sell, sublicense, or redistribute the software.

Like other manually installed browser extensions, the release package contains
the JavaScript and other browser-readable files required for Chrome to run it.
Their technical visibility does not grant rights beyond the license below.

Limited personal use of an unmodified official release is permitted under the
[FeedFence Proprietary Software License](LICENSE.txt).

© 2026 FeedFence. FeedFence is an independent project and is not affiliated
with X Corp.
