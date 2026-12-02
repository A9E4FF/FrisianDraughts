import * as sass from 'sass';
import fs from 'fs';
fs.mkdirSync('/tmp/portplay/site/css', { recursive: true });
const r = sass.compile('/tmp/lidraughts/ui/round/css/build/zz_play.light.scss', { loadPaths: ['/tmp/lidraughts/ui', '/tmp/portplay/node_modules'], style: 'expanded', quietDeps: true, logger: sass.Logger.silent });
fs.writeFileSync('/tmp/portplay/site/css/lidraughts.play.css', r.css);
console.log('css', r.css.length);
