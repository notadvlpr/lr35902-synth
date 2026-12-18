# LR35902 Synth (soon to be renamed to SynthBoy)

A **6-Voice Hybrid Synthesizer** pairing a **Game Boy LR35902 sound chip** with a **ZDF diode-ladder filter** and **Juno-60/106 modulation & stereo BBD chorus**, built in [Cmajor](https://cmajor.dev/).

Part of a retro console series aimed at building tools for an *alternative 90s rave* sound, **LR35902 Synth** pairs gritty 8x-oversampled handheld APU channels with a resonant diode-ladder filter (303 topology) chosen as a middle ground between a heavy ladder filter and a lighter Juno filter—finished with classic stereo BBD chorus and a faithful DMG-inspired handheld UI. Generated with **Gemini 4 Hydrogen**.

## Features

* **LR35902 Sound Core (8x Oversampled):**
  * **Dual Pulse Channels:** `12.5%`, `25%`, `50%`, and `75%` duty cycles, hardware pitch sweep on Osc 1 (`-3` to `3` shift, `1–7` pace), `±24 st` pitch offset on Osc 2, and toggleable **11-bit divider quantization**.
  * **Wave & Noise Channels:** 32-step, 4-bit wavetable channel (**Triangle**, **Ramp Saw**, **Hollow Organ**, **Sync Pulse**) with bit-shift volume (`Mute`, `100%`, `50%`, `25%`), plus a **15-bit White / 7-bit Metallic LFSR** noise generator with configurable divisor and shift.
  * **DAC Modeling:** 4-bit unsigned DAC to bipolar conversion with `~10 Hz` AC-coupled output droop.
* **ZDF Diode-Ladder Filter:** 8x-oversampled resonant low-pass filter (`40 Hz–14 kHz`) with selectable **18 dB/oct** or **24 dB/oct** slope, envelope modulation (`0–12 kHz`), and velocity-triggered **Accent**.
* **Juno-Style Modulation, HPF & Chorus:** Shared ADSR / Gate VCA, delayed global LFO (`0.1–20 Hz`, `0–3000 ms` delay) routable to pitch, filter, and pulse duty, static HPF (**Bass +6dB**, **Flat**, **240 Hz**, **520 Hz**), and a 2x-oversampled stereo BBD chorus (**Mode I**, **Mode II**, **I + II**) with Catmull-Rom interpolation and master saturation (`-36` to `+6 dB`).
* **Handheld DMG-Inspired UI:** Periwinkle console shell with an olive pixel-font LCD across 5 tabs (`PULSE`, `WAV/NS`, `303 FLT`, `ENV/LFO`, `JUNO FX`), two bank-switch buttons, pill tab buttons, side D-pad, mouse drag/wheel/double-click reset, and full keyboard navigation.

## How to Use

1. **Download Cmajor:** Install the Cmajor tools/plugin from [cmajor.dev](https://cmajor.dev/) (or the Cmajor extension in VS Code).
2. **Download the code:** Clone this repository or download and unzip the release files (keep `LR35902Synth.cmajorpatch`, `LR35902Synth.cmajor`, and `index.js` in the same folder).
3. **Load the patch:** Open `LR35902Synth.cmajorpatch` in Cmajor or load it as a virtual instrument inside the Cmajor plugin in your host/DAW.

## Known Limitations & Notes

* **Cmajor wrapper format:** Shipped as a raw Cmajor patch rather than a compiled native plugin binary, so standard VST3/CLAP host integration features depend on the Cmajor wrapper (including shared UI window/drag quirks).

## Roadmap & Contributing

* **Community contributions welcome:** If you have deep knowledge of the **Game Boy LR35902 APU** (or vintage console sound chips in general), PRs and accuracy improvements are very welcome across this whole retro series!
* Export and ship native **VST3** and **CLAP** builds in a future release.

## License

MIT