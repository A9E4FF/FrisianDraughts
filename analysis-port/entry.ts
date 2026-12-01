import $ from 'jquery';
(window as any).$ = $;
(window as any).jQuery = $;
// Plugins the analysis view calls (Lidraughts' jQuery extensions; no-ops here).
($ as any).fn.watchers = function () { return this; };
($ as any).fn.powerTip = function () { return this; };
($ as any).fn.typeahead = function () { return this; };
import { start } from 'analyse/main';
(window as any).lidraughtsAnalyse = { start };
