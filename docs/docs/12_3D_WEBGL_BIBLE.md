# 12 — 3D & WEBGL SYSTEM BIBLE

## 1. Scene Concept: "Autonomous Neural Topology"

The background 3D canvas represents an interactive neural node network with dynamic edge connections, floating point clouds, and subtle GLSL glow shaders.

```
 +-----------------------------------------------------------------------+
 |                        WEBGL CANVAS LAYER                             |
 |                                                                       |
 |   (Node A) ======= [Edge Connection] ======= (Node B)                 |
 |      \\                                          //                   |
 |       \\ --- [Particle Cloud Drift] ----------- //                    |
 |                                                                       |
 |   * Mouse movement exerts gravitational repulsion vector on nodes     |
 |   * Scroll progress morphs graph topology from Hero Cluster to        |
 |     Project Architecture Pipeline                                     |
 +-----------------------------------------------------------------------+
```

---

## 2. Technical Shader & Rendering Specifications

- **Point Cloud Shader**: Custom GLSL vertex shader creating undulating sine-wave particle movement. Fragment shader applies radial alpha decay for soft spherical glowing points.
- **Node Connections**: Dynamic GPU instanced lines connecting nodes within a threshold distance (`dist < 150 units`).
- **Coloring**: Base node color `hsl(215, 20%, 40%)`; active hover / section trigger highlights connected sub-network in electric cyan `hsl(185, 85%, 55%)`.

---

## 3. Camera Behavior & Scroll Integration

- **Hero State**: Perspective camera positioned at `[0, 0, 500]` looking at center cluster.
- **Project Section**: Camera smoothly interpolates along Z-axis (`[0, -100, 350]`) while node cluster flattens into a 2D pipeline plane.
- **Contact Section**: Camera tilts downward 45 degrees (`[0, 200, 400]`), transforming node graph into a horizon grid.

---

## 4. Mobile GPU Budget & Fallback Matrix

| Metric / Layer | High-End Desktop GPU | Mid-Range Mobile GPU | Low-End / Power Saver |
|---|---|---|---|
| **Max Particle Count** | 2,500 points | 600 points | Static 2D Canvas Image |
| **Instanced Edges** | Enabled (max 400 lines) | Enabled (max 80 lines) | Disabled |
| **FPS Target** | 60 FPS lock | 60 FPS target (30 min) | N/A (Static render) |
| **Post-Processing** | Subtle Bloom (EffectComposer) | Disabled | Disabled |
| **DPR (Device Pixel Ratio)** | `Math.min(window.devicePixelRatio, 2)` | Fixed `1.0` | Fixed `1.0` |
