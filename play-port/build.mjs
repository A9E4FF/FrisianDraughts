import * as esbuild from 'esbuild';
import fs from 'fs';
const U = '/tmp/lidraughts/ui';
const MAIN = { round: 'main', common: 'common', tree: 'main', draughts: 'main', draughtsground: 'draughtsground', ceval: 'main', game: 'game', nvui: 'main', chat: 'main' };
const SRC = { round: 'round/src', common: 'common/src', tree: 'tree/src', draughts: 'draughts/src', draughtsground: 'draughtsground/src', ceval: 'ceval/src', game: 'game/src', nvui: 'nvui/src', chat: 'chat/src' };
function resolveFile(base) {
  for (const c of [base + '.ts', base + '.js', base + '/index.ts', base + '/index.js']) if (fs.existsSync(c)) return c;
  return null;
}
const plugin = {
  name: 'lidraughts-ui',
  setup(build) {
    build.onResolve({ filter: /^(common|tree|draughts|draughtsground|ceval|game|nvui|chat|analyse|round)(\/.*)?$/ }, args => {
      const m = args.path.match(/^([a-z]+)(\/.*)?$/);
      const pkg = m[1], sub = m[2];
      if (pkg === 'round') return { path: resolveFile(U + '/round/src/' + (sub ? sub.slice(1) : 'main')) };
      if (pkg === 'analyse') return { path: resolveFile(U + '/analyse/src/' + (sub ? sub.slice(1) : 'main')) };
      const base = U + '/' + SRC[pkg] + (sub ? sub : '/' + MAIN[pkg]);
      const f = resolveFile(base);
      if (!f) return { errors: [{ text: 'cannot resolve ' + args.path }] };
      return { path: f };
    });
    build.onResolve({ filter: /^snabbdom/ }, args => ({ path: require_resolve(args.path) }));
    // not needed by analysis: stub out the heavy lidraughts-only modules
    build.onResolve({ filter: /^(\.\.\/)*(game\/view|nvui\/)/ }, () => null);
  },
};
import { createRequire } from 'module';
const require_ = createRequire(import.meta.url);
function require_resolve(p) { return require_.resolve(p); }
const r = await esbuild.build({
  entryPoints: ['/tmp/portplay/entry.ts'], bundle: true, outfile: '/tmp/portplay/out/play.js',
  format: 'iife', target: 'es2017', logLevel: 'error', plugins: [plugin],
  nodePaths: ['/tmp/portplay/node_modules'], loader: { '.ts': 'ts', '.js': 'js' },
}).catch(e => { console.log('BUILD ERRORS:\n' + e.errors.slice(0, 25).map(x => x.text + ' @ ' + (x.location && x.location.file + ':' + x.location.line)).join('\n')); process.exit(1); });
console.log('built', fs.statSync('/tmp/portplay/out/play.js').size);
