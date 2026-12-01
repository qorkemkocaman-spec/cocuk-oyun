#!/usr/bin/env python3
"""
Halp — Günlük Otomatik Bilgi Ses Üretici (scripts/gunluk_ses_uret.py)
veri/gunluk-bilgiler.json içindeki 3 günlük bilgiyi:
  1) Ana motor: XTTS-v2 + scripts/halp_ref.wav (Birebir Halp'in 6 yaş erkek çocuk sesi!)
  2) Yedek motor: edge-tts (tr-TR doğal Türkçe anlatıcı, XTTS hata verirse devreye girer)
ile veri/gunluk_1.mp3, veri/gunluk_2.mp3, veri/gunluk_3.mp3 olarak kaydeder.
"""

import asyncio
import json
import os
import re
import subprocess
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JSON_PATH = os.path.join(ROOT, "veri", "gunluk-bilgiler.json")
REF_WAV = os.path.join(ROOT, "scripts", "halp_ref.wav")

REPL = [
    ("T-Rex’in", "Ti Reks'in"),
    ("T-Rex", "Ti Reks"),
    ("Brachiosaurus", "Brakiyozor"),
    ("Brachiosauridae", "Brakiyozor"),
    ("Stegosaurus", "Stegozor"),
    ("Triceratops", "Triseratops"),
    ("Velociraptor", "Velosiraptor"),
    ("Chamaeleonidae", "bukalemun"),
    ("’", "'"),
]


def metin_temizle(txt: str) -> str:
    t = txt.strip()
    for a, b in REPL:
        t = t.replace(a, b)
    t = re.sub(r"\s+", " ", t)
    return t


def xtts_ile_uret(bilgiler: list) -> bool:
    try:
        os.environ["COQUI_TOS_AGREED"] = "1"
        import numpy as np
        import soundfile as sf
        import torch
        import torchaudio

        def _sf_load(filepath, *args, **kwargs):
            data, sr = sf.read(str(filepath), dtype="float32")
            data = data[None, :] if data.ndim == 1 else data.T
            return torch.from_numpy(data.copy()), sr

        torchaudio.load = _sf_load

        from TTS.api import TTS

        tts = TTS("tts_models/multilingual/multi-dataset/xtts_v2", gpu=False)
        model = tts.synthesizer.tts_model
        gpt_cond_latent, speaker_embedding = model.get_conditioning_latents(
            audio_path=[REF_WAV]
        )

        with tempfile.TemporaryDirectory() as tmp:
            for idx, b in enumerate(bilgiler, 1):
                out_mp3 = os.path.join(ROOT, "veri", f"gunluk_{idx}.mp3")
                wav_path = os.path.join(tmp, f"gunluk_{idx}.wav")
                metin = metin_temizle(b.get("metin", ""))
                out = model.inference(
                    metin,
                    "tr",
                    gpt_cond_latent,
                    speaker_embedding,
                    temperature=0.65,
                    repetition_penalty=5.0,
                    speed=1.02,
                )
                wav = np.asarray(out["wav"], dtype=np.float32)
                peak = float(np.max(np.abs(wav))) if len(wav) else 0.0
                if peak > 0.001:
                    nz = np.where(np.abs(wav) > peak * 0.02)[0]
                    if len(nz):
                        wav = wav[max(0, int(nz[0]) - 2400) : min(len(wav), int(nz[-1]) + 3600)]
                    wav = wav / max(peak, 1e-6) * 0.92
                sf.write(wav_path, wav, 24000)
                subprocess.run(
                    [
                        "ffmpeg", "-y", "-loglevel", "error",
                        "-i", wav_path,
                        "-codec:a", "libmp3lame", "-b:a", "64k", "-ac", "1",
                        out_mp3,
                    ],
                    check=True,
                )
                print(f"[Halp XTTS-v2] veri/gunluk_{idx}.mp3 ({len(wav)/24000:.1f}s)", flush=True)
        return True
    except Exception as exc:
        print(f"[uyari] XTTS-v2 basarisiz oldu, edge-tts yedegine geciliyor: {exc}", flush=True)
        return False


async def _edge_uret_tek(metin: str, out_mp3: str):
    import edge_tts

    comm = edge_tts.Communicate(metin, voice="tr-TR-EmelNeural", rate="-4%", pitch="+8Hz")
    await comm.save(out_mp3)


def edge_ile_uret(bilgiler: list) -> bool:
    try:
        for idx, b in enumerate(bilgiler, 1):
            out_mp3 = os.path.join(ROOT, "veri", f"gunluk_{idx}.mp3")
            metin = metin_temizle(b.get("metin", ""))
            asyncio.run(_edge_uret_tek(metin, out_mp3))
            print(f"[Yedek edge-tts] veri/gunluk_{idx}.mp3", flush=True)
        return True
    except Exception as exc:
        print(f"[hata] edge-tts yedegi de basarisiz: {exc}", flush=True)
        return False


def main():
    if not os.path.exists(JSON_PATH):
        print("[bilgi] gunluk-bilgiler.json bulunamadi.")
        return

    with open(JSON_PATH, "r", encoding="utf-8") as f:
        data = json.load(f)

    bilgiler = data.get("bilgiler") or []
    if not bilgiler:
        return

    ok = False
    if os.path.exists(REF_WAV):
        ok = xtts_ile_uret(bilgiler)
    if not ok:
        ok = edge_ile_uret(bilgiler)

    if ok:
        for idx, b in enumerate(bilgiler, 1):
            b["ses"] = f"veri/gunluk_{idx}.mp3"
        with open(JSON_PATH, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
            f.write("\n")
        print("[ok] Gunluk Halp ses dosyalari hazir!")


if __name__ == "__main__":
    main()
