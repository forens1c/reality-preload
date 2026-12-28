# REALITY // PRELOAD — Deluxe

[Open the cracktro](https://forens1c.github.io/reality-preload/) · Cracked by fotens1c & Cursor.

A browser-native C64 tribute: Turbo Loader, drawn pixels on a 16-color palette, border sprites, mirrored DYCP scrolltext, a three-layer starfield, bass-driven rasterbars, and an original PAL chip tune, *Reality Transmission / PAL Cut*. This is a fictional cracktro, not a C64 binary or console emulator.

Space or LOAD boots the disk. After the patch message, toggle Money Hack, God Mode and Noclip in the trainer or in the fictional console (~). Sound and picture motion are individually switchable. Touch devices can use the on-screen controls.

## PAL audio

125 BPM; 50 tracker ticks/s, six ticks per sixteenth, in A minor. Three synthesized voices (bass, lead, and a time-shared arpeggio/percussion channel), with no samples or libraries. The 4-bar intro plays once; main theme (8 bars), variation (8 bars) and break (4 bars) form the 38.4-second loop. The first pass is 46.08 seconds.

`window.realitySID.play()`, `pause()`, and `stop()` start/resume, freeze, and reset playback respectively. Call play from a user gesture. The player dispatches `reality:beat` on `document` and `beat` on `window.realitySID.events` with `detail: { time, beat, bar, bpm }` (`time` uses the Web Audio clock; beat is zero-based, bar one-based). The raster effect uses the player's beat envelope.

PAL Cut 2 adds latency-aware beat dispatch, a 1.5-second background queue, fade-out on pause/stop, and snare fills in bars 12 and 20. Background playback can still be suspended by the operating system.
