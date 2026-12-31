# Baygl • Four Walks 1.9.1

A static, installable game for keyboard and touch. All four walks, sound and existing artwork are embedded in index.html. Stella and Edie use two local WebP sprite atlases. No build step or external asset service is required.

## Publish on GitHub Pages

1. Unzip the deployment archive. Put index.html, manifest.webmanifest, sw.js all four PNG files and both WebP files together at the top level of the repository. Include .nojekyll if visible. Keep private save files out of the repository.
2. Commit to main. Under Settings → Pages → Build and deployment choose Deploy from a branch, main and / (root). Save.
3. Open the HTTPS address shown by GitHub once deployment finishes. A project site usually ends in /baygl/ if the repository is named baygl. The paths in this package are relative.
4. Start a walk and open ? → Controls. Scroll down to Baygl and wait for Ready offline. Test by reloading with networking disabled. A new browser or Home Screen installation needs an online first launch.

[GitHub Pages instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Install

On iPhone, use Safari → Share → Add to Home Screen. Enable Open as Web App if offered and tap Add. Launch Baygl from its icon while online and check Ready offline. In desktop browsers that support installation, use the browser's install control. The app requests fullscreen where supported and otherwise opens in standalone mode. System bars and safe areas depend on the device.

[Apple installation guide](https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/ios)

## Keep your saves

Use ? → Export all walks to download a JSON file with all available walks and control settings. Choose Import a backup in the other edition to restore it. Import replaces all walks after confirmation, including resetting any absent walks. Close other game tabs first. Saves are local. Browser cleanup, a change of origin or a separate installed app can leave progress unavailable. The game has no cloud sync. Earlier local HTML files may have isolated saves, so retain the previous file. A new version cannot read another browser's private storage.

## Update

Publish each future release as a complete set in one commit at the same address. Each release must use a fresh worker cache version matching the baygl-build meta value in index.html. The app checks at launch and when returning after a minute. You can also use ? → Check for updates. Select Save and update when ready. The old cache remains active until the new package installs. Close other tabs before updating.

For a local test, run `python3 -m http.server 8000` in the extracted folder and open http://localhost:8000/. Opening index.html directly cannot install a service worker. For direct file use, choose the separate standalone HTML edition.

## 1.9.1

Walk IV • Brooklyn Bridge. Press 4, choose a dog, approach both friends, and bark with Space or F. E reveals a target. M shows remaining birds. Choosing a new leader starts a fresh run.
