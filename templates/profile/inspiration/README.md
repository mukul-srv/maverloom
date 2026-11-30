# Inspiration

The evidence a profile is trained on. Created by `scripts/build_inventory.py`:

- `INVENTORY.csv`: one row per reference (ID, category, file, type, hash, size, duration, duplicate_of).
- `sheets/`: contact sheets, every reference with its ID.
- `frames/dense/`: 16-frame grids for video references (`scripts/make_dense_frames.py`).
- `deep/`: the deep pass and motion pass, one row per reference.
- `annotations.tsv`: `id`, `tags` (comma separated), `note`. Counted by `scripts/ref_stats.py`.
- `ANALYSIS.md`, `CONTRADICTIONS.md`: clusters, what the set does not show, contexts that pull in different directions.

The reference files themselves stay wherever the owner keeps them; the inventory records the path. References are study material: nothing here is copied into a build.
