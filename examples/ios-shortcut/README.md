# iOS Shortcut Example

This folder describes a possible iOS Shortcut workflow for saving generated assets as a Live Photo.

## Goal

Input:

```txt
cover.jpg
motion.mov
```

Output:

```txt
A saved item in iOS Photos that behaves like a Live Photo
```

## Suggested Shortcut flow

```txt
1. Ask for still image file
2. Ask for motion video file
3. Validate that both files exist
4. Pair or process the files using available Live Photo-compatible Shortcut actions
5. Save to Photos
6. Open Photos so the user can verify the result
```

## Important limitation

Shortcut actions and iOS behavior may vary by iOS version. For a production app, use a native iOS implementation with Photos APIs.

## No-code option

Use the online converter:

<https://livephoto.online/video-to-live-photo>
