"""Generate Hindi narration for every scene with edge-tts and write the real
durations back into src/data/script.json.

    pip install edge-tts mutagen
    python scripts/tts.py            # all scenes
    python scripts/tts.py --only 3   # just scene 3 (1-based)
"""
import argparse
import asyncio
import json
import pathlib

import edge_tts
from mutagen.mp3 import MP3

ROOT = pathlib.Path(__file__).resolve().parent.parent
SCRIPT = ROOT / "src" / "data" / "script.json"
AUDIO = ROOT / "public" / "audio"
PAD = 0.5  # seconds of breathing room after each line


async def main(only):
    data = json.loads(SCRIPT.read_text(encoding="utf-8"))
    meta = data["meta"]
    voice = meta.get("voice", "hi-IN-MadhurNeural")
    rate = meta.get("rate", "+0%")
    AUDIO.mkdir(parents=True, exist_ok=True)

    for i, scene in enumerate(data["scenes"], start=1):
        if only and i != only:
            continue
        name = f"scene-{i:02d}.mp3"
        path = AUDIO / name
        await edge_tts.Communicate(scene["text"], voice, rate=rate).save(str(path))
        length = MP3(str(path)).info.length
        scene["audio"] = name
        scene["durationSec"] = round(length + PAD, 2)
        print(f"scene {i}: {name}  {scene['durationSec']}s")

    SCRIPT.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("script.json updated with audio + durations")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", type=int, default=0)
    asyncio.run(main(ap.parse_args().only))
