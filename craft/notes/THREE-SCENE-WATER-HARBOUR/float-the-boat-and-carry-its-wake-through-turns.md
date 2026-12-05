---
tags: [craft, three-scene-water-harbour]
summary: "a vessel rides the water and leaves a wake"
---
Up: [[craft/THREE-SCENE-WATER-HARBOUR]]

## Float the boat and carry its wake through turns

Use four `water.heightAt(x, z)` probes at the bow, stern, port and starboard waterline. For a local +Z bow and +X starboard side, use forward `(sin(yaw), cos(yaw))` and right `(cos(yaw), -sin(yaw))` in XZ. Place the hull at the mean height with its authored waterline offset. Set pitch to `-atan2(bow - stern, 2 * halfLength)` and roll to `atan2(starboard - port, 2 * halfBeam)` using Euler order YXZ. Use the vessel's actual half dimensions in metres.

Pass the stern's world coordinates to `water.trackStern(x, z)` each simulation step. The reference stores one vessel's trail in a fixed buffer, samples about every 0.22 seconds and widens the two wake shoulders as the samples age. It bounds the shader work around the recorded path. Call `water.clearWake()` on respawn, a district switch or a vessel swap. For multiple boats, maintain a separate bounded trail and lifetime for each active vessel.

*Source: 3d-harbour-water (MengTo/Skills)*
