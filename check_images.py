#!/usr/bin/env python3
"""
Check image and sprite references in slides/mdp/*.md against ../images/ and ../sprites/.
Reports broken references (with referring slides) and unused images.
"""

import re
from collections import defaultdict
from pathlib import Path

SLIDES_DIR = Path(__file__).resolve().parent
MDP_DIR = SLIDES_DIR / "mdp"
IMAGES_DIR = SLIDES_DIR.parent / "images"
SPRITES_DIR = SLIDES_DIR.parent / "sprites"

IMG_EXTS = {".png", ".jpg", ".jpeg", ".gif", ".svg", ".webp", ".bmp"}
REF_RE = re.compile(r"(?:https?://(?:fondinfo|tomamic)\.github\.io/)?(images|sprites)/([^\s\)\"'>]+)")


def collect_files(root: Path, prefix: str) -> set[str]:
    if not root.is_dir():
        return set()
    return {
        f"{prefix}/{p.relative_to(root).as_posix()}"
        for p in root.rglob("*")
        if p.is_file()
        and ".git" not in p.parts
        and p.suffix.lower() in IMG_EXTS
    }


def main() -> None:
    md_files = [p for p in sorted(MDP_DIR.glob("*.md")) if not p.name.startswith(("~", "_"))]
    refs: dict[str, list[str]] = defaultdict(list)
    for md in md_files:
        text = md.read_text(encoding="utf-8", errors="replace")
        for kind, rel in REF_RE.findall(text):
            rel = rel.split("?", 1)[0].split("#", 1)[0]
            refs[f"{kind}/{rel}"].append(md.name)

    existing = collect_files(IMAGES_DIR, "images") | collect_files(SPRITES_DIR, "sprites")

    broken = sorted(set(refs) - existing)
    unused_images = sorted(collect_files(IMAGES_DIR, "images") - set(refs))

    print(f"Slides scanned: {len(md_files)}")
    print(f"Unique refs: {len(refs)} | Files in ../images & ../sprites: {len(existing)}")

    print(f"\nBroken references ({len(broken)}):")
    for img in broken:
        files = ", ".join(sorted(set(refs[img])))
        print(f"  - {img}  (in: {files})")

    print(f"\nUnused images ({len(unused_images)}):")
    for img in unused_images:
        print(f"  - {img}")


if __name__ == "__main__":
    main()
