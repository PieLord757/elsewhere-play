# Elsewhere

Five short 3D campaigns in a WebGL 2 browser. Progress saves in local storage per browser and origin. The journal shows what you have learned. Retry reloads the last objective. Choose New story in the journal to start over.

- [Soulshift](https://sathwik.com/elsewhere-play/soulshift/) — Inhabit nearby wildlife by clicking the animal or its name. Follow the gold beacon, pass the jade trials and recover your sister’s voice. Seek the nine blue town embers off the main trail.
- [Eons](https://sathwik.com/elsewhere-play/eons/) — Follow a letter through four eras. Pin a tree and choose the city's fate.
- [Falling Up](https://sathwik.com/elsewhere-play/falling-up/) — Walk on five planets and restore the radio network. Pulse at the middle of the dial.
- [Worlds Within](https://sathwik.com/elsewhere-play/worlds-within/) — Carry materials between worlds to craft five objects.
- [Afterlife](https://sathwik.com/elsewhere-play/afterlife/) — Complete six chambers. Record a walk to each seal and dodge the moving beams.

Drag to look. Use WASD or the touch pad to move where supported. Use J for the journal. Press 1–5 to switch games. In Soulshift, press F to face the trail, H to return human, Shift to sprint and Space to use an ability. Look up or down while flying forward to change altitude.

## Development

Run `npm ci` in src, then run `node build.cjs` there. Serve the repository root with `python3 -m http.server`. GitHub Pages serves the root of main. Social cards use the current Pages domain.

Run `node simulate.cjs` in src to check campaign progression. The simulation uses the game update functions without a renderer. It positions the player at some objectives, skips cinematic shots and advances the timers. It checks ending reachability under those conditions. Browser playtests remain necessary for movement, visuals and real play time.

The repository includes the Three.js and Cinzel font licenses.

## Expeditions

Press X or choose Expeditions. Open the atlas to select a region and a route. Each game has 12 regions with 12 routes each. Routes contain 6 to 11 legs, for 1,224 legs per game. These are seeded variations of each game's expedition mechanic. Share the address after you select a route. For example, [the first migration](https://sathwik.com/elsewhere-play/soulshift/?route=1) starts in Redleaf basin. The link shares the route. The browser keeps your checkpoints, best times and story progress locally.

Rebuild canals across eras in Eons. Plot trajectories in Falling Up. Guide three young animals from spring to spring in Soulshift. Link constellations in Worlds Within. Record echoes to open maze exits in Afterlife. Open the journal for instructions. The atlas estimates active time from input and tracks flawless runs. Time does not measure the amount of unique story content.

Run `node simulate.cjs --full` in src for all generated legs. The tests use puzzle hints, the flight navigator and frozen sentries. The escort test positions the leader at each spring on flat ground and simulates the followers. These checks do not measure difficulty, traversal or play time. The sky uses a generated nebula panorama in firmament.png.

## Looking and moving

Drag to turn the camera. Press L in a story or migration to enter free look. Press Escape to release the mouse. When the browser declines pointer capture, moving away from the center turns the camera. Set mouse sensitivity under Menu and Controls. Use E to select the highlighted target. In Soulshift the wheel changes camera distance. The first fox wears a ribbon. Aim at it or click it to switch. Press F to face the trail.

## Optional story paths

* Soulshift has nine lost town melodies. Press T to track the closest town and Q at its blue light. Play the three bells with Z, X and C or click them. Space repeats the song. After two repeats the answer appears. Each town lights its windows when you finish. Restore all nine before the last story scene for a different reunion.
* Eons has a six step River bees story. Complete it before choosing the fate of the archive to unlock a third ending.
* Falling Up has five passenger signals. Select Search radio on each planet. Hold Space or press the dial while the needle overlaps the green band. Release outside it. Each transmission launches a small fleet.
* Worlds Within has four Winter garden plants. Select a seed at the observatory and enter the listed worlds in order. Carry the seed back to the observatory. The fourth seed needs the cradle.
* Afterlife has six spirits. Open the gate and select Rescue a spirit. Touch the three pink lights before time expires.

The optional paths save completed objectives with each story. The headless tests in branches.test.js exercise those paths. They place the player at some locations, use perfect timing for the scanner and test the spirit chase separately from gate timing.
