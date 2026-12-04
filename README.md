# project-warroom-renderer

Data-free, static 3D orbital renderer module (`warroom-renderer.mjs`) for the `project-warroom` skill.

- Contains **no project data, owner details, or credentials**.
- Loaded via immutable jsDelivr commit-SHA URL with Subresource Integrity (`sha384`).
- Expects runtime state on `window.__WARROOM_DATA` and mounts into `#r` (or via `mountWarroom(root, data)`).
