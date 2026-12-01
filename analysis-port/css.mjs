import * as sass from 'sass';
import fs from 'fs';
const out = {};
for (const name of ['analyse.free.light', 'analyse.free.dark']) {
  const src = '/tmp/lidraughts/ui/analyse/css/build/' + name + '.scss';
  const r = sass.compile(src, { loadPaths: ['/tmp/lidraughts/ui', '/tmp/port/node_modules'], style: 'expanded', quietDeps: true, logger: sass.Logger.silent });
  fs.writeFileSync('/tmp/port/site/' + name + '.css', r.css);
  console.log(name, r.css.length);
}
