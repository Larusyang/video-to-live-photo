# Video to Live Photo

[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Node.js 18+](https://img.shields.io/badge/node-%3E%3D18-brightgreen.svg)](package.json)
[![Made for iOS Live Photos](https://img.shields.io/badge/iOS-Live%20Photo-black.svg)](https://livephoto.online)

**Open-source Video to Live Photo and GIF to Live Photo converter for iOS.**  
Create iPhone-ready Live Photo assets from **MP4**, **MOV**, and **GIF** files using FFmpeg.

> Need a no-code browser tool? Try the online **Video to Live Photo Converter**:  
> <https://livephoto.online/video-to-live-photo>

## What this project does

This repository helps developers and creators generate the core assets required for an iOS Live Photo workflow:

- a still image cover, such as `cover.jpg`
- a motion video, such as `motion.mov`
- a conversion manifest with crop, duration, and source metadata
- a save guide for iPhone / iOS Shortcut workflows

It is designed for people searching for:

- **video to live photo**
- **GIF to Live Photo**
- **iOS Live Photo converter**
- **iPhone Live Photo maker**
- **Live Photo wallpaper converter**
- **open-source Live Photo converter**

## Important note about real iOS Live Photos

A real iOS Live Photo is more than a normal video. It is a paired still image and motion video with metadata that lets iOS Photos recognize the pair as one Live Photo.

This CLI creates clean, cropped, iPhone-ready still and motion assets. To save the result as an actual Live Photo on iPhone, you may need one of these options:

1. an iOS Shortcut that pairs the still image and video
2. a native iOS app using Photos APIs
3. the online workflow at <https://livephoto.online/video-to-live-photo>

The goal of this repository is to provide a transparent, open-source foundation for **Video to Live Photo** and **GIF to Live Photo** workflows.

## Features

- Convert **MP4 to Live Photo-ready assets**
- Convert **MOV to Live Photo-ready assets**
- Convert **GIF to Live Photo-ready assets**
- Trim video to a short Live Photo-style motion clip
- Crop or contain media for iPhone wallpaper sizes
- Generate a still image cover from the video or GIF
- Export an iOS-friendly `.mov` file
- Run locally with FFmpeg
- Provide docs for iOS Live Photo saving workflows
- Include a lightweight GitHub Pages demo page

## Quick start

### 1. Install FFmpeg

This project uses FFmpeg under the hood.

macOS:

```bash
brew install ffmpeg
```

Ubuntu / Debian:

```bash
sudo apt update
sudo apt install ffmpeg
```

Windows:

Install FFmpeg and make sure `ffmpeg` and `ffprobe` are available in your terminal PATH.

### 2. Run the CLI

```bash
npx video-to-live-photo ./input.mp4 --output ./livephoto-output
```

Or clone this repository:

```bash
git clone https://github.com/livephoto-online/video-to-live-photo.git
cd video-to-live-photo
npm install
npm run cli -- ./input.mp4 --output ./livephoto-output
```

### 3. Output files

```txt
livephoto-output/
├── cover.jpg
├── motion.mov
├── livephoto-manifest.json
└── SAVE_TO_IPHONE.md
```

## CLI examples

Convert a video to Live Photo-ready assets:

```bash
video-to-live-photo ./video.mp4 --output ./out
```

Convert a GIF to Live Photo-ready assets:

```bash
video-to-live-photo ./animation.gif --duration 2 --output ./gif-livephoto
```

Crop for iPhone wallpaper:

```bash
video-to-live-photo ./clip.mov --width 1170 --height 2532 --fit cover --output ./iphone-wallpaper
```

Keep the whole frame with padding:

```bash
video-to-live-photo ./clip.mp4 --fit contain --output ./contained-livephoto
```

Choose the start time and duration:

```bash
video-to-live-photo ./long-video.mp4 --start 4.5 --duration 3 --output ./short-livephoto
```

## Programmatic usage

```js
import { createLivePhotoAssets } from '@livephoto-online/livephoto-core';

await createLivePhotoAssets({
  input: './input.mp4',
  output: './livephoto-output',
  duration: 3,
  width: 1080,
  height: 1920,
  fit: 'cover'
});
```

## Recommended iPhone sizes

| Use case | Width | Height | Ratio |
|---|---:|---:|---:|
| Standard vertical Live Photo | 1080 | 1920 | 9:16 |
| iPhone 15 / 16 style wallpaper | 1170 | 2532 | ~19.5:9 |
| Square social preview | 1080 | 1080 | 1:1 |

## Documentation

- [What is a Live Photo?](docs/what-is-live-photo.md)
- [How to Convert Video to Live Photo for iOS](docs/video-to-live-photo.md)
- [How to Convert GIF to Live Photo on iPhone](docs/gif-to-live-photo.md)
- [iOS Live Photo Format and Saving Guide](docs/ios-live-photo-guide.md)
- [Troubleshooting iOS Live Photos](docs/troubleshooting.md)

## Online converters

For non-technical users, use the browser-based tools:

- [Video to Live Photo Converter](https://livephoto.online/video-to-live-photo)
- [GIF to Live Photo Converter](https://livephoto.online/gif-to-live-photo)
- [Live Photo Converter](https://livephoto.online)

## Repository structure

```txt
video-to-live-photo/
├── packages/
│   ├── core/             # Core FFmpeg conversion logic
│   ├── cli/              # Command-line interface
│   └── web-demo/         # Static GitHub Pages demo / landing page
├── docs/                 # SEO-friendly technical guides
├── examples/             # Node, browser, and iOS Shortcut examples
├── README.md
├── LICENSE
└── package.json
```

## How it works

The CLI uses FFmpeg to:

1. read the source MP4, MOV, or GIF
2. trim the media to a short Live Photo-style duration
3. crop or pad the media to the selected iPhone size
4. export a silent H.264 `.mov` motion file
5. capture a still image frame as the Live Photo cover
6. write a manifest and iOS saving guide

## Limitations

This repository focuses on generating clean Live Photo-ready assets. It does not yet guarantee native iOS Photos pairing metadata by itself.

Planned improvements:

- HEIC still image output
- asset identifier metadata injection
- iOS Shortcut export helper
- browser-based FFmpeg demo
- native Swift example for saving `PHLivePhoto` assets

## Roadmap

- [x] Node.js CLI MVP
- [x] MP4 / MOV input support
- [x] GIF input support through FFmpeg
- [x] cover image + motion video output
- [x] iPhone crop presets
- [x] SEO-friendly documentation
- [ ] HEIC output option
- [ ] metadata pairing helper
- [ ] Swift / iOS sample app
- [ ] full browser demo with ffmpeg.wasm
- [ ] npm package release

## SEO notes for maintainers

This repository intentionally targets high-intent searches around:

- `video to live photo github`
- `open source live photo converter`
- `gif to live photo github`
- `ios live photo converter`
- `iphone live photo wallpaper converter`
- `how to convert video to live photo`

Recommended GitHub topics:

```txt
live-photo
livephoto
video-to-live-photo
gif-to-live-photo
ios-live-photo
iphone-live-photo
live-wallpaper
video-converter
gif-converter
ffmpeg
ffmpeg-wasm
ios-shortcuts
```

## Contributing

Pull requests are welcome. Good first issues include:

- adding iPhone size presets
- improving GIF conversion quality
- adding HEIC output
- adding a Swift example
- improving the iOS Shortcut guide
- testing with more iPhone models

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT License. See [LICENSE](LICENSE).

## Related project

This repository is maintained by [LivePhoto.Online](https://livephoto.online), a privacy-friendly browser tool for creating Live Photos from videos and GIFs.

If you just want to convert a file without installing anything, try:

<https://livephoto.online/video-to-live-photo>
