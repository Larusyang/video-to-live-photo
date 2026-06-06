# Node CLI Example

This example shows how to convert a video or GIF into Live Photo-ready assets.

## Convert MP4

```bash
npm run cli -- ./examples/node-cli/sample.mp4 --output ./examples/node-cli/out
```

## Convert GIF

```bash
npm run cli -- ./examples/node-cli/sample.gif --duration 2 --output ./examples/node-cli/gif-out
```

## Expected output

```txt
out/
├── cover.jpg
├── motion.mov
├── livephoto-manifest.json
└── SAVE_TO_IPHONE.md
```

## Online version

If you do not want to install FFmpeg or run a CLI, use:

<https://livephoto.online/video-to-live-photo>
