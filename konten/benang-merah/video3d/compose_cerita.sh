#!/bin/bash
# Gabung frame "Seutas Benang di Hari Hujan" + judul + penutup + audio -> MP4 9:16 (20 dtk)
cd "$(dirname "$0")"
OUT=${1:-video-seutas-benang-hari-hujan.mp4}
[ -f audio-cerita.wav ] || python3 audio_cerita.py audio-cerita.wav
ffmpeg -y -loglevel error -framerate 24 -i frames-cerita/f%04d.png \
  -loop 1 -framerate 24 -t 20 -i overlay-cerita/judul.png \
  -loop 1 -framerate 24 -t 20 -i overlay-cerita/penutup.png \
  -i audio-cerita.wav -filter_complex "\
[0:v]noise=alls=3:allf=t,format=yuva420p[v0];\
[1:v]format=rgba,fade=in:st=0.3:d=0.5:alpha=1,fade=out:st=2.4:d=0.5:alpha=1[j];\
[2:v]format=rgba,fade=in:st=17.6:d=0.7:alpha=1[p];\
[v0][j]overlay[v1];[v1][p]overlay,format=yuv420p[v]" \
  -map "[v]" -map 3:a -c:v libx264 -crf 18 -preset slow -c:a aac -b:a 192k -t 20 -movflags +faststart "$OUT"
echo "selesai: $OUT"
