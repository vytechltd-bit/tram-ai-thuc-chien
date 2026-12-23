#!/usr/bin/env python3
"""Ghép nội dung trang sản phẩm thành assets/skills-data.js.

    python3 tools/build_skills.py

Nguồn: tools/skills/<slug>.json, mỗi skill hoặc agent một file.
Nhóm việc và thứ tự hiển thị: tools/skills/_danh-muc.json.
Ảnh bìa: assets/skills/<slug>.webp.

Repo này công khai: chỉ viết phần giới thiệu, cách cài và cách dùng. Không đưa nội dung
SKILL.md, prompt gốc hay link tải vào đây.
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "tools/skills"
PLATFORMS = {"claude", "claude-code", "codex", "antigravity"}
TEXT = ("slug", "name", "title", "kind", "short")
LISTS = ("groups", "intro", "input", "output", "platforms", "prompts", "limits", "audience", "tags")
PAIRS = ("features", "steps", "need")


def problems(item, groups):
    for key in TEXT:
        if not isinstance(item.get(key), str) or not item[key]:
            yield f"thiếu {key}"
    for key in LISTS:
        value = item.get(key)
        if not value or not all(isinstance(x, str) and x for x in value):
            yield f"{key} phải là danh sách chữ, không rỗng"
    for key in PAIRS:
        value = item.get(key)
        if not value or not all(set(x) == {"t", "d"} and x["t"] and x["d"] for x in value):
            yield f"{key} phải là danh sách các mục có t và d"
    if not isinstance(item.get("setup"), list) or not isinstance(item.get("platformNote"), str):
        yield "thiếu setup hoặc platformNote"
    if item.get("kind") not in ("skill", "agent"):
        yield "kind phải là skill hoặc agent"
    if not set(item.get("groups", [])) <= groups:
        yield "có nhóm không nằm trong _danh-muc.json"
    if not set(item.get("platforms", [])) <= PLATFORMS:
        yield "có nền tảng lạ"
    if not (ROOT / f"assets/skills/{item.get('slug')}.webp").exists():
        yield "thiếu ảnh bìa"


def main():
    catalog = json.loads((SOURCE / "_danh-muc.json").read_text(encoding="utf-8"))
    groups = {g["id"] for g in catalog["groups"]}
    files = {p.stem for p in SOURCE.glob("*.json") if not p.stem.startswith("_")}
    errors = [f"{slug}: lệch giữa _danh-muc.json và file nội dung" for slug in files ^ set(catalog["order"])]
    items = []
    for slug in catalog["order"]:
        if slug not in files:
            continue
        item = json.loads((SOURCE / f"{slug}.json").read_text(encoding="utf-8"))
        errors += [f"{slug}: {p}" for p in problems(item, groups)]
        if item.get("slug") != slug:
            errors.append(f"{slug}: slug trong file khác tên file")
        item["image"] = f"assets/skills/{slug}.webp"
        items.append(item)
    if errors:
        sys.exit("\n".join(errors))
    body = json.dumps({"groups": catalog["groups"], "items": items}, ensure_ascii=False, indent=1)
    (ROOT / "assets/skills-data.js").write_text(
        f"/* Tạo bởi tools/build_skills.py từ tools/skills/, đừng sửa tay */\nwindow.TRAM_SKILLS = {body};\n",
        encoding="utf-8",
    )
    print(f"Đã ghép {len(items)} skill và agent.")


if __name__ == "__main__":
    main()
