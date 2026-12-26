#!/bin/bash
# Gabung frame kafe + label lapisan + judul + musik -> MP4 9:16 (20 dtk)
cd "$(dirname "$0")"
OUT=${1:-video-kafe-utas-sulam.mp4}
F(){ python3 -c "print(round(($1-1)/24,3))"; }
T=(48 84 120 156 192 228 264 300 336 372 400)
IN="-framerate 24 -i frames-kafe/f%04d.png"; FC="[0:v]noise=alls=3:allf=t,format=yuva420p[v0];"; n=1; last=v0
add(){ IN="$IN -loop 1 -framerate 24 -t 20 -i overlay-kafe/$1.png"; FC="$FC[$n:v]format=rgba,fade=in:st=$2:d=0.25:alpha=1,fade=out:st=$3:d=0.25:alpha=1[o$n];[$last][o$n]overlay[v$n];"; last=v$n; n=$((n+1)); }
add hook 0.15 1.75
add l0 0.6 $(F 46)
for i in $(seq 1 10); do s=$(F ${T[$((i-1))]}); e=$(python3 -c "print(round((${T[$i]}-1)/24-0.3,3))"); add l$i $s $e; done
IN="$IN -loop 1 -framerate 24 -t 20 -i overlay-kafe/judul.png"; FC="$FC[$n:v]format=rgba,fade=in:st=$(F 408):d=0.6:alpha=1[o$n];[$last][o$n]overlay,format=yuv420p[v]"; n=$((n+1))
ffmpeg -y -loglevel error $IN -i audio-kafe.wav -filter_complex "$FC" -map "[v]" -map $n:a -c:v libx264 -crf 18 -preset slow -c:a aac -b:a 192k -t 20 -movflags +faststart "$OUT"
echo "selesai: $OUT"
