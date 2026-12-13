# Eons movement and time travel

Use these constraints when you add routes, change controls or place objects. Distances are in metres. Time is in seconds.

## Player controls

Use WASD or the touch stick to move. Drag to look. Hold either Shift key to sprint. Press G or select Jump to jump on foot. Press F to track a site in River Crown. Space performs the action shown on screen. In The Ninth Bell, Space jumps until the final choice.

Select one of the four era names to travel directly. Q cycles eras or switches between the two bridge routes in The Ninth Bell. The wheel does not control time. The hidden range value stores the destination for the existing story scripts. The visible world follows it gradually. A bridge supports the player only when its era is active.

## Physics and collision

* Keep the player position at eye height, 2.25 m above the feet. Apply visual camera movement after collision. Use feet for landing tests.
* Let riverMotor integrate velocity and gravity. It splits a frame into steps of at most 1/72 s. Avoid a second movement update in the quest code.
* Walk at up to 8 m/s on level ground. Sprint at up to 14.8 m/s. The motor reduces speed uphill and in water. The ground response differs from steering in the air.
* Jump with 10.5 m/s vertical speed under 26 m/s² gravity. A jump rises about 2.12 m. It returns to its starting height in about 0.81 s. A stationary start covers less distance than a running start.
* Accept a jump up to 105 ms after leaving a ledge. Queue an early jump for 140 ms. A held key must not repeat jumps.
* Supply platform heights through the support callback. Return negative infinity where there is no floor. A bridge must disappear from collision when it disappears from view.
* Use slideEye for the swept player body. Resolve rising city lots in clockDistrict. Keep the player within 35 m of the origin on each horizontal axis.
* Keep scripted cameras and vehicle controls independent. The Last Lock and the river dragon own their poses. Reset movement after a teleport. Respect reduced motion for camera movement.

## Verification

Run these commands from src after installing the project dependencies.

* Run `node simulate.cjs --motor` for jumps at 20, 30, 60 and 144 Hz, braking, slopes, water and collisions.
* Run `node simulate.cjs --bell` for both bridge paths, fall recovery, checkpoint reload and both rewards.
* Run `node simulate.cjs --routes` for the provinces, ferry, dragon and other campaigns.
* Run `node simulate.cjs --full --walk` to check map bounds while the world changes around a moving player.
* Run `node build.cjs` before browser checks. Run `CHAPTERS=bell node render.test.cjs` to verify the tower, wheel, era buttons, Q and journal in Chrome.

For a human playtest, start from the first landing without hints from the developer. Watch whether the player can identify the solid span, take a running jump and recover after a fall. Record where the player stops and which input they expect. Automation cannot measure this.

## Floodline

The skiff owns the position and camera during this chapter. Keep the walking controller and time slider inactive. Use the horizontal plane for steering. Integrate the boat in steps of at most 1/60 s and collide with pier footprints and active wheels. The contact radius includes the hull, not the oars. Keep the waterline at 5.14 m.

Board within 4.7 m of a pilot beacon. Land within 4.5 m of the arch. Stop below 2.5 m/s for either action. A freeze pauses hazards while the oars and boat still move. A wreck returns passengers to their piers. Previously delivered pilots stay safe.

Run `node simulate.cjs --flood` for both pilot orders, mid-rescue reload, night replay, flood wheels and both outcomes. Use `CHAPTERS=flood node render.test.cjs` after building for the direct link. Check manual steering near the docks on both touch and desktop controls.
