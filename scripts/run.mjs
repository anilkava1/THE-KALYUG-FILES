// Small wrapper around the Remotion CLI.
//   node scripts/run.mjs render [--scale=0.5]      -> out/documentary.mp4
//   node scripts/run.mjs scene <n> [flags]         -> out/scene-<n>.mp4   (1-based)
//   node scripts/run.mjs preview <n> [frame]       -> out/scene-<n>.png   (still, default frame 45)
import {spawnSync} from 'node:child_process';
import {mkdirSync, writeFileSync} from 'node:fs';

const [, , cmd, ...rest] = process.argv;
mkdirSync('out', {recursive: true});
mkdirSync('tmp', {recursive: true});

const win = process.platform === 'win32';
const run = (cmdline, args) => {
  const r = spawnSync(cmdline, args, {stdio: 'inherit', shell: win});
  if (r.status !== 0) process.exit(r.status ?? 1);
};
const remotion = (args) => run(win ? 'npx.cmd' : 'npx', ['remotion', ...args]);
const validate = () => run('node', ['scripts/validate.mjs']);

if (cmd === 'render') {
  validate();
  remotion(['render', 'src/index.ts', 'DocuVideo', 'out/documentary.mp4', ...rest]);
} else if (cmd === 'scene' || cmd === 'preview') {
  const n = parseInt(rest[0], 10);
  if (!n || n < 1) {
    console.error(`usage: npm run ${cmd === 'scene' ? 'render:scene' : 'preview'} -- <scene number starting at 1>`);
    process.exit(1);
  }
  validate();
  writeFileSync('tmp/props.json', JSON.stringify({sceneIndex: n - 1}));
  if (cmd === 'scene') {
    remotion(['render', 'src/index.ts', 'ScenePreview', `out/scene-${n}.mp4`, '--props=tmp/props.json', ...rest.slice(1)]);
  } else {
    const frame = rest[1] ?? '45';
    remotion(['still', 'src/index.ts', 'ScenePreview', `out/scene-${n}.png`, '--props=tmp/props.json', `--frame=${frame}`]);
  }
} else {
  console.error('commands: render | scene <n> | preview <n> [frame]');
  process.exit(1);
}
