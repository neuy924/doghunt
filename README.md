# Baygl • Five Walks 1.23.0

A static, installable game for keyboard and touch. All five walks, sound and existing artwork are embedded in index.html. Stella and Edie use two local gait sheets and a shared action atlas. No build step or external asset service is required.

## Publish on GitHub Pages

1. Unzip the deployment archive. Put index.html, manifest.webmanifest, sw.js all four PNG files and all four WebP files together at the top level of the repository. Include .nojekyll if visible. Keep private save files out of the repository.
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

## 1.23.0

Walk IV • Brooklyn Bridge. Press 4, choose a dog, approach both friends, and bark with Space or F. E reveals a target. M shows remaining birds. Choosing a new starter from the level selection starts a fresh run. During play, the portrait swaps leaders without restarting.

## Motion
Press B for Motion. D cycles dogs. Up and down change motion, left and right rotate. Space pauses, comma and period step, S changes speed and Esc closes.
Use F for Bark, X for Sit and E for Sniff. Moving gets up. Space performs a contextual action on walks I–III. On the bridge, Space barks, Q swaps and G hops. The hop is cosmetic and respects collisions.
Deploy actions.webp, edie.webp and stella.webp alongside the updated index.html and sw.js.

## Updates since 1.10
- Restyled park, Dublin, Roosevelt Island and Brooklyn Bridge. Updated phone layout.
- Five speed bands. Edie and Stella use retimed walk and gallop art for tiptoe and run. Bark attracts dogs on the first three walks.
- Journal (P) lets you track three keepsakes per walk. Follow the compass, then Sniff. Keepsakes persist across restarts of individual walks.
- Weather cycles automatically. Use Journal to override it. Roosevelt Island keeps a base layer of snow. Sound enables ambience alongside the existing audio.
- Pick a leader in Journal. On the island, the other two dogs take the quest roles. On the bridge, recruit companions before switching. The bridge has its own saved leader.
- Backups include keepsakes, weather preference and leader. Older backups default to Baygl and an empty journal.
- After the bridge is cleared, press R or tap Keep walking to look for remaining keepsakes.

## Coney Island
Deploy dino.webp too. Select walk 5. Sniff (E) tracks Dino. Walk near each group and Bark (F) until the area clears. Space cycles three zoom levels. Trails lists destinations and Map tracks nearby landmarks. Journal switches the lead dog. The aquarium exterior is explorable. Six rides are playable. Saved progress includes the rescue stage and remaining threats.

## Coney Island • Park guide

Choose 5, then tap Park or press R. Rides and Arcade offer a walking trail or an optional express trip to each entrance. I boards at a nearby gate. On a ride, steer with the stick or arrows, use the action button or Space and take a picture with Photo or C. Escape leaves. The full pack boards together unless Solo is selected in Pack.

- v1.18 • Q or the portrait cycles recruited dogs on Brooklyn Bridge and available dogs on Coney Island. G hops on the bridge. The Wonder Wheel has fixed and swinging cabins, six sightings and an automatic summit photo.
- v1.19 • Time the stars on Cyclone, catch brass rings on B&B Carousell and steer into the marked bumper car.
- v1.20 • Rescue Dino at Stillwell Avenue, Nathan’s and Steeplechase Pier. Dino then joins the party and can lead on Coney Island. Choose the sunset finale at the Wonder Wheel and complete the full ride.
- v1.21 • Electric Eden Raceway, Leti’s Treasure and six arcade cabinets. The arcade is on the boardwalk near Stillwell. Finish sessions for tickets. Pack also contains the prize counter.
- v1.22 • Pack lets you set the light or choose Auto to progress from morning to fireworks. Time advances during exploration. The sunset finale selects sunset manually.
- v1.23 • Track one of seven optional stories from Quests. Follow the gold dots and use the indicated action near the marker. For the unicorn, select Sunset first. To photograph the walk use Shift + C, Album, or Photo at an active photography stop. Album holds eight images. Tap a photo to download it before it rotates out.

The PWA folder is intended for HTTPS or localhost. Opening its index.html directly may block pictures. Use the separate standalone HTML for file-based play. The park and rides are stylised, and Dino currently uses a smaller set of poses than the original trio. Park activities, rewards and Dino are exclusive to Walk V. Restarting Walk V clears its collection and album. Export before restarting.
