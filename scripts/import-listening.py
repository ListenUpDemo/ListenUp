"""Prepare the supplied listening archive for local ListenUp use."""

import argparse
from io import BytesIO
import json
import re
from pathlib import Path, PurePosixPath
from zipfile import ZipFile

import av
import numpy as np
from faster_whisper import WhisperModel


def import_archive(archive_path, model_name, output):
    output.mkdir(parents=True, exist_ok=True)
    model = WhisperModel(model_name, device="cpu", compute_type="int8", cpu_threads=8)
    with ZipFile(archive_path) as archive:
        for entry in archive.infolist():
            stem = PurePosixPath(entry.filename).stem
            if not re.fullmatch(r"0-[a-z0-9]+(?:-+[a-z0-9]+)*", stem):
                continue
            if not entry.filename.endswith(".mp3"):
                continue
            lesson_id = "ipa-" + re.sub(r"-+", "-", stem[2:])
            audio = output / f"{lesson_id}.mp3"
            transcript = output / f"{lesson_id}.json"
            metadata = output / f"{lesson_id}.meta.json"
            recording = archive.read(entry)
            if (
                audio.exists()
                and audio.read_bytes() == recording
                and transcript.exists()
                and metadata.exists()
            ):
                continue
            with av.open(BytesIO(recording)) as container:
                duration = round(container.duration / av.time_base, 3)
                resampler = av.AudioResampler(format="fltp", layout="mono", rate=16000)
                frames = [
                    mono.to_ndarray().ravel()
                    for frame in container.decode(audio=0)
                    for mono in resampler.resample(frame)
                ]
                frames.extend(mono.to_ndarray().ravel() for mono in resampler.resample(None))
            segments, _ = model.transcribe(
                np.concatenate(frames),
                language="en",
                beam_size=3,
                vad_filter=True,
                condition_on_previous_text=False,
                word_timestamps=True,
            )
            lines = []
            for segment in segments:
                start = round(max(segment.start, lines[-1]["end"] if lines else 0), 3)
                end = round(min(segment.end, duration), 3)
                spoken = segment.text.strip()
                if end > start and spoken:
                    lines.append({"start": start, "end": end, "speaker": "Audio", "text": spoken})
            if not lines:
                raise ValueError(f"Không nhận dạng được lời thoại: {entry.filename}")
            transcript.write_text(
                json.dumps(lines, ensure_ascii=False, indent=2) + "\n",
                encoding="utf-8",
            )
            metadata.write_text(json.dumps({"duration": duration}) + "\n", encoding="utf-8")
            audio.write_bytes(recording)
            print(f"{lesson_id} | {duration:.2f}s | {len(lines)} segments", flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive", type=Path)
    parser.add_argument("--model", default="base.en", help="Tên mô hình Whisper hoặc thư mục mô hình đã tải")
    args = parser.parse_args()
    root = Path(__file__).resolve().parents[1]
    import_archive(args.archive, args.model, root / "src/data/imported-media")
