# Engineering signal header video

`engineering-signal.mp4` is an original abstract circuit-board animation created for Codeaxes on 23 December 2026. It has no third-party footage, brand marks, audio, or client project imagery.

The 10-second seamless loop is 1280×720, 20 fps, H.264/yuv420p, approximately 83 kB, with MP4 metadata at the start for progressive playback. The source drawing and offline render recipe are in `scripts/assets/engineering-signal-scene.mjs` and `scripts/assets/render-engineering-video.mjs`.

The matching still frame is `src/assets/technology-hero/engineering-signal.webp`. Astro generates responsive poster images. The optional video downloads after the page has loaded and an idle slot is available. Reduced-motion and data-saving visitors see the still image unless they choose Play. A visible pause control is available, and offscreen or background-tab video pauses.

To regenerate, provide Playwright and Chromium through `PLAYWRIGHT_MODULE` and `CHROMIUM_PATH`, then run `node scripts/assets/render-engineering-video.mjs`. FFmpeg with libx264 is required only for this offline asset build.
