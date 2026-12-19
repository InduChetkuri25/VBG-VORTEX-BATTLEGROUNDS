# Playing VBG on Android and laptops

[Play the public guest game](https://induchetkuri25.github.io/VBG-VORTEX-BATTLEGROUNDS/). Use a current WebGL 2 browser with hardware acceleration. The game opens directly into the lobby. Choose Start Match for solo play with 19 AI opponents. On touch screens use landscape orientation. Press Space or tap Jump to leave the aircraft. Press again during freefall to open early or wait for automatic opening. Steer during descent.

## Achievements

Tap the trophy in the lobby or press J. Level 1 starts with Sky Scout and each additional 250 local XP unlocks another badge. Check the XP bar to see how close you are to your next title. Equip an earned badge or field medal and the associated title will appear in your profile. Select Use latest level to follow new unlocks automatically.

All your previous level badges are available from saved XP. Field medals can be restored from your available match history. New personal bests persist beyond the last 100 matches. The game saves them in this browser or app. They do not transfer between devices. If you already played the web edition, refresh after the updated offline cache is ready.

## Locations and outfits

Select the map panel or press M in the lobby. Choose a country or territory, search by name and select the city and administrative area. Press Select city. The game samples a scaled region around those coordinates. It will warn you if there is too little mapped land. Some small islands are unresolved. Featured maps remain available under the search panel. [Geography and scale](ASSETS.md).

Press L or select Armory. Arjun and Tara are fictional Indian operators. Select an outfit, drag the preview to turn it and choose a weapon to test in Training. Your outfit persists locally. The practice weapon leaves standard battle loadouts unchanged.

## Play with friends

1. On the public site, APK or portable file, the host chooses the city and match settings. Choose Duo to play on the same team, or Solo to compete against each other. Training is single-player.
2. Select Multiplayer and Create room. Keep the game open. Wait for the six-digit number. Send it privately to the other player. The public site also offers an invitation link.
3. The other player chooses Multiplayer, enters the number and selects Join. Opening an invitation link fills the number. Confirm the callsign before the host selects Launch match. A room number is a temporary locator, so only share with trusted friends.
4. These unranked friend rooms support two people and 18 bots. The host sets the game clock. Both devices use the same terrain, random seed and ordered input stream. Staying in the foreground is important. Leaving or reloading ends a direct match. Divergence across different browser engines and unfavorable network conditions is possible. No peer can submit a ranked score.
5. Discovery requires an internet connection and the free public PeerJS service. Its signaling, Google STUN and PeerJS TURN servers can see connection metadata. Direct peers can learn each other's network addresses. No account is required. Some networks, managed browsers and embedded webviews prevent WebRTC. There is no uptime guarantee. Manual pairing is available in Multiplayer if signaling is unavailable. Both players select the same connection type, the host shares an invite, and the friend sends back a reply that the host pastes to connect.

For larger groups use a laptop host on a trusted private Wi-Fi network. Unzip the entire Windows, macOS or Linux archive. Run Host-WiFi.cmd, Host-WiFi.command or Host-WiFi.sh respectively. This starts the included server on all interfaces on TCP port 3000 and opens the browser. If a firewall asks, restrict access to private networks. Keep the terminal open. Join from the same network using the QR code or printed address. Select Create room on the laptop, then enter the six digits in the other device's connection menu. Launch when all friends have joined. Wi-Fi server room numbers only work on that server. Public guest web room numbers work in the guest site and portable editions. Press Ctrl+C in the host terminal to stop. Never forward the Wi-Fi port to the internet.

## Offline copies

- **Browser** — In Multiplayer, wait for Offline files saved, then use Install app or Add to Home Screen if offered. Keep browser data. Cache eviction may require a new download. This includes ChromeOS. A current browser can run the game on other laptop platforms too.
- **Portable** — Open VBG-offline.html locally in a WebGL 2 browser. Code, city data, terrain and art are embedded. Some devices restrict local HTML and storage. If opening the file is blocked, use the installable web game.
- **Desktop bundles** — Include the portable file plus official x64 and ARM64 Node.js 24.24.0 binaries for modern Windows, macOS and glibc Linux. Intel Mac and Apple silicon variants are included. These bundles have no signed installer. Use the web edition if system policy prevents launching scripts.
- **Android** — The development APK bundles the portable file inside a landscape WebView. Requires Android 8 or newer with a current Android System WebView and OpenGL ES 3.0. This is a sideload test build. The signature is a temporary development key. Installing another build with a different key requires removal of the previous app, which deletes app-local data. Use the public browser version if installing the APK is unsuitable. Wi-Fi server links open in a browser.
- Your local history, outfit, settings and latest MORPH recording belong to each browser profile, origin or app. Clearing the data removes them. Offline play, training and local MORPH need no internet. Multiplayer requires connectivity to a peer or host.

## Rebuild from source

Run npm ci, npm run build, then npm run offline on Node.js 24. Run node packaging/pages.mjs to create site/ for a static host. Deploy only those files at the root or a project subpath ending in a slash, preserving .nojekyll on GitHub Pages. GitHub Pages serves the guest client. The account and ranked server requires a separate Node deployment.

For Android set ANDROID_JAR to the Android 35 android.jar, and BUILD_TOOLS to the SDK build-tools 35 directory. Install a JDK with keytool, zip and OpenSSL. Optionally set ECJ_JAR to use the Eclipse compiler in place of javac. Run packaging/android/build.sh. Set VBG_KEYSTORE and VBG_STORE_PASSWORD via a private build environment to sign repeat releases with a persistent key. Never commit signing credentials.

On a Linux build machine with Bash and zip, set RUNTIMES to a directory containing the six unpacked node-v24.24.0-{win,darwin,linux}-{x64,arm64} distributions from nodejs.org. Verify the archives against upstream checksums before extraction. Set RELEASE to the output directory, then run packaging/desktop.sh.
