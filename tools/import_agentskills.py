#!/usr/bin/env python3
"""Chép phần giới thiệu skill, agent và bài blog từ repo agentskills-vn-baseline sang web này.

    python3 tools/import_agentskills.py ../agentskills-vn-baseline

Repo này công khai: chỉ các trường ghi rõ trong skill_item() được chép. Nội dung skill
(systemPrompt, skillMdContent), link Google Drive và giá bán không bao giờ được chép sang.

Kết quả:
    assets/skills-data.js        danh mục skill và agent (trang gói goi.html cũng đọc file này)
    assets/skills/<slug>.webp    ảnh bìa skill
    assets/blog-data.js          danh sách bài viết
    assets/blog/<slug>.md        nội dung từng bài, chỉ tải khi người đọc mở bài
    assets/blog/media/           ảnh trong bài
    assets/blog/covers/          ảnh Unsplash, tải về một lần rồi dùng lại

Cần Pillow để thu nhỏ ảnh: pip install pillow
"""
import io
import json
import re
import shutil
import sys
import urllib.error
import urllib.request
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"
BRAND = "Trạm AI Thực Chiến"
ZALO = "https://zalo.me/0968126922"

SKILL_GROUPS = [
    ("video-edit", "Edit video"),
    ("youtube", "YouTube"),
    ("image", "Tạo và chỉnh sửa ảnh"),
    ("sales", "Marketing và bán hàng"),
    ("agent", "Tự động hóa"),
    ("edu", "Giáo dục và đào tạo"),
]
BLOG_GROUPS = [
    ("agent-ai", "AI Agent"),
    ("tutorials", "Hướng dẫn thực hành"),
    ("tools-reviews", "Đánh giá công cụ"),
    ("prompt-engineering", "Viết prompt"),
    ("automation", "Tự động hóa công việc"),
    ("news-trends", "Tin tức và xu hướng"),
]


def rebrand(text):
    """Đổi tên web cũ sang Trạm AI Thực Chiến."""
    text = text.replace(f"{BRAND} & AgentSkillsVN", BRAND)
    text = re.sub(r"[Ss]àn \[?AgentSkillsVN\]?(\(/skill\))?", f"[thư viện {BRAND}](/skill)", text)
    text = text.replace("AgentSkills Editorial", BRAND)
    text = text.replace("Các skill trên sàn", "Các skill trong thư viện")
    text = text.replace("Sàn Giao Dịch Skill AI", "Thư Viện Skill AI")
    return text.replace("AgentSkillsVN", BRAND)


def write_js(path, name, value):
    body = json.dumps(value, ensure_ascii=False, indent=1)
    path.write_text(
        f"/* Tạo bởi tools/import_agentskills.py */\nwindow.{name} = {body};\n", encoding="utf-8"
    )


# ---------- Skill và agent ----------

def skill_item(raw):
    kind, _, title = raw["title"].partition(" · ")
    known = {gid for gid, _ in SKILL_GROUPS}
    usage = raw["quickUsage"].replace("Tải file ZIP từ Google Drive", "Tải file ZIP")
    return {
        "slug": raw["slug"],
        "title": rebrand(title),
        "kind": "agent" if kind == "AI Agent" else "skill",
        "groups": [g for g in raw["categories"] if g in known],
        "short": rebrand(raw["shortDescription"]),
        "desc": rebrand(raw["description"]),
        "features": [rebrand(f) for f in raw["features"]],
        "audience": raw["targetAudience"],
        "usage": rebrand(usage),
        "tags": raw["tags"],
        "compat": raw["compat"],
        "image": f"assets/skills/{raw['slug']}.webp",
    }


def import_skills(source):
    raw_skills = json.loads((source / "src/data/skills.json").read_text(encoding="utf-8"))
    out = ASSETS / "skills"
    out.mkdir(exist_ok=True)
    items = []
    for raw in raw_skills:
        item = skill_item(raw)
        if not item["groups"]:
            sys.exit(f"Skill {raw['slug']} chưa thuộc nhóm nào trong SKILL_GROUPS")
        image = Image.open(source / "public" / raw["image"].lstrip("/")).convert("RGB")
        image.thumbnail((900, 900))
        image.save(ROOT / item["image"], quality=80, method=6)
        items.append(item)
    groups = [{"id": gid, "name": name} for gid, name in SKILL_GROUPS]
    write_js(ASSETS / "skills-data.js", "TRAM_SKILLS", {"groups": groups, "items": items})
    return {item["slug"] for item in items}


# ---------- Blog ----------

def fix_link(match, skills, posts):
    label, url = match.group(1), match.group(2)
    if url.startswith("https://images.unsplash.com/"):
        return f"[{label}]({local_image(url)})"
    if not url.startswith("/"):
        return match.group(0)
    if url.startswith("/media/"):
        return f"[{label}](assets/blog/media/{url.rsplit('/', 1)[-1]})"
    section, _, slug = url.strip("/").partition("/")
    if section in ("skill", "skills"):
        return f"[{label}](#/skill-agent{'/' + slug if slug in skills else ''})"
    if section in ("blog", "blogs") and (not slug or slug in posts):
        return f"[{label}](#/blog{'/' + slug if slug else ''})"
    return label


def convert_post(raw, skills, posts):
    text = rebrand(raw["content"].replace("\r\n", "\n")).strip()
    # Lỗi soạn thảo trong bài gốc: ký hiệu mũi tên LaTeX và dấu in đậm thừa
    text = re.sub(r"\$\s*\\?[rn]?ightarrow\$", "→", text).replace('làm...)**.', 'làm...).')
    # Web này không có phần bình luận, nên lời mời nhận tài liệu dẫn thẳng tới Zalo.
    text = re.sub(
        r"(👉 \*\*[^*]+\*\*).*", rf"\1 Nhắn [Zalo {BRAND}]({ZALO}) để nhận.", text
    )
    text = re.sub(r" Đón Phễu:?(?=\s*$)", "", text, flags=re.M).replace(" Đón Phễu", "")
    # Web này không còn nút nhận lẻ từng skill.
    text = re.sub(
        r"Trên bất kỳ trang chi tiết skill nào, bấm nút .*?\. Bạn sẽ nhận",
        "Mở khóa trọn bộ rồi tải skill bạn cần. Bạn sẽ nhận",
        text,
    )
    return re.sub(
        r"\[([^\]\n]*)\]\(([^)\s]+)\)", lambda m: fix_link(m, skills, posts), text
    ) + "\n"


def local_image(url):
    """Lưu ảnh Unsplash vào assets/blog/covers để trang không phụ thuộc máy chủ ngoài."""
    name = re.search(r"/(photo-[\w-]+)", url).group(1)
    path = ASSETS / "blog/covers" / f"{name}.webp"
    if not path.exists():
        request = f"https://images.unsplash.com/{name}?w=900&fm=jpg&fit=max&q=80"
        try:
            with urllib.request.urlopen(request, timeout=30) as response:
                image = Image.open(io.BytesIO(response.read())).convert("RGB")
        except urllib.error.HTTPError as error:
            print(f"Không tải được ảnh {name}: {error}")
            return ""
        image.thumbnail((900, 900))
        image.save(path, quality=72, method=6)
    return f"assets/blog/covers/{name}.webp"


def cover_url(url):
    if url.startswith("/media/"):
        return "assets/blog/media/" + url.rsplit("/", 1)[-1]
    return local_image(url)


def author_name(name):
    name = rebrand(name)
    return BRAND if "AgentSkills" in name else name.replace(f" ({BRAND})", "")


def import_blog(source, skills):
    raw_posts = json.loads((source / "src/data/blogs.json").read_text(encoding="utf-8"))
    raw_posts = [p for p in raw_posts if p["status"] == "published"]
    raw_posts.sort(key=lambda p: p["createdAt"], reverse=True)
    slugs = {p["slug"] for p in raw_posts}
    out = ASSETS / "blog"
    (out / "media").mkdir(parents=True, exist_ok=True)
    (out / "covers").mkdir(exist_ok=True)
    for old in out.glob("*.md"):
        old.unlink()
    items = []
    for raw in raw_posts:
        text = convert_post(raw, skills, slugs)
        (out / f"{raw['slug']}.md").write_text(text, encoding="utf-8")
        cover = cover_url(raw["coverImage"])
        for name in re.findall(r"assets/blog/media/([\w.-]+)", text + cover):
            shutil.copyfile(source / "public/media/blog" / name, out / "media" / name)
        items.append({
            "slug": raw["slug"],
            "title": rebrand(raw["title"]),
            "excerpt": rebrand(raw["excerpt"]),
            "group": raw["category"],
            "date": raw["createdAt"][:10],
            "author": author_name(raw["author"]),
            "minutes": int(re.search(r"\d+", raw["readTime"]).group()),
            "tags": raw["tags"],
            "cover": cover,
        })
    groups = [{"id": gid, "name": name} for gid, name in BLOG_GROUPS]
    write_js(ASSETS / "blog-data.js", "TRAM_BLOG", {"groups": groups, "items": items})
    return len(items)


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    source = Path(sys.argv[1])
    skills = import_skills(source)
    posts = import_blog(source, skills)
    print(f"Đã chép {len(skills)} skill và agent, {posts} bài viết.")


if __name__ == "__main__":
    main()
