# How to Convert Video to Live Photo for iOS

This guide explains how to convert a video into **Live Photo-ready assets** for iPhone and iOS workflows.

For a no-code online converter, use:

<https://livephoto.online/video-to-live-photo>

## What you need

- A source video, usually `.mp4` or `.mov`
- FFmpeg installed locally
- This repository's CLI
- An iOS saving method, such as a Shortcut or native app

## Quick conversion

```bash
video-to-live-photo ./input.mp4 --output ./livephoto-output
```

The output folder contains:

```txt
cover.jpg
motion.mov
livephoto-manifest.json
SAVE_TO_IPHONE.md
```

## Choose the best video segment

Live Photos are short. Use `--start` and `--duration` to select the best moment:

```bash
video-to-live-photo ./input.mp4 --start 2.5 --duration 3 --output ./out
```

## Crop for iPhone wallpaper

For a vertical iPhone wallpaper-style Live Photo:

```bash
video-to-live-photo ./input.mp4 --width 1080 --height 1920 --fit cover --output ./wallpaper
```

For newer iPhone-style dimensions:

```bash
video-to-live-photo ./input.mp4 --width 1170 --height 2532 --fit cover --output ./iphone-wallpaper
```

## Cover vs contain

Use `cover` when you want the output to fill the screen:

```bash
video-to-live-photo ./input.mp4 --fit cover
```

Use `contain` when you want to keep the full frame and accept padding:

```bash
video-to-live-photo ./input.mp4 --fit contain
```

## Save to iPhone

A video file alone is not a Live Photo. To save it as a real iOS Live Photo, you need to pair the still image and motion video.

Options:

1. Use an iOS Shortcut workflow.
2. Use a native iOS app that writes Live Photo assets to Photos.
3. Use the browser-based converter at <https://livephoto.online/video-to-live-photo>.

## Troubleshooting

If the result does not animate on iPhone, check:

- the video is too long
- the still and video are not paired correctly
- the iOS saving step only saved a normal video
- the output dimensions do not match your intended wallpaper ratio

See [Troubleshooting iOS Live Photos](troubleshooting.md).
