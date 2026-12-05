---
tags: [craft, three-scroll-worlds-qa]
summary: "per-interaction checks"
---
Up: [[craft/THREE-SCROLL-WORLDS-QA]]

## Interactions

For every row in the interaction matrix verify:

- proxy bounds match the visible object at every relevant camera position;
- hover begins and ends predictably at edges;
- keyboard focus invokes the same 3D response as pointer hover;
- touch has an intentional focus/activation pattern;
- the cursor and object both provide feedback;
- the interaction is disabled outside its exact chapter range;
- a hidden or occluded proxy cannot steal a hit;
- opening a detail does not hijack scroll or strand the camera;
- scrolling away closes, retires, or preserves the state according to the ledger;
- returning restores a valid idle or saved state;
- reduced motion removes unnecessary movement but preserves meaning and activation;
- coarse-pointer layouts expose the DOM proxy at a reachable size.

Test pointer raycasting while the camera is still damping after a fast scroll. The hit proxy must use the camera's rendered pose, while availability uses exact chapter state.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
