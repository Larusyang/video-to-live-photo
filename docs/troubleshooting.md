# Troubleshooting iOS Live Photos

This guide covers common issues when converting **video to Live Photo** or **GIF to Live Photo**.

## Live Photo is not moving

Possible causes:

- only the still image was saved
- only the video was saved
- the still image and motion video were not paired
- the iOS saving workflow did not create a real Live Photo

Try the online converter:

<https://livephoto.online/video-to-live-photo>

## Video is cropped incorrectly

Use `--fit contain` to avoid cropping:

```bash
video-to-live-photo ./input.mp4 --fit contain --output ./out
```

Use `--fit cover` to fill the entire iPhone screen:

```bash
video-to-live-photo ./input.mp4 --fit cover --output ./out
```

## GIF looks blurry

GIF files are often low-resolution. Try:

- using a higher-resolution GIF
- converting from the original MP4 instead of the GIF
- using a shorter duration
- using vertical source media for Live Wallpaper

## Live Photo has no sound

This CLI exports a silent `.mov` by default because many Live Wallpaper-style workflows do not need audio. If audio support is important, modify the FFmpeg command in `packages/core/src/index.js` and test carefully on iOS.

## FFmpeg is not found

Install FFmpeg and confirm it is available:

```bash
ffmpeg -version
ffprobe -version
```

## Output is too large

Try a shorter duration or lower resolution:

```bash
video-to-live-photo ./input.mp4 --duration 2 --width 720 --height 1280 --output ./small
```

## iPhone saves it as a normal video

This means the final iOS import step did not create a real Live Photo pair. The CLI output is only the still image and motion video. Use an iOS Shortcut, native app, or the online converter to complete the Live Photo workflow.
