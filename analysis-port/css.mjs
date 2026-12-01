import * as sass from 'sass';
import fs from 'fs';
const out = {};
for (const name of ['zz_port.light']) {
  const src = '/tmp/lidraughts/ui/analyse/css/build/zz_port.light.scss'; /* copy of lidraughts.analyse.scss */
  const r = sass.compile(src, { loadPaths: ['/tmp/lidraughts/ui', '/tmp/port/node_modules'], style: 'expanded', quietDeps: true, logger: sass.Logger.silent });
  fs.writeFileSync('/tmp/port/site/css/lidraughts.analyse.css', r.css);
  console.log(name, r.css.length);
}
