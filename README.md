# Momikucha Forest

Drift from a river to a moonlit forest and into morning. Bump into leaves, light, and little creatures to tumble and transform. Your encounters become a diary at the end of the run.

自然に流され、葉や光にぶつかるたびに姿が変わる、約75秒のゲームです。

![Gameplay showing the forest drift and a transformation](media/demo.gif)

## Play

From this folder, run `python3 -m http.server 8000 --bind 127.0.0.1` and open `http://127.0.0.1:8000/` in a modern browser. The game interface is in Japanese.

- Select はじめる (Start). Use the arrow keys or on-screen arrows to steer toward passing objects.
- Hold Space or 深呼吸 (Breathe) to pause the drift and take a closer look while the meter lasts. Release to move again.
- After five areas and about 75 seconds of active play, read your diary. Select もう一度、運ばれる (Drift Again) for another run.

## Implementation

A Canvas 2D game in plain JavaScript. A `requestAnimationFrame` loop handles sprite motion, collisions, temporary forms, and area transitions. The diary is assembled from the run's encounters. The release uses newly synthesized ambience and a transformation chime.

## License

Code is MIT licensed. See [LICENSE](LICENSE). The backgrounds, observation art, and sprites were made from AI-generated illustrations. Artwork, image assets, audio, and the gameplay GIF are All rights reserved. Project author is `kenshin9345q`.
