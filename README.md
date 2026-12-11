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
