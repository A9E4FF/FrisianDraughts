# Publishing the explorers on GitHub Pages

The built pages are hosted from the `gh-pages` branch under `/endgames/`:
https://a9e4ff.github.io/FrisianDraughts/endgames/

To update after rebuilding a page (make_page.sh here, or frisian/endgame/page/make_page.sh):

    python3 split_for_pages.py malay_kings_endgames.html  <gh-pages checkout>/endgames/malay
    python3 split_for_pages.py frisian_2v1_endgames.html  <gh-pages checkout>/endgames/frisian

then commit and push `gh-pages`. The script moves every large embedded table into
`data/*.js` (each well under GitHub's 100 MB file limit) and loads them with plain
script tags before the page script, so the page itself is unchanged. Delete stale
`data/*.js` files first if a table is renamed.
