#!/bin/sh
# 3v1 (with 1v1 and 2v1) for 18x18 .. 26x26, one after the other; resumable (tables and checkpoints are kept)
D=/home/user/kvs1_runs
for n in 18 20 22 24 26; do
  if grep -q "done in" $D/kvs1_$n.txt 2>/dev/null; then continue; fi
  KVS1_DUMP=$D/sample_$n.txt KVS1_SAMPLE=20000 $D/kvs1 $n $D 2>>$D/log_$n.txt
  rm -f $D/kvs1_${n}_m3.bin   # keep disk use down; stats and examples are written
done
echo all-done >> $D/status.txt
