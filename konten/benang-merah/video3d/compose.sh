#!/bin/bash
# Gabung frame Blender + teks + musik -> MP4 9:16
cd "$(dirname "$0")"
OUT=${1:-video-diorama-benang-merah.mp4}
ffmpeg -y -loglevel error -framerate 24 -i frames/f%04d.png \
 -loop 1 -framerate 24 -t 15 -i overlay/cap1.png -loop 1 -framerate 24 -t 15 -i overlay/cap2.png \
 -loop 1 -framerate 24 -t 15 -i overlay/cap3.png -loop 1 -framerate 24 -t 15 -i overlay/end.png -i audio.wav \
 -filter_complex "\
[0:v]vignette=PI/5,noise=alls=4:allf=t,format=yuva420p[bg];\
[1:v]format=rgba,fade=in:st=0.5:d=0.6:alpha=1,fade=out:st=3.2:d=0.5:alpha=1[c1];\
[2:v]format=rgba,fade=in:st=4.0:d=0.6:alpha=1,fade=out:st=7.4:d=0.5:alpha=1[c2];\
[3:v]format=rgba,fade=in:st=8.4:d=0.6:alpha=1,fade=out:st=11.8:d=0.5:alpha=1[c3];\
[4:v]format=rgba,fade=in:st=12.5:d=0.8:alpha=1[c4];\
[bg][c1]overlay[v1];[v1][c2]overlay[v2];[v2][c3]overlay[v3];[v3][c4]overlay,format=yuv420p[v]" \
 -map "[v]" -map 5:a -c:v libx264 -crf 18 -preset slow -c:a aac -b:a 192k -t 15 -movflags +faststart "$OUT"
echo "selesai: $OUT"
