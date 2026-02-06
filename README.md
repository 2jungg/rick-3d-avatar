# Rick-3D Project

3D Renderer and Avatar prototype for Rick Sanchez.

## Setup
1. Clone the repository.
2. Open `index.html` in a web browser (via a local server like Live Server or `python3 -m http.server`).

## Project Structure
- `index.html`: Main entry point with Three.js setup.
- `main.js`: Three.js logic, model loading, and lip-sync mapping.
- `public/model/`: Directory for 3D models.
- `LIP_SYNC_PLAN.md`: Technical details for audio-to-blendshape integration.

## Current Status
- [x] Three.js Boilerplate
- [x] Basic Scene (Lights, Camera, Controls)
- [x] Lip-sync Logic Placeholder
- [ ] Rick Sanchez 3D Model (Pending generation or download)

## 2D to 3D Generation Plan
Since a high-quality, rigged Rick Sanchez model with blend shapes is not readily available for direct download, we recommend the following:
1. Use **Meshy.ai** or **Rodin (Hyperhuman)**.
2. Provide a clean front-facing image of Rick Sanchez.
3. Export as GLB.
4. (Optional) Re-rig in Blender for advanced animations.
