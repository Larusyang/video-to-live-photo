# How to Convert GIF to Live Photo on iPhone

A GIF can be converted into Live Photo-ready assets by turning the animation into a short `.mov` file and generating a still image cover.

For a no-code online converter, use:

<https://livephoto.online/gif-to-live-photo>

## Convert GIF with the CLI

```bash
video-to-live-photo ./animation.gif --duration 2 --output ./gif-livephoto
```

The result includes:

```txt
cover.jpg
motion.mov
livephoto-manifest.json
SAVE_TO_IPHONE.md
```

## Recommended settings for GIFs

GIFs often have low frame rates and limited colors. For cleaner iPhone Live Photo results:

- use a short GIF, ideally 1 to 3 seconds
- use a vertical source if the goal is Live Wallpaper
- use `--fit contain` if you do not want cropping
- use `--fit cover` if you want a full-screen wallpaper

Example:

```bash
video-to-live-photo ./cat.gif --duration 2 --fit contain --output ./cat-livephoto
```

## Why GIF to Live Photo needs conversion

An iPhone Live Photo is not the same as a GIF. A GIF is an animated image file. A Live Photo is a still photo paired with a short motion video.

That means a GIF to Live Photo workflow usually needs three steps:

1. Convert GIF frames into a motion video.
2. Generate a still image cover.
3. Save the pair as a Live Photo on iOS.

## Online GIF to Live Photo converter

For non-technical users, try:

<https://livephoto.online/gif-to-live-photo>
