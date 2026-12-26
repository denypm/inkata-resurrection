#!/bin/bash
# Render kedua video secara berurutan; aman dilanjutkan (frame yang sudah ada dilewati).
cd "$(dirname "$0")"
LOG=${LOG:-render_all.log}
echo "mulai $(date)" >> "$LOG"
blender -b -P scene.py -- render >> "$LOG.diorama" 2>&1
echo "diorama selesai $(date) $(ls frames | wc -l) frame" >> "$LOG"
blender -b -P cafe.py -- render >> "$LOG.kafe" 2>&1
echo "kafe selesai $(date) $(ls frames-kafe | wc -l) frame" >> "$LOG"
