# Elsewhere

## Campaign journeys

These stories use your main campaign saves. Complete your current delivery before starting a journey. Press J to see the journal and active play time. Use Menu to select Auto, High or Light graphics. Software rendering requires Light.

### Soulshift

[Inspect the 56 animated animals](https://sathwik.com/elsewhere-play/wildlife/). Run `node wildlife-view.cjs ../wildlife/index.html` from `src` to rebuild this viewer.

[Play The Walking City](https://sathwik.com/elsewhere-play/soulshift/?chapter=voyage). A town rides on a giant stag. Six camps ask you to choose between passengers and supplies. Your cargo changes the settlement you see on its back.

Press C to call the first fox. Click it to shift. Use F to aim and W to move. Press Space when the trail or attack cue appears. Select Track fox at camp. Walk close without sprinting. Offer a hand with Space. Lead the animal home for three amber or take it aboard to guard you.

### Worlds Within

[Play The Rainmaker Line](https://sathwik.com/elsewhere-play/worlds-within/?chapter=voyage). Take the train through six districts. Deliver rain to a neighborhood or fuel its foundry. Each stop changes the train or the streets you return to.

Hold W to accelerate. Brake with S. Switch tracks with A and D. Press Q at a blue signal. Use Space to dock. Switch onto the purple rain track. Open the scoop with C and close it before the arch. Press F to spend two tanks on repairs.

### Afterlife

[Play The Eighth Ticket](https://sathwik.com/elsewhere-play/afterlife/?chapter=voyage). Seven names appear on the manifest. Eight passengers are calling. Cut the tethers on drifting airships and choose who gets a safer passage.

Press Space to fly. Use F to aim. Hold W to approach. Cut when the bead reaches gold. Press C as the red ring closes. Press Q before cutting the tethers to follow a courier. Catch three letters to earn protection or a bonus.

### Eons

[Play The Missing Forty](https://sathwik.com/elsewhere-play/eons/?chapter=voyage). Find forty missing passengers across eight crews. Each rescue changes who can help on the next crossing. Your votes determine what the ports produce.

Press F to face the signal. Walk with W. Change era with Q. Press Space to rescue or land. Use E to repel shadows. Each crew can use one time power. Press T to freeze shadows for eight seconds or H to bring your crew back to the dock.

### Falling Up

[Play The Last Reservoir](https://sathwik.com/elsewhere-play/falling-up/?chapter=voyage). Tow water to six drifting habitats. Rebuild cisterns or send supplies with the convoy. The final four locks change with your choices.

Hold W to intercept. Use F for manual flight. Press Q before a solar front hits. For a riskier approach, press B during the last half second to charge a cell. Press G to boost or deliver the cell for ten credits. Brake with S.

From `src`, run `for test in voyage riverDepth fleetDepth packDepth cityDepth tideDepth courier rain hour; do node simulate.cjs --$test || exit 1; done`. Run `node build.cjs`, then `CHAPTERS=voyage node render.test.cjs` and `node launcher.test.cjs`. Run `node wildlife.test.cjs` for the rigs and `COLD=stall CHAPTERS=voyage node render.test.cjs` to delay lighting and check startup graphics. The tests check route entry, gameplay, recovery and saved decisions.

## Five Trials

Play each new act directly or reach it in the campaign. The trials have separate saves. Advance to the next game from the result screen. Your best medal and checkpoint times stay in this browser. A higher medal takes priority over a faster time.

### Afterlife

[Play The Last Sounding](https://sathwik.com/elsewhere-play/afterlife/?chapter=circuit). Three letters change the calls of a lost calf. Play its songs back. Follow its mother through four moving rings before the storm closes in.

Press F to aim. Use C to select a bell. Repeat the notes with 1, 2 and 3. Hold Shift to dash.

### Soulshift

[Play Night Watch](https://sathwik.com/elsewhere-play/soulshift/?chapter=circuit). Inhabit an owl under the northern lights. Choose which owlet to rescue first. A song can call your flock or repel a raven. Time it carefully.

Press C to call an owl. Click it to shift. Press F to aim. Fly with W. Sing with Space.

### Worlds Within

[Play Midnight Tram](https://sathwik.com/elsewhere-play/worlds-within/?chapter=circuit). Bring four runaway carriages into port. The order sets your towing upgrades. Reeling in shortens the line. A sudden dash can snap it.

Press C to select a carriage. Aim with F. Use Space to hook or reel. Press Q to brake.

### Falling Up

[Play The Glass Tide](https://sathwik.com/elsewhere-play/falling-up/?chapter=circuit). Fly through twelve orbital greenhouses. Save the crew inside the blue rim. Slow down in the amber center to bring their seed vault home.

Launch with Space. Steer with WASD. Toggle the brake with Space. Press Q before crossing a red ring.

### Eons

[Play The Return Current](https://sathwik.com/elsewhere-play/eons/?chapter=circuit). Escort Mother through six flooded crossings. Match the shield to each of fifteen waves. Leave her side to retrieve three verses of her song.

Aim with F. Walk with W. Change the shield with Space. Press C to freeze the current once per crossing.

From `src`, run `node simulate.cjs --circuit` to play through each trial with scripted controls. Run `node simulate.cjs --time` for the active time checks. Run `node build.cjs` and `CHAPTERS=circuit node render.test.cjs` for Chrome. Use `node offline.cjs ../../offline/Worlds` to make a standalone copy. Open `Play.html` in that folder.

## Five new chapters

Each chapter has two endings. Your choice changes the main campaign on the same browser and device.

### Afterlife

[Play The Sea of Names](https://sathwik.com/elsewhere-play/afterlife/?chapter=frontier). Follow three lantern moths through the mountains. Shield the letters from waves. Decide which of your brother’s secrets to share.

Press Space to spread your wings. Press F to follow a moth. Hold W to fly. Press C just before a wave hits.

### Soulshift

[Play The Ember Migration](https://sathwik.com/elsewhere-play/soulshift/?chapter=frontier). Track calves as a fox. Break locks as a bear. Lead the herd through fire as a wolf. Face the guardian and choose who receives your help.

Click an animal to shift. Press C to call one nearby. Press Space to use its ability.

### Worlds Within

[Play The Clockwork Republic](https://sathwik.com/elsewhere-play/worlds-within/?chapter=frontier). Fly a mechanical moth between four moving towns. Evacuate families and intercept three stolen keys while an automaton hunts you.

Press F to aim. Hold Shift to dash. Press Q to change size. Press Space to interact.

### Falling Up

[Play The Gravity Choir](https://sathwik.com/elsewhere-play/falling-up/?chapter=frontier). Intercept six stranded scientists. Match their speed and survive plasma surges. Choose between hull repairs and delivery income.

Hold W to intercept. Press F for free flight. Use Q to shield the ship. Press Space to rescue.

### Eons

[Play The Glass Orchard](https://sathwik.com/elsewhere-play/eons/?chapter=frontier). Defend four trees across time. Your earlier movements and pulses replay alongside you. Choose between a wider pulse and a faster recovery.

Press F to face the tree. Walk to it with W. Press Space to begin. Pulse with Space. Recall echoes with C.

Run the chapter simulations from `src` with `for chapter in orchard wildheart slingshot clockwork lanternsea; do node simulate.cjs --$chapter || exit 1; done`. Run `node build.cjs` and then `CHAPTERS=frontier node render.test.cjs` for the Chrome checks.

## Eons

[Play Floodline](https://sathwik.com/elsewhere-play/eons/?chapter=flood). Take a two-seat skiff into a flooded market. Each pilot brings a different skill. Land your crew at the red arch, then lock three flood wheels and choose which bank survives. Return to River Crown to visit the orchard or foundry. Finish the rescue to unlock the night crossing.

Press F to face a beacon. Use WASD to row and Space to brake. Press Space again when the boarding prompt appears. C changes the destination. Q stops the currents and wheels while you keep moving.

[Play The Ninth Bell](https://sathwik.com/elsewhere-play/eons/?chapter=bell). Rescue four keepers above the city. Select an era to restore a bridge. Press F to face it. Walk forward before you press Space to jump. The wider left path gives you 12 seconds. The narrower right path gives you 17 seconds.

[Continue River Crown](https://sathwik.com/elsewhere-play/eons/?chapter=saga). Press F to track a project. Choose an era by name. Jump over a current with G. The tower reward adds grain or sails to every province.

Read the [Eons controller and physics guide](src/EONS.md) before changing movement or building a route.

## Movement and solid scenery

In Soulshift, press F to face the next turn around a blocked trail in The Hollow Bell or The Wild Accord. Press W to move. Approach rock piles to break them. Use the burrow ability to cross root walls.

Run `node simulate.cjs --collision` from `src` to check sprinting, fast crossings, landing, camera clearance, scene changes, loot and route guidance. Run `node simulate.cjs --migration` to play through all nine territories with the guide.

## Play the prologues

[Choose a world](https://sathwik.com/elsewhere-play/stories/). A new player starts with a guided story. Returning players can choose Story tutorial from the menu. The prologue has a separate save. Skip it and resume later. Your first completed choice stays with this campaign. Replay to see the other outcome.

* [Soulshift, The Hollow Bell](https://sathwik.com/elsewhere-play/soulshift/?chapter=learn). Follow Rill to the bell. Inhabit a fox to track your sister. Decide how to protect a fawn. Learn to dodge and parry.
* [Eons, The Last Ferry](https://sathwik.com/elsewhere-play/eons/?chapter=learn). Track forty missing passengers across time. Help them plant an orchard or train pilots.
* [Worlds Within, The Window in the Rain](https://sathwik.com/elsewhere-play/worlds-within/?chapter=learn). Take a letter into the rain garden. Free Lio’s sister and bring her back by raft.
* [Falling Up, First Light](https://sathwik.com/elsewhere-play/falling-up/?chapter=learn). Recover cargo from a broken freighter. Learn to bank, brake and dock under Mara’s guidance.
* [Afterlife, The Paper Fleet](https://sathwik.com/elsewhere-play/afterlife/?chapter=learn). Learn to fly with Ivo. Read the wind and answer a child’s bell.

Press J to check your objective or review your choices. The time counter lists prologue minutes separately. On a touchscreen, hold the highlighted letters to move. Use the named action button for Space.

Run `node simulate.cjs --routes` in src for both paths through each prologue and the campaign tests. Run `CHAPTERS=learn node render.test.cjs` to check the opening, coaching, journal and skip button.

## Boss fights

Choose **Boss fight** in [the launcher](https://sathwik.com/elsewhere-play/stories/) for immediate entry. Use the campaign journal for detailed controls. Hold Z or the focus button to slow the encounter for up to three seconds. Release it to recharge. Enable sound from the menu for music that responds to danger.

* [Soulshift](https://sathwik.com/elsewhere-play/soulshift/?chapter=boss). Press F to face a beast. Approach with W. Strike with Space. Press C when the warning turns gold. Pick up the amber. Equip two relics. Dream hunt records and relics stay separate from the valley campaign.
* [Afterlife](https://sathwik.com/elsewhere-play/afterlife/?chapter=boss). Track the serpent with F. Hold Shift and W to catch the ribbons. Press C when a bell turns white. Release Shift for the crown.
* [Falling Up](https://sathwik.com/elsewhere-play/falling-up/?chapter=boss). Steer with WASD. Dash with Space. Approach the gold echo and match the beat.
* [Worlds Within](https://sathwik.com/elsewhere-play/worlds-within/?chapter=boss). Face the seal with F. Sprint with Shift. Vault the clock hand with Q. Ring the bell with Space on white. Escort each child to safety.
* [Eons](https://sathwik.com/elsewhere-play/eons/?chapter=boss). Start with Space. Use Q to change eras and A or D to move. Seal with Space when the rings meet. Press C to rewind.

Run `node simulate.cjs --boss` for direct launch, save isolation and focus checks. Run `node simulate.cjs --routes` for the complete encounter tests. Use `CHAPTERS=boss node render.test.cjs` to test all five fight links locally.

## Campaigns

[Choose a campaign](https://sathwik.com/elsewhere-play/stories/). Press J for the journal. Save a bookmark before a difficult decision. Loading one swaps it with your current save. Each campaign keeps four bookmarks, story scenes and an active time estimate in this browser. The original stories keep their own saves.

* [Eons, The River Crown](https://sathwik.com/elsewhere-play/eons/?chapter=saga). Govern eight provinces. Press F to face a site. Walk with W. Use Space to build or trade. Press Q to change the era. Trace missing letters to learn what the ferrymen hid.
* [Falling Up, The Lantern Fleet](https://sathwik.com/elsewhere-play/falling-up/?chapter=saga). Start with cargo. Press B to load. Use Space to launch or dock. Use W for thrust, S to brake, A and D to bank. Try the Crosswind Cup after the deliveries.
* [Soulshift, The Wild Accord](https://sathwik.com/elsewhere-play/soulshift/?chapter=saga). Visit a keeper as a human. Press C to talk. Click a nearby animal to borrow its body. Press Space to use its talent. Follow the amber after a fight. Spend it on gear.
* [Worlds Within, The Night Post](https://sathwik.com/elsewhere-play/worlds-within/?chapter=saga). Take the first letter from Lio. Press F to turn and Space to enter. After delivery, try Night watch. Rescue people before the street floods. Homes and workshops give different rescue bonuses.
* [Afterlife, The Lantern Union](https://sathwik.com/elsewhere-play/afterlife/?chapter=saga). Press F to aim and Space to fly. Rebuild the sanctuary. Follow six keepers to uncover Ivo’s fate.

### Test campaigns

From src run `node simulate.cjs --routes` to check guided routes. Reported seconds count simulated updates. Scripts skip dialogue and know where to go. They cover different optional objectives. These times cannot predict human playtime.

Run `node simulate.cjs --endurance 2 24` for a simulated day in Soulshift. Change 2 to another index from 0 to 4 in the list above. The test moves, acts, checks transforms and reloads hourly. It does not require story progress. Run `node simulate.cjs --full --walk` to test progression. Run `CHAPTERS=saga node render.test.cjs` for browser checks.

## Original stories

[Choose one of the five new stories](https://sathwik.com/elsewhere-play/stories/). Each has a separate save. Open the journal with J. Choose **Branch from here** before a major decision. Switch timelines to try a different outcome from the saved checkpoint. Each chapter remembers both runs and all endings you find on this browser.

* [The First Seed](https://sathwik.com/elsewhere-play/eons/?chapter=feature) Connect six settlements through time. Use Space to find Nara's watch. Try to evacuate all 329 residents.
* [The Long Return](https://sathwik.com/elsewhere-play/falling-up/?chapter=feature) Rescue four people before their capsules expire. Press Q to plan a route and C to use stasis.
* [The Glass Convoy](https://sathwik.com/elsewhere-play/soulshift/?chapter=feature) Press F to track a carriage. Click an animal or forge orders with Space. Press C near the cage.
* [The Escape Artist](https://sathwik.com/elsewhere-play/worlds-within/?chapter=feature) Find the twins. Change the tide from outside their world. Press F to face the trail and Q to brake on ice.
* [Seven Nights](https://sathwik.com/elsewhere-play/afterlife/?chapter=feature) Fly to an island and help a passenger reach the train. A memory costs one night. A seat costs two.

Run `CHAPTERS=1 node render.test.cjs` from src to verify the five chapter pages after building. Run `node simulate.cjs` to check branching, endings and reloads. Simulations move the player between checkpoints.

## Second acts

Play from your campaign ending to carry your decisions forward. Each direct link below starts with a preset history and uses its own save. Starting here does not award the earlier ending.

* [The Last Lock](https://sathwik.com/elsewhere-play/eons/?chapter=encore) Row through the flood. Rescue three lock keepers. Use Space to face the target, anchor or take someone aboard.
* [Night School](https://sathwik.com/elsewhere-play/falling-up/?chapter=encore) Board the glider and steer through 18 gates. Use A and D to bank. W climbs and S dives. Press Space to slow down for blue gates.
* [The Stolen Choir](https://sathwik.com/elsewhere-play/soulshift/?chapter=encore) Follow the keeper with F. Press C nearby. Catch the voices as a fox, fly as an eagle and strike the bell as a bear.
* [The Stolen Hours](https://sathwik.com/elsewhere-play/worlds-within/?chapter=encore) Ride the clock hand. Press Q to operate the bridge, Space to jump and C to borrow time.
* [The Eighth Morning](https://sathwik.com/elsewhere-play/afterlife/?chapter=encore) Light the beacon. Tow three fishing boats back to the pier. Ease off W when rope tension rises.

Run `node simulate.cjs --walk --full` for campaign, movement and expedition tests. Run `CHAPTERS=encore node render.test.cjs` for direct second acts. Use `CHAPTERS=feature` for first acts and omit the variable for the original stories.

## Original stories

Five short 3D campaigns in a WebGL 2 browser. Progress saves in local storage per browser and origin. The journal shows what you have learned. Retry reloads the last objective. Choose New story in the journal to start over.

- [Soulshift](https://sathwik.com/elsewhere-play/soulshift/) Inhabit nearby wildlife by clicking the animal or its name. Follow the gold beacon, pass the jade trials and recover your sister’s voice. Seek the nine blue town embers off the main trail.
- [Eons](https://sathwik.com/elsewhere-play/eons/) Follow a letter through four eras. Pin a tree and choose the city's fate.
- [Falling Up](https://sathwik.com/elsewhere-play/falling-up/) Walk on five planets and restore the radio network. Pulse at the middle of the dial.
- [Worlds Within](https://sathwik.com/elsewhere-play/worlds-within/) Walk on the mirror sea. Become a giant to tow floating neighborhoods into port.
- [Afterlife](https://sathwik.com/elsewhere-play/afterlife/) Explore eight islands on foot, on wings or on a migrating sky ray. Meet Ivo beneath the eclipse.

Drag to look. Use WASD or the touch pad to move where supported. Use J for the journal. Press 1–5 to switch games. In Soulshift, press F to face the trail, H to return human, Shift to sprint and Space to use an ability. Look up or down while flying forward to change altitude.

## New adventures

### Worlds Within

Enter Rain garden. Walk to Pip with WASD. Press Space to speak, Q to grow and Space again to tow. Pull the island through a harbor ring. Gold makes towing faster. Blue gives more time after a tide beast cuts your line. Stay for more rescues or take the material back. Use the Town atlas to revisit a settlement.

### Soulshift

Find 56 forms across nine habitats. The field guide lists the regional species. Choose Hunt shades to face the nearest uncleared den. Strike with B and dodge the red circle. Heavy forms hit hard up close. Cats recover faster. Birds can strike from the air. Collect amber and spend it on power or health.

### Eons

Choose Shape history during the first two eras. Plant forests 6 to 15 meters apart. Place orchards near forests to support villages. Select See flood to see how the water level changes. Return to the planting era to clear land. Four linked forests and two villages unlock the orchard ending.

### Falling Up

Choose Follow the song to explore the abandoned mine beneath the colonies. Move with A and D or the touch stick. Press Space from a solid surface to switch gravity. Use Q to sing near a crystal, striped gate or ceiling switch. Avoid red coral. Press R to retry the chamber. Surface at any time and resume from the last lift. Your choice at the final lift affects orbital rescues or radio tuning. Find all four notes to open another ending.

Select Pilot skiff. Use WASD to thrust. Press Space to brake. Approach a gold capsule below 5 meters per second. Return to the green dock below 4. Press Q to boost in flight or spend two cells on an engine upgrade at the dock. Each rescued crew can tune one transmitter.

### Afterlife

Choose Night watch. Follow the lantern and escort its traveler home or to the gate. Violet rain drains your light. Rest at a lantern to recharge it. A homecoming slows light loss. A passage through the gate clears a storm. Complete three passages to change the final conversation.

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
* The optional Echo chambers have six spirits. Open the gate and select Rescue a spirit. Touch the three pink lights before time expires.

The optional paths save completed objectives with each story. The headless tests in branches.test.js exercise those paths. They place the player at some locations, use perfect timing for the scanner and test the spirit chase separately from gate timing.

## Sky stories

Choose Sky story in the menu to open the flight chapter for the current game. You can also share a game link with `?chapter=sky`. Each game has a separate flight save. Fly five crossings, choose a course after the third and replay to see the second ending. Choose Main story from the menu to return.

Use W and S to fly forward and back. Use A and D to turn. Drag to aim or press L for free look. Point up to climb. Hold Shift for speed. Press F to face the beacon. Space also starts a guided flight and activates the local objective when in range.

* The drowned meridian in Eons uses the clock to change the tide.
* The long return in Falling Up has docking stops and an optional heavy tow.
* The wind nursery in Soulshift uses calls to guide a lost calf.
* The glass ocean in Worlds Within has prism locks. Select Seal colour or press Q to confirm each colour.
* The last crossing in Afterlife splits off an echo. Fly away and return to it.

Each optional time trial has ten gates. Manual flight is required. Press Space to face the next gate. Enter the marked area within 8.5 metres of its centre. The fastest completed flight leaves a local pace trail, sampled eight times per second for up to 375 seconds. The trial clock uses simulation time.

The journal estimates active time for this browser. It excludes hidden tabs, loss of focus, cinematics, the journal, menu and long idle periods. It includes replays and guided play. Progression tests use programmatic input and cannot establish human play time or enjoyment. No telemetry leaves the device.

## Openings and choices

Each main story plays a three shot opening on the first visit after a page load. Existing saves resume after the film. Use Space to pause, R to restart or Escape to skip. Select Watch opening in the menu to replay it. Press J to see the journal, controls and active play time.

In the optional Echo chambers, talk to Ivo before recording the first echo in a chamber. He can hold the first seal or give you five extra seconds on each loop. Choose Decide later to keep both options open. Check the journal for your decisions. Playing again after the ending clears these choices.

Run `node simulate.cjs --full` from `src` to check story progression, opening playback, chamber choices and expedition stages. This tests game logic with a mock renderer. Assess animation quality and pacing separately in a browser.

## The drowned coast

Afterlife opens on the ferry landing. Click Ride the sky ray to take a tour. Press Space to jump off. Move with WASD and drag to look. Look up as you fly forward to climb. Hold Shift for speed. Use Face call or F to track a moving voice. Drag to break tracking.

Meet four islanders in any order or fly straight to the eclipse. Choose to keep the lighthouse to see night fall. Sail together to bring Ivo along on your travels. You can revisit the gate after either choice.

Select Echo chambers from the menu to load the original [chamber campaign](https://sathwik.com/elsewhere-play/afterlife/?chapter=chambers). It has a separate save.

## Stories off the main path

The main journal now lists a second story in each game. Progress saves locally. Open it with J.

* In Worlds Within, read the timetable to the left of the portals. Follow the clues through Rain garden, Glass winter and Ember city. Walk the galleries with WASD. Ride the repaired train and drag to look around. Return to the observatory for the last stop.
* In Eons, meet Nara by the waterwheel during the Sun dynasty. Make a choice in the Dune sea. Read the orange sail in the Inland sea.
* In Falling Up, hail Aru from Home. Catch the shuttle within 13 metres. Tow it to Jade and bring its passengers back.
* In Soulshift, inhabit the first fox and whistle near the cub. Follow the green tracks to the den. The cub waits if you leave fox form.
* In Afterlife, select the red ferry near the landing. Steer with A and D and sail with W. Follow channel offers guided steering. Leave the ferry with Space.

The simulation in src/encounters.test.js checks all five paths, alternate flood decisions, travel and reloads. It moves the player directly to the den during one test. It does not measure real play duration.

Graphics adjust automatically to sustained frame times. The game reduces resolution, shadow detail and distant vegetation when necessary. Software rendering uses a simpler scene. These checks run locally and send no performance data.

## Discoveries in the opening areas

Press V during play for a clear view. Press V again to restore the interface. The journal contains clues.

* In Eons, inspect the green roof to the left of the garden path. Protect the nest through four eras. Press G in the Sun dynasty to compare bounced light on supported hardware.
* In Falling Up, light the brass lens on each planet. All five give the rescue fleet two cells.
* In Soulshift, pass under the maple gates and ring each bell in the right body. The final note awards two amber beads.
* In Worlds Within Worlds, look through the telescope. Follow the sparks to reunite three stars. The little boat can save a towline.
* In Afterlife, ring the departure bell. Take flight and pass through five echoes to unlock an updraft above the lantern path.

The Sun dynasty calculates two bounces of indirect light on a voxel grid when the scene loads. It fades the effect as the city changes. Water uses a separate reflection camera at the two highest settings. The highest setting also samples the sun shadow map along view rays to light the air. The new tile surfaces use procedural color, relief and roughness maps.

## Rendering checks

Run `node build.cjs` and then `node render.test.cjs` from src. The test opens each release entry point in a temporary Chrome profile. It checks for WebGL errors, missing detail images and blank frames after the opening film. Use a machine with hardware acceleration. Set CHROME_BIN if Chrome is outside its default location. Pass a standalone HTML file as the first argument to test its inline assets.

The renderer reads 13 original generated surface tiles from masonry.webp and earth.webp. It derives color, surface relief and roughness from each tile. A procedural texture remains available if a sheet fails to load. Software rendering uses reduced geometry and simpler materials. The highest quality setting uses four samples per pixel for smoother edges.

The distant range uses an original generated panorama in alpine.webp. Its mirrored wrap covers a complete turn. Terrain, trees, buildings and reflections remain separate 3D elements. The highest quality setting samples moving fog in world space and the current sun shadow map. The archive uses a separate reflected view of the room for the polished floor. The renderer skips this pass on lower settings.

## Environment models

Each game loads the [3D models it uses](MODELS.md) from the same directory as game.js. The nine GLB files contain their own textures. The game shares each loaded mesh across repeated objects. A failed download leaves the original terrain and traversal intact. The software renderer omits these models. The Chrome test checks how many distinct models attach to each scene, including the standalone build.
