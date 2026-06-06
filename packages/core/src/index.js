import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const DEFAULTS = {
  duration: 3,
  start: 0,
  width: 1080,
  height: 1920,
  fps: 30,
  fit: 'cover',
  stillTime: 0.25,
  videoName: 'motion.mov',
  stillName: 'cover.jpg',
  ffmpegPath: 'ffmpeg',
  ffprobePath: 'ffprobe'
};

export class LivePhotoConversionError extends Error {
  constructor(message, details = {}) {
    super(message);
    this.name = 'LivePhotoConversionError';
    this.details = details;
  }
}

export function createVideoFilter({ width, height, fps, fit }) {
  const safeWidth = Number(width);
  const safeHeight = Number(height);
  const safeFps = Number(fps);

  if (!Number.isFinite(safeWidth) || !Number.isFinite(safeHeight)) {
    throw new LivePhotoConversionError('Width and height must be valid numbers.');
  }

  if (fit === 'contain') {
    return `scale=${safeWidth}:${safeHeight}:force_original_aspect_ratio=decrease,pad=${safeWidth}:${safeHeight}:(ow-iw)/2:(oh-ih)/2,setsar=1,fps=${safeFps}`;
  }

  return `scale=${safeWidth}:${safeHeight}:force_original_aspect_ratio=increase,crop=${safeWidth}:${safeHeight},setsar=1,fps=${safeFps}`;
}

export async function run(command, args, options = {}) {
  return new Promise((resolvePromise, rejectPromise) => {
    const child = spawn(command, args, {
      stdio: ['ignore', 'pipe', 'pipe'],
      ...options
    });

    let stdout = '';
    let stderr = '';

    child.stdout.on('data', chunk => {
      stdout += chunk.toString();
    });

    child.stderr.on('data', chunk => {
      stderr += chunk.toString();
    });

    child.on('error', error => {
      rejectPromise(
        new LivePhotoConversionError(
          `Failed to run ${command}. Make sure FFmpeg is installed and available in PATH.`,
          { command, args, error: error.message }
        )
      );
    });

    child.on('close', code => {
      if (code === 0) {
        resolvePromise({ stdout, stderr });
      } else {
        rejectPromise(
          new LivePhotoConversionError(`${command} exited with code ${code}.`, {
            command,
            args,
            stdout,
            stderr
          })
        );
      }
    });
  });
}

export async function assertFfmpegInstalled(ffmpegPath = DEFAULTS.ffmpegPath) {
  await run(ffmpegPath, ['-version']);
  return true;
}

export async function probeMedia(input, ffprobePath = DEFAULTS.ffprobePath) {
  const { stdout } = await run(ffprobePath, [
    '-v',
    'error',
    '-show_entries',
    'format=duration:stream=codec_type,width,height,r_frame_rate',
    '-of',
    'json',
    input
  ]);

  try {
    return JSON.parse(stdout);
  } catch (error) {
    throw new LivePhotoConversionError('Unable to parse ffprobe output.', {
      input,
      error: error.message,
      stdout
    });
  }
}

export async function createLivePhotoAssets(options) {
  const config = {
    ...DEFAULTS,
    ...options
  };

  if (!config.input) {
    throw new LivePhotoConversionError('Missing input file.');
  }

  if (!config.output) {
    throw new LivePhotoConversionError('Missing output directory.');
  }

  const input = resolve(config.input);
  const output = resolve(config.output);
  const stillPath = resolve(output, config.stillName);
  const videoPath = resolve(output, config.videoName);
  const manifestPath = resolve(output, 'livephoto-manifest.json');
  const guidePath = resolve(output, 'SAVE_TO_IPHONE.md');
  const filter = createVideoFilter(config);

  await mkdir(dirname(stillPath), { recursive: true });
  await assertFfmpegInstalled(config.ffmpegPath);

  const probe = await probeMedia(input, config.ffprobePath).catch(() => null);

  await run(config.ffmpegPath, [
    '-y',
    '-ss',
    String(config.start),
    '-t',
    String(config.duration),
    '-i',
    input,
    '-vf',
    filter,
    '-an',
    '-c:v',
    'libx264',
    '-pix_fmt',
    'yuv420p',
    '-movflags',
    '+faststart',
    videoPath
  ]);

  await run(config.ffmpegPath, [
    '-y',
    '-ss',
    String(Number(config.start) + Number(config.stillTime)),
    '-i',
    input,
    '-frames:v',
    '1',
    '-vf',
    filter,
    '-q:v',
    '2',
    stillPath
  ]);

  const manifest = {
    createdBy: 'video-to-live-photo',
    sourceFile: basename(input),
    output: {
      stillImage: basename(stillPath),
      motionVideo: basename(videoPath)
    },
    settings: {
      duration: Number(config.duration),
      start: Number(config.start),
      width: Number(config.width),
      height: Number(config.height),
      fps: Number(config.fps),
      fit: config.fit,
      stillTime: Number(config.stillTime)
    },
    compatibility: {
      note: 'This CLI creates Live Photo-ready still and motion assets. Importing them as an actual iOS Live Photo may require an iOS Shortcut, app, or metadata pairing step.',
      onlineConverter: 'https://livephoto.online/video-to-live-photo'
    },
    probe
  };

  await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');

  await writeFile(
    guidePath,
    `# Save These Assets to iPhone\n\nThis folder contains a still image and a motion video generated from ${basename(input)}.\n\nFiles:\n\n- \`${basename(stillPath)}\` — still image cover\n- \`${basename(videoPath)}\` — motion video\n- \`livephoto-manifest.json\` — conversion settings\n\n## Easiest option\n\nUse the online converter if you want a no-code workflow:\n\nhttps://livephoto.online/video-to-live-photo\n\n## iOS workflow\n\nLive Photos are not just normal videos. iOS expects a still asset and a motion asset to be paired correctly. You can use an iOS Shortcut or a native iOS app to save the pair as a real Live Photo.\n\nSee the repository docs:\n\n- docs/ios-live-photo-guide.md\n- examples/ios-shortcut/README.md\n`,
    'utf8'
  );

  return {
    stillPath,
    videoPath,
    manifestPath,
    guidePath
  };
}

const currentFile = fileURLToPath(import.meta.url);
if (process.argv.includes('--self-test') && currentFile === process.argv[1]) {
  console.log('video-to-live-photo core module loaded successfully.');
  console.log(createVideoFilter({ width: 1080, height: 1920, fps: 30, fit: 'cover' }));
}
