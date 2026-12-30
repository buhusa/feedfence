# FeedFence 2.5.0

FeedFence recognizes posts on the redesigned X timeline again. Account
indicators now show when a check is waiting, complete or paused.

## What's new since 2.3.3

- Saved results appear without waiting for a network request. New checks favor posts near the center of the screen and skip posts you scroll past quickly.
- **Cache only** in the popup stops new automatic account requests. An in-flight check can still finish.
- When X supplies a matching account ID, FeedFence can reuse an unexpired location after a username change. A reassigned handle stops using the previous account's location once the ID change is detected.
- **Backup & restore** can export and merge saved accounts, settings and block history. Turning off caching keeps stored records.
- Visible flags and matching profile bios can filter a post without an extra location request. X may still limit requests.

## Download and verify

Download **feedfence-2.5.0.zip** under **Assets**. GitHub's automatic source archives contain the distribution site.

SHA-256

```text
030b894877d3c586a9e314e50aeaf8c361596173056122a782608e9066fbebcd
```

## Update an unpacked copy

Keep FeedFence installed. Export all data first if your current version offers
that option. Replace the extension files in the same folder, click **Reload**
on the FeedFence card in your browser's extensions manager, then refresh X.

For a first installation, extract the ZIP, open `chrome://extensions` or
`brave://extensions`, enable **Developer mode**, and use **Load unpacked**
to select the folder containing `manifest.json`. This manual beta does not
update automatically.
