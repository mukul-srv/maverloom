---
tags: [craft, three-animation]
summary: "clip, mixer, action in three lines"
---
Up: [[craft/THREE-ANIMATION]]

## How the System Fits Together

- **AnimationClip**: keyframe data — tracks of times and values, no playback state.
- **AnimationMixer**: plays clips on one root object and all its descendants.
- **AnimationAction**: playback control for one clip on one mixer.

Each frame, `mixer.update(delta)` samples the active clips and writes the values into ordinary object properties. The system runs on the CPU and never touches the renderer, so it drives models the same way under either renderer.

*Source: threejs-animation (CloudAI-X/threejs-skills)*
