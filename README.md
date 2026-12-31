# Baygl • Six Walks 1.53.6

## Midtown update 1.53.1–1.53.6

- Press I or choose Explore → Performance for frame rate, simulation and drawing times, nearby traffic, estimated art cache size and movement speed. Art memory estimates omit browser and GPU overhead.
- Press R for keyboard run lock. Stick distance controls five gaits from 1 to 9.5 m/s.
- Fewer, larger vehicles now move around the player. Traffic is decorative. Distant blocks do not simulate continuously.
- Adaptive rendering scales back secondary effects under load. Keep the existing deployment URL to retain local saves. Replace all files together and reopen the game online before using offline mode.

## VI · Manhattan After Dark

Press 6 or choose Midtown Manhattan. All four dogs can lead. Move with arrows, WASD or the stick. Shift runs, C tiptoes. Q swaps, F barks, X sits, G hops and E points to an unvisited stop. Tap View or press Space to cycle street, exploration and skyline framing. Zoom is available within each view, with a lower limit on wide displays to manage graphics memory.

Explore (J) opens the 36-stop directory. Select a location for an immediate visit or travel on foot. Map (M) opens a north-up map with tappable lights. The street view is isometric. Press V for the camera, Space to shoot and Escape to leave. Photos, encounters and discoveries appear in the shared Journal (P).

Explore also sets weather and time. A seven-hour evening takes 35 minutes. Selecting a time pauses the clock. Select Midnight screens to go to Times Square at 11:57 pm. The three in-game minutes run for 15 seconds. The clock then returns to sunset.

The grid approximates Midtown at walkable scale. Landmarks are stylised, tower heights are compressed, and many storefronts are imagined. The cinema is retained as a period landmark. Vehicles follow simplified lanes and signals. This release covers exterior exploration. Subway entrances, taxis and the carousel are scenery.

Back up before upgrading. Existing v1.43 saves load with an empty Midtown travel log. For offline installation, publish all assets together.


Open Explore (J) to find activities. Map (M) shows your walk. Menu contains your team, walk selector, journal, motion studio, sound, backup and settings. Q or the portrait swaps dogs. On the bridge, first recruit another dog. Your previous v1.24 saves use the same local keys. Export before replacing files or changing devices.

## 1.36–1.43 • Camera and animal encounters

- Pinch, scroll or press + and − on a walk. Tap the camera control to step through four views, double tap to restore that walk’s default. Each walk remembers its own zoom.
- Choose Menu → Camera or press V to freeze a scene. Zoom, take a photo with the shutter or Space, then exit with Escape. Journal → Photo album holds six photos shared across all walks. Download a favourite before removing it to free space. This album is separate from the tram and Coney Island collections.
- Try Bark (F), Sit (X) or Sniff (E) near wandering dogs. Each has a name and a temperament. Give them space between greetings. Check Journal → Animal encounters for friends and wildlife. Three hearts mark a friendship. The bridge keeps its own recruitable pack and bird encounters.
- Export all walks before upgrading. Existing v1.35 saves are supported. Images and friendships stay on your device unless you export them.

## Walk activities
* I · Choose Mossbell circuit and follow the gold trail. Run left from GO, cross the rope bridge, pass through the tunnel and hop as you approach the striped ring. Double back if you miss a flag. Choose the circuit again to cancel. Choose Firefly hollow to set out at dusk.
* II · Choose Docklands cruise to find a quay, then Sail. Ring at three buoys (Space), skip to the opposite quay (Enter) or return (Escape). Take the five ticket scraps to the theatre to see the curtain call.
* III · At Tram Plaza, chime then Ride, or board through Explore. Take photos (P) of the red tug and clock tower. The latest photo replaces the previous one in the journal. Exit returns to the plaza. Fetch at McManus Field sends a snowball out for 30 seconds.
* IV · For flocks marked with two dots, Bark twice in four seconds or bring a friend. Sniff near a flock to spread out. Try the three-stop cooperative relay in Explore after recruiting another dog. Explore also switches the view and saves a PNG postcard.
* V · The existing park guide, rescue story and rides remain available. Journal now shows progress across all five walks.
* Maps, scale and vistas are stylised. The tram returns to Roosevelt Island. Manhattan is a backdrop. Fast activities restart when you leave. Records, quests and tram photo persist.

## Publish on GitHub Pages

1. Unzip the deployment archive. Put index.html, manifest.webmanifest, sw.js all four PNG files and all four WebP files together at the top level of the repository. Include .nojekyll if visible. Keep private save files out of the repository.
2. Commit to main. Under Settings → Pages → Build and deployment choose Deploy from a branch, main and / (root). Save.
3. Open the HTTPS address shown by GitHub once deployment finishes. A project site usually ends in /baygl/ if the repository is named baygl. The paths in this package are relative.
4. Start a walk and open Menu → Controls, saves & settings. Scroll down to Baygl and wait for Ready offline. Test by reloading with networking disabled. A new browser or Home Screen installation needs an online first launch.

[GitHub Pages instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Install

On iPhone, use Safari → Share → Add to Home Screen. Enable Open as Web App if offered and tap Add. Launch Baygl from its icon while online and check Ready offline. In desktop browsers that support installation, use the browser's install control. The app requests fullscreen where supported and otherwise opens in standalone mode. System bars and safe areas depend on the device.

[Apple installation guide](https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/ios)

## Keep your saves

Use Menu → Controls, saves & settings → Export all walks to download a JSON file with all available walks and control settings. Choose Import a backup in the other edition to restore it. Import replaces all walks after confirmation, including resetting any absent walks. Close other game tabs first. Saves are local. Browser cleanup, a change of origin or a separate installed app can leave progress unavailable. The game has no cloud sync. Earlier local HTML files may have isolated saves, so retain the previous file. A new version cannot read another browser's private storage.

## Update

Publish each future release as a complete set in one commit at the same address. Each release must use a fresh worker cache version matching the baygl-build meta value in index.html. The app checks at launch and when returning after a minute. You can also use ? → Check for updates. Select Save and update when ready. The old cache remains active until the new package installs. Close other tabs before updating.

For a local test, run `python3 -m http.server 8000` in the extracted folder and open http://localhost:8000/. Opening index.html directly cannot install a service worker. For direct file use, choose the separate standalone HTML edition.

## 1.24.0

Walk IV • Brooklyn Bridge. Press 4, choose a dog, approach your friends, and bark with Space or F. E reveals a target. M shows remaining birds. Choosing a new starter from the level selection starts a fresh run. During play, the portrait swaps leaders without restarting.

## Motion
Press B for Motion. D cycles dogs. Up and down change motion, left and right rotate. Space pauses, comma and period step, S changes speed and Esc closes.
Use F for Bark, X for Sit and E for Sniff. Moving gets up. Space performs a contextual action on walks I–III. On the bridge, Space barks, Q swaps and G hops. The hop is cosmetic and respects collisions.
Deploy actions.webp, edie.webp, dino.webp and stella.webp alongside the updated index.html and sw.js.

## Updates since 1.10
- Restyled park, Dublin, Roosevelt Island and Brooklyn Bridge. Updated phone layout.
- Five speed bands. Edie and Stella use retimed walk and gallop art for tiptoe and run. Bark attracts dogs on the first three walks.
- Journal (P) lets you track three keepsakes per walk. Follow the compass, then Sniff. Keepsakes persist across restarts of individual walks.
- Weather cycles automatically. Use Journal to override it. Roosevelt Island keeps a base layer of snow. Sound enables ambience alongside the existing audio.
- Pick a leader in Journal. On the island, the other two dogs take the quest roles. On the bridge, recruit companions before switching. The bridge has its own saved leader.
- Backups include keepsakes, weather preference and leader. Older backups default to Baygl and an empty journal.
- After the bridge is cleared, press R or tap Keep walking to look for remaining keepsakes.

## Coney Island
Deploy dino.webp too. Select walk 5. Sniff (E) tracks the stranded dog. Walk near each group and Bark (F) until the area clears. Space cycles camera presets. Explore lists destinations and Map tracks nearby landmarks. Journal switches the lead dog. The aquarium exterior is explorable. Six rides are playable. Saved progress includes the rescue stage and remaining threats.

## Coney Island • Park guide

Choose 5, then tap Park or press R. Rides and Arcade offer a walking trail or an optional express trip to each entrance. I boards at a nearby gate. On a ride, steer with the stick or arrows, use the action button or Space and take a picture with Photo or C. Escape leaves. The full pack boards together unless Solo is selected in Pack.

- v1.18 • Q or the portrait cycles recruited dogs on Brooklyn Bridge and available dogs on Coney Island. G hops on the bridge. The Wonder Wheel has fixed and swinging cabins, six sightings and an automatic summit photo.
- v1.19 • Time the stars on Cyclone, catch brass rings on B&B Carousell and steer into the marked bumper car.
- v1.20 • Rescue your friend at Stillwell Avenue, Nathan’s and Steeplechase Pier. Dino can lead from the start. Baygl takes his place in the rescue when Dino leads. Choose the sunset finale at the Wonder Wheel and complete the full ride.
- v1.21 • Electric Eden Raceway, Leti’s Treasure and six arcade cabinets. The arcade is on the boardwalk near Stillwell. Finish sessions for tickets. Pack also contains the prize counter.
- v1.22 • Pack lets you set the light or choose Auto to progress from morning to fireworks. Time advances during exploration. The sunset finale selects sunset manually.
- v1.23 • Track one of seven optional stories from Quests. Follow the gold dots and use the indicated action near the marker. For the unicorn, select Sunset first. To photograph the walk use Shift + C, Album, or Photo at an active photography stop. Album holds eight images. Tap a photo to download it before it rotates out.

The PWA folder is intended for HTTPS or localhost. Opening its index.html directly may block pictures. Use the separate standalone HTML for file-based play. The park and rides are stylised, with independently animated dogs. Park activities and rewards are exclusive to Walk V. Restarting Walk V clears its collection and album. Export before restarting.

## 1.24.0 • Dino and the pack

- All five walks support Dino from the start. Use Journal (P) or Q to change lead. On a new Brooklyn Bridge walk pick a starter and recruit the other three. Resuming an older trio keeps that run intact. Start a new bridge walk to use the four-dog roster.
- On Coney Island the stranded dog is Dino by default. If you choose the stranded dog to lead, Baygl and Dino exchange rescue roles. Rescue progress is retained. The whole pack can take the sunset ride.
- Motion (B) lets you compare the four dogs. D switches dogs. Arrows select the action and heading. Space pauses. Comma and period step through the frames.
- Dino has five gaits and idle, bark, sniff, sit and jump sequences. Each uses eight headings and eight frames. The 2560 × 5120 sprite sheet contains 160 × 128 cells. The left eight columns are gait frames and the right eight columns are actions. Heading rows begin at south and continue through southeast, east, northeast, north, northwest, west and southwest.
- Followers follow the path you take and ease to a halt. On the bridge, dogs also steer around masonry and yield to one another. Tight reversals can cause brief overlaps.
- For an existing installation, export all walks before upgrading. Replace the complete Pages package, including dino.webp and sw.js together.
