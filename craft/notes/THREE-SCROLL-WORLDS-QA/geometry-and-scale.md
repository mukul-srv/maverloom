---
tags: [craft, three-scroll-worlds-qa]
summary: "silhouette, structure, world scale"
---
Up: [[craft/THREE-SCROLL-WORLDS-QA]]

## Geometry and scale

Review at silhouette, structural, and accent levels.

### Silhouette

- Compare each chapter as a thumbnail and in grayscale.
- Confirm adjacent landmarks have distinct outer contours and camera relationships.
- Remove small props temporarily; the chapter should remain identifiable.

### Structure

- Check roof, wall, floor, trim, rails, doors, and props for thickness and contact.
- Check repeated modules for visible seams, gaps, inconsistent scale, or floating origin points.
- Verify bevel width against object size and closest camera distance.
- Inspect normals, hard/soft edges, tangent artifacts, mirrored UV seams, and negative scales.

### World scale

- Place a human-scale debug mannequin at each chapter.
- Confirm camera height, door dimensions, stairs, furniture, vegetation, and atmospheric falloff belong to one unit system.
- Test the fog and light ranges after scale changes; both reveal inconsistent units quickly.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
