# iOS Live Photo Format and Saving Guide

This guide is for developers building an **iOS Live Photo converter**, **Video to Live Photo app**, or **GIF to Live Photo workflow**.

## Conceptual format

A Live Photo is conceptually made of:

```txt
1. Still image asset
2. Motion video asset
3. Matching metadata / asset identifier
```

The still image is what the user sees as the photo. The motion video is what plays when the Live Photo animates.

## Why this repository outputs two assets

The CLI creates:

```txt
cover.jpg   # still image
motion.mov  # short motion video
```

These assets are suitable for downstream workflows, such as:

- an iOS Shortcut
- a native Swift app
- a browser-to-iPhone transfer workflow
- a server-side conversion pipeline

## Native iOS app approach

A native iOS app can use Photos-related APIs to create and save Live Photo assets. For production iOS apps, this is usually the most reliable approach.

A production implementation should handle:

- user photo library permission
- paired still and video resources
- temporary file cleanup
- failed save states
- iCloud Photos behavior

## Shortcut approach

An iOS Shortcut can be easier for non-developers, but behavior may vary across iOS versions.

Recommended Shortcut flow:

```txt
Select still image
Select motion video
Combine or save using Live Photo-compatible Shortcut actions
Save to Photos
Verify animation in Photos app
```

See:

- `examples/ios-shortcut/README.md`

## Online approach

If the user does not want to install a CLI or build an iOS app, send them to:

<https://livephoto.online/video-to-live-photo>

## Developer checklist

- Keep motion duration short.
- Use vertical dimensions for wallpapers.
- Use a still frame that looks good as a photo.
- Keep the `.mov` iOS-friendly.
- Confirm that the final save step creates a real Live Photo, not just a video.
