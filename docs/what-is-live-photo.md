# What is a Live Photo?

A **Live Photo** is an iOS photo format that combines a still image with a short motion clip. On iPhone, a Live Photo looks like a normal photo, but it can animate when pressed or previewed.

For people building a **Video to Live Photo** or **GIF to Live Photo** workflow, the key idea is simple:

```txt
Live Photo = still image + short motion video + pairing metadata
```

## Why normal videos are not Live Photos

An MP4, MOV, or GIF is not automatically a Live Photo. iOS expects a still image and a motion asset to be paired correctly. This is why many users can save a video to Photos but cannot set it as a Live Photo wallpaper.

This repository helps generate the first two parts:

- a cover image
- a short motion video

The final iOS saving step may need an iOS Shortcut, a native iOS app, or an online converter such as:

<https://livephoto.online/video-to-live-photo>

## Common Live Photo use cases

- Turn a video into a Live Photo
- Turn a GIF into a Live Photo
- Create an iPhone Live Wallpaper
- Convert a short animation into a Live Photo
- Prepare Live Photo assets for an iOS app

## Recommended motion length

Most Live Photo-style results work best when the motion is short, usually around 1 to 3 seconds. Longer videos are usually better as normal videos, not Live Photos.

## Related guides

- [How to Convert Video to Live Photo for iOS](video-to-live-photo.md)
- [How to Convert GIF to Live Photo on iPhone](gif-to-live-photo.md)
- [iOS Live Photo Format and Saving Guide](ios-live-photo-guide.md)
