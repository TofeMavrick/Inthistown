#!/bin/bash
# Run once inside the copied working folder.
set -e
npm i three@0.170 >/dev/null 2>&1
pip install --break-system-packages sherpa-onnx==1.12.26 soundfile scipy numpy 2>&1 | grep -iE "^error" || true
mkdir -p models
[ -f models/.ok ] || (rm -rf models/kokoro-en-v0_19; curl -sL https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/kokoro-en-v0_19.tar.bz2 | tar xj -C models && touch models/.ok)
ls models/kokoro-en-v0_19/model.onnx && echo ready
