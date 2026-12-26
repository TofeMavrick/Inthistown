#!/bin/bash
# Renders every missing segment (two at a time), joins them and adds mix.wav.
# To redo one part, delete its seg/NNNN.mp4 and run this again.
set -e
OUT=${1:-in-this-town.mp4}
N=$(python3 -c "import json;print((lambda s:round(s['duration']/s['tempo']*30))(json.load(open('story.json'))))")
mkdir -p seg
S=(); for ((a=0;a<N;a+=90)); do z=$((a+90)); ((z>N)) && z=$N; S+=("$a-$z"); done
A=(); B=(); for i in "${!S[@]}"; do ((i%2)) && B+=("${S[$i]}") || A+=("${S[$i]}"); done
python3 render.py r "${A[@]}" & pa=$!
if ((${#B[@]})); then python3 render.py r "${B[@]}" & pb=$!; wait $pb; fi
wait $pa
: > list.txt; for s in "${S[@]}"; do printf "file 'seg/%04d.mp4'\n" "${s%-*}" >> list.txt; done
ffmpeg -y -loglevel error -f concat -safe 0 -i list.txt -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart -shortest "$OUT"
ffprobe -v error -show_entries stream=codec_name,nb_frames,duration -of csv "$OUT"
