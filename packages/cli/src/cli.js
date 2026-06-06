import { createLivePhotoAssets } from '@livephoto-online/livephoto-core';

const HELP = `
video-to-live-photo

Convert MP4, MOV, or GIF files into iOS Live Photo-ready still and motion assets.

Usage:
  video-to-live-photo <input> --output <dir> [options]

Options:
  -o, --output <dir>       Output directory. Default: ./livephoto-output
  --duration <seconds>     Motion duration. Default: 3
  --start <seconds>        Start time in the source file. Default: 0
  --width <px>             Output width. Default: 1080
  --height <px>            Output height. Default: 1920
  --fps <number>           Output FPS. Default: 30
  --fit <cover|contain>    Crop or contain source media. Default: cover
  --still-time <seconds>   Timestamp for the still image. Default: 0.25
  --help                   Show this help message

Examples:
  video-to-live-photo ./input.mp4 --output ./out
  video-to-live-photo ./cat.gif --duration 2 --fit contain --output ./cat-livephoto
  video-to-live-photo ./video.mov --start 1.5 --duration 3 --width 1170 --height 2532

Online no-code converter:
  https://livephoto.online/video-to-live-photo
`;

function readValue(args, index, flag) {
  const value = args[index + 1];
  if (!value || value.startsWith('-')) {
    throw new Error(`Missing value for ${flag}`);
  }
  return value;
}

export function parseArgs(args) {
  const options = {
    output: './livephoto-output'
  };

  const positional = [];

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];

    if (arg === '--help' || arg === '-h') {
      options.help = true;
      continue;
    }

    if (arg === '--output' || arg === '-o') {
      options.output = readValue(args, i, arg);
      i += 1;
      continue;
    }

    if (arg === '--duration') {
      options.duration = Number(readValue(args, i, arg));
      i += 1;
      continue;
    }

    if (arg === '--start') {
      options.start = Number(readValue(args, i, arg));
      i += 1;
      continue;
    }

    if (arg === '--width') {
      options.width = Number(readValue(args, i, arg));
      i += 1;
      continue;
    }

    if (arg === '--height') {
      options.height = Number(readValue(args, i, arg));
      i += 1;
      continue;
    }

    if (arg === '--fps') {
      options.fps = Number(readValue(args, i, arg));
      i += 1;
      continue;
    }

    if (arg === '--fit') {
      options.fit = readValue(args, i, arg);
      i += 1;
      continue;
    }

    if (arg === '--still-time') {
      options.stillTime = Number(readValue(args, i, arg));
      i += 1;
      continue;
    }

    if (arg.startsWith('-')) {
      throw new Error(`Unknown option: ${arg}`);
    }

    positional.push(arg);
  }

  if (positional.length > 0) {
    options.input = positional[0];
  }

  return options;
}

export async function runCli(args) {
  try {
    const options = parseArgs(args);

    if (options.help) {
      console.log(HELP);
      return;
    }

    if (!options.input) {
      console.error(HELP);
      process.exitCode = 1;
      return;
    }

    if (options.fit && !['cover', 'contain'].includes(options.fit)) {
      throw new Error('--fit must be either "cover" or "contain".');
    }

    console.log('Creating Live Photo-ready assets...');
    const result = await createLivePhotoAssets(options);

    console.log('\nDone!');
    console.log(`Still image:  ${result.stillPath}`);
    console.log(`Motion video: ${result.videoPath}`);
    console.log(`Manifest:     ${result.manifestPath}`);
    console.log('\nNeed a no-code browser converter?');
    console.log('https://livephoto.online/video-to-live-photo');
  } catch (error) {
    console.error(`\nError: ${error.message}`);

    if (error.details?.stderr) {
      console.error('\nFFmpeg output:');
      console.error(error.details.stderr);
    }

    process.exitCode = 1;
  }
}
