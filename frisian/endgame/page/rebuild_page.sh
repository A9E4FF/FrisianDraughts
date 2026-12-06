#!/bin/sh
# rebuild the page with the current big-board statistics (tables for 14/16 come from the earlier build dir)
set -e
P=/home/user/frisiandraughts/frisian/endgame/page; T=/tmp/k2v1_page; D=/home/user/kvs1_runs
python3 -I $P/k3big.py $T/k3big.json $D/k14.txt $D/k16.txt $D/kvs1_*.txt
python3 -I $P/build_page.py /mnt/project-files/frisian_endgames/frisian_2v1_endgames.html 10=$T/v10.bin 12=$T/v12.bin 14=$T/v14.bin 16=$T/v16.bin t3_14=$T/v3_14.bin.gz t3_16=$T/v3_16.bin.gz k3info_14=$T/k3info_14.json k3info_16=$T/k3info_16.json k3big=$T/k3big.json
