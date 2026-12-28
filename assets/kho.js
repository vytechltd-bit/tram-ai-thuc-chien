/* Tab Skill & Agent và tab Blog.
   Dữ liệu ở assets/skills-data.js, assets/blog-data.js và assets/blog/<slug>.md, chỉ tải khi mở tab
   hoặc mở bài. Dữ liệu skill do tools/build_skills.py tạo từ tools/skills/, dữ liệu blog do
   tools/import_agentskills.py tạo ra.
   thu-vien.html gọi TramKho.route(hash) khi địa chỉ đổi và TramKho.setActive(tab) khi chuyển tab. */
(function () {
  var PACK_URL = "goi.html";
  var CODE_URL = "goi.html#nhap-ma";
  var POSTS_PER_PAGE = 12;
  var SITE = "Trạm AI Thực Chiến";

  var views = { skills: document.getElementById("viewSkills"), blog: document.getElementById("viewBlog") };
  var tabs = { skills: document.getElementById("tabSkills"), blog: document.getElementById("tabBlog") };
  var home = { skills: "#/skill-agent", blog: "#/blog" };
  var sources = {
    skills: { file: "assets/skills-data.js", name: "TRAM_SKILLS" },
    blog: { file: "assets/blog-data.js", name: "TRAM_BLOG" }
  };
  var filters = {
    skills: { q: "", group: "all", kind: "all" },
    blog: { q: "", group: "all", page: 1 }
  };
  var listScroll = { skills: 0, blog: 0 };
  var current = { tab: null, slug: null };
  var siteTitle = document.title;
  var loading = {};

  /* ---------- Tiện ích ---------- */
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function plain(s) {
    return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
  }
  function viDate(iso) { return iso.split("-").reverse().join("/"); }
  function groupName(data, id) {
    var g = data.groups.filter(function (x) { return x.id === id; })[0];
    return g ? g.name : "";
  }
  function bySlug(data, slug) {
    return data.items.filter(function (x) { return x.slug === slug; })[0];
  }
  function load(tab) {
    var src = sources[tab];
    if (window[src.name]) return Promise.resolve(window[src.name]);
    if (!loading[tab]) {
      loading[tab] = new Promise(function (resolve, reject) {
        var s = document.createElement("script");
        s.src = src.file;
        s.onload = function () { resolve(window[src.name]); };
        s.onerror = function () { loading[tab] = null; reject(new Error(src.file)); };
        document.head.appendChild(s);
      });
    }
    return loading[tab];
  }
  function message(text) { return '<div class="wrap"><p class="kho-loading">' + text + "</p></div>"; }
  function cover(src, fallback, cls) {
    return '<span class="kho-cover ' + cls + '"><span class="ph" aria-hidden="true">' + esc(fallback) + "</span>" +
      (src ? '<img src="' + esc(src) + '" alt="" loading="lazy">' : "");
  }

  /* ---------- Markdown: đủ cho các bài trong assets/blog ---------- */
  function inline(text) {
    var codes = [];
    var s = text.replace(/`([^`]+)`/g, function (_, c) { return "\u0000" + (codes.push(c) - 1) + "\u0000"; });
    s = esc(s).replace(/&lt;br\s*\/?&gt;/g, "<br>");
    s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, function (_, alt, url) {
      return '<img src="' + url + '" alt="' + alt + '" loading="lazy">';
    });
    s = s.replace(/\[([^\]]+)\]\(((?:https?:\/\/|#\/)[^)\s]*)\)/g, function (_, label, url) {
      return '<a href="' + url + '"' + (url[0] === "#" ? "" : ' target="_blank" rel="noopener"') + ">" + label + "</a>";
    });
    s = s.replace(/\*\*(.+?)\*\*(?!\*)/g, "<strong>$1</strong>").replace(/(^|[^*])\*([^*\s](?:[^*]*[^*\s])?)\*(?!\*)/g, "$1<em>$2</em>");
    return s.replace(/\u0000(\d+)\u0000/g, function (_, i) { return "<code>" + esc(codes[i]) + "</code>"; });
  }
  function cells(line) {
    return line.trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map(function (c) { return inline(c.trim()); });
  }
  function listHtml(items) {
    /* items: [{indent, ordered, number, lines}] */
    var html = "", i = 0;
    while (i < items.length) {
      var first = items[i], tag = first.ordered ? "ol" : "ul";
      html += "<" + tag + (first.ordered && first.number !== 1 ? ' start="' + first.number + '"' : "") + ">";
      while (i < items.length && items[i].ordered === first.ordered) {
        var item = items[i++], children = [];
        while (i < items.length && items[i].indent > item.indent) children.push(items[i++]);
        html += "<li>" + markdown(item.lines) + (children.length ? listHtml(children) : "") + "</li>";
      }
      html += "</" + tag + ">";
    }
    return html;
  }
  var ITEM = /^(\s*)(?:([-*+])|(\d+)[.)])\s+(.*)$/;
  var BLOCK = /^\s*(?:```|#{1,6}\s|>|\||(?:[-*_]\s*){3,}$)/;
  function markdown(lines) {
    var html = "", i = 0, m;
    while (i < lines.length) {
      var line = lines[i];
      if (!line.trim()) { i++; continue; }
      if ((m = line.match(/^(\s*)```/))) {
        var pad = m[1].length, code = [];
        for (i++; i < lines.length && !/^\s*```\s*$/.test(lines[i]); i++) {
          code.push(lines[i].slice(0, pad).trim() ? lines[i] : lines[i].slice(pad));
        }
        i++;
        html += '<div class="kho-code"><button type="button" data-kho-copy>Sao chép</button><pre><code>' + esc(code.join("\n")) + "</code></pre></div>";
      } else if ((m = line.match(/^\s*(#{1,6})\s+(.*)$/))) {
        var tag = m[1].length < 3 ? "h3" : "h4";
        html += "<" + tag + ">" + inline(m[2]) + "</" + tag + ">";
        i++;
      } else if (/^\s*(?:[-*_]\s*){3,}$/.test(line)) {
        html += "<hr>";
        i++;
      } else if (/^\s*>/.test(line)) {
        var quote = [];
        for (; i < lines.length && /^\s*>/.test(lines[i]); i++) quote.push(lines[i].replace(/^\s*> ?/, ""));
        html += "<blockquote>" + markdown(quote) + "</blockquote>";
      } else if (/^\s*\|/.test(line) && /^\s*\|?[\s:|-]+$/.test(lines[i + 1] || "")) {
        var head = cells(line), body = "";
        for (i += 2; i < lines.length && /^\s*\|/.test(lines[i]); i++) {
          body += "<tr><td>" + cells(lines[i]).join("</td><td>") + "</td></tr>";
        }
        html += '<div class="kho-table"><table><thead><tr><th>' + head.join("</th><th>") + "</th></tr></thead><tbody>" + body + "</tbody></table></div>";
      } else if ((m = line.match(ITEM))) {
        var items = [];
        while (i < lines.length) {
          if ((m = lines[i].match(ITEM))) {
            items.push({ indent: m[1].length, ordered: !!m[3], number: +m[3], lines: [m[4]] });
            i++;
          } else if (!lines[i].trim()) {
            /* Dòng trống chỉ nối tiếp danh sách khi phía sau còn mục hoặc đoạn thụt lề */
            var next = i;
            while (next < lines.length && !lines[next].trim()) next++;
            if (next === lines.length || !(ITEM.test(lines[next]) || /^\s{2,}\S/.test(lines[next]))) break;
            items[items.length - 1].lines.push("");
            i = next;
          } else if (/^\s*```/.test(lines[i]) && /^\s/.test(lines[i])) {
            var cur = items[items.length - 1].lines, cut = lines[i].match(/^\s*/)[0].length;
            do { cur.push(lines[i].slice(0, cut).trim() ? lines[i] : lines[i].slice(cut)); i++; }
            while (i < lines.length && !/^\s*```\s*$/.test(lines[i]));
            if (i < lines.length) { cur.push("```"); i++; }
          } else if (/^\s{2,}\S/.test(lines[i])) {
            items[items.length - 1].lines.push(lines[i].trim());
            i++;
          } else break;
        }
        html += listHtml(items);
      } else {
        var para = [line.trim()];
        for (i++; i < lines.length && lines[i].trim() && !BLOCK.test(lines[i]) && !ITEM.test(lines[i]); i++) para.push(lines[i].trim());
        var text = inline(para.join("\n")).replace(/\n/g, "<br>");
        var pic = para.length === 1 && para[0].match(/^!\[([^\]]*)\]\([^)]+\)$/);
        if (pic) html += "<figure>" + text + "<figcaption>" + esc(pic[1]) + "</figcaption></figure>";
        else html += "<p>" + text + "</p>";
      }
    }
    /* Mục danh sách một dòng không cần bọc trong thẻ p */
    var single = html.match(/^<p>((?:(?!<\/?p>)[\s\S])*)<\/p>$/);
    return single && lines.length === 1 ? single[1] : html;
  }

  /* ---------- Thẻ ---------- */
  function skillCard(s, data) {
    return '<a class="kho-card" href="' + home.skills + "/" + s.slug + '">' +
      cover(s.image, s.title, "") + '<span class="kho-tag ' + s.kind + '">' + (s.kind === "agent" ? "Agent" : "Skill") + "</span></span>" +
      '<div class="kho-body"><div class="kho-kicker">' + esc(groupName(data, s.groups[0])) + "</div><h3>" + esc(s.title) + "</h3><p>" + esc(s.short) + "</p>" +
      '<div class="kho-foot"><span>Có trong gói</span><b>Xem</b></div></div></a>';
  }
  function postCard(p, data, lead) {
    return '<a class="kho-card' + (lead ? " kho-lead" : "") + '" href="' + home.blog + "/" + p.slug + '">' +
      cover(p.cover, groupName(data, p.group), "wide") + "</span>" +
      '<div class="kho-body"><div class="kho-kicker">' + esc(groupName(data, p.group)) + "</div><h3>" + esc(p.title) + "</h3><p>" + esc(p.excerpt) + "</p>" +
      '<div class="kho-foot"><span>' + viDate(p.date) + "</span><b>" + p.minutes + " phút đọc</b></div></div></a>";
  }
  function packActions() {
    return '<div class="kho-actions"><a class="btn btn-violet" href="' + PACK_URL + '">Xem Combo Skill</a><a class="btn" href="' + CODE_URL + '">Nhập mã</a></div>';
  }

  /* ---------- Trang danh sách ---------- */
  function filterButton(key, value, label, count) {
    return '<button type="button" class="kho-filter" data-key="' + key + '" data-value="' + value + '"><span>' + esc(label) + '</span><span class="n">' + count + "</span></button>";
  }
  function count(data, test) { return data.items.filter(test).length; }
  function sideHtml(tab, data) {
    var html = '<div class="kho-side-label">' + (tab === "skills" ? "Nhóm việc" : "Chủ đề") + "</div>" + filterButton("group", "all", "Tất cả", data.items.length);
    data.groups.forEach(function (g) {
      html += filterButton("group", g.id, g.name, count(data, function (x) { return inGroup(x, g.id); }));
    });
    if (tab === "skills") {
      html += '<div class="kho-side-label">Loại</div>' +
        filterButton("kind", "skill", "Chỉ xem skill", count(data, function (x) { return x.kind === "skill"; })) +
        filterButton("kind", "agent", "Chỉ xem agent", count(data, function (x) { return x.kind === "agent"; }));
    }
    return html;
  }
  function inGroup(item, id) {
    return id === "all" || (item.groups ? item.groups.indexOf(id) >= 0 : item.group === id);
  }
  function matches(tab, item) {
    var f = filters[tab];
    if (!inGroup(item, f.group)) return false;
    if (tab === "skills" && f.kind !== "all" && item.kind !== f.kind) return false;
    var text = plain([item.title, item.short || item.excerpt, item.tags.join(" ")].join(" "));
    return plain(f.q).split(/\s+/).every(function (w) { return text.indexOf(w) >= 0; });
  }
  function listShell(tab, data) {
    var agents = count(data, function (x) { return x.kind === "agent"; });
    var intro = tab === "skills"
      ? '<section class="kho-hero"><h2>Kho Skill &amp; Agent, <em>chọn theo việc bạn cần làm.</em></h2><p>Skill và agent đóng gói sẵn cho Claude, Codex và Antigravity. Bấm vào từng mục để xem nó làm được gì, cần chuẩn bị gì, cài và ra lệnh thế nào.</p></section>' +
        '<section class="kho-pack"><div><h3>Combo Skill: một gói, mở toàn bộ kho</h3><p>' + (data.items.length - agents) + " skill và " + agents + " agent nằm chung trong một gói. Mua một lần, nhận một mã, nhập mã là mở khóa tất cả.</p></div>" + packActions() + "</section>"
      : '<section class="kho-hero"><h2>Blog AI, <em>đọc xong làm được ngay.</em></h2><p>Hướng dẫn, đánh giá công cụ và quy trình dùng AI vào công việc, viết bằng tiếng Việt.</p></section><div data-lead>' + postCard(data.items[0], data, true) + "</div>";
    return '<div class="wrap kho-' + (tab === "skills" ? "skills" : "posts") + '">' + intro +
      '<div class="kho-layout"><aside class="kho-side" aria-label="Bộ lọc">' + sideHtml(tab, data) + "</aside><div>" +
      '<div class="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>' +
      '<input type="text" data-search autocomplete="off" placeholder="' + (tab === "skills" ? "Tìm skill, agent..." : "Tìm bài viết...") + '" aria-label="' + (tab === "skills" ? "Tìm skill, agent" : "Tìm bài viết") + '"></div>' +
      '<p class="kho-status" role="status"></p><div class="kho-grid"></div>' +
      '<div class="empty"><h3>Không tìm thấy kết quả</h3><p>Thử từ khóa khác hoặc chọn lại nhóm.</p></div>' +
      (tab === "blog" ? '<div class="pager"><button type="button" data-page="-1">← Trước</button><span class="pg-ind"></span><button type="button" data-page="1">Tiếp →</button></div>' : "") +
      "</div></div></div>";
  }
  function renderResults(tab, data) {
    var root = views[tab], f = filters[tab];
    var found = data.items.filter(function (x) { return matches(tab, x); });
    var shown = found;
    if (tab === "blog") {
      var untouched = !f.q && f.group === "all";
      root.querySelector("[data-lead]").hidden = !untouched || f.page > 1;
      /* Bài mới nhất đã nằm ở khung lớn phía trên */
      var rest = untouched ? found.slice(1) : found;
      var pages = Math.max(1, Math.ceil(rest.length / POSTS_PER_PAGE));
      shown = rest.slice((f.page - 1) * POSTS_PER_PAGE, f.page * POSTS_PER_PAGE);
      root.querySelector(".pager").hidden = pages === 1;
      root.querySelector(".pager").style.display = pages === 1 ? "none" : "";
      root.querySelector(".pg-ind").textContent = "Trang " + f.page + "/" + pages;
      root.querySelector('[data-page="-1"]').disabled = f.page === 1;
      root.querySelector('[data-page="1"]').disabled = f.page === pages;
    }
    root.querySelector(".kho-status").textContent = found.length + (tab === "skills" ? " sản phẩm" : " bài viết");
    root.querySelector(".kho-grid").innerHTML = shown.map(function (x) { return tab === "skills" ? skillCard(x, data) : postCard(x, data); }).join("");
    root.querySelector(".empty").classList.toggle("show", !found.length);
    root.querySelectorAll(".kho-filter").forEach(function (b) {
      var on = f[b.getAttribute("data-key")] === b.getAttribute("data-value");
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on);
    });
  }
  function renderList(tab, data) {
    views[tab].innerHTML = listShell(tab, data);
    views[tab].querySelector("[data-search]").value = filters[tab].q;
    renderResults(tab, data);
  }

  /* ---------- Trang chi tiết ---------- */
  function crumb(tab, title) {
    var name = tab === "skills" ? "Skill & Agent" : "Blog";
    return '<div class="crumb-row"><div class="crumb"><a href="' + home[tab] + '">' + esc(name) + "</a> / <b>" + esc(title) + "</b></div>" +
      '<a class="btn" href="' + home[tab] + '">← ' + (tab === "skills" ? "Về kho" : "Về Blog") + "</a></div>";
  }
  function related(tab, data, item) {
    var gid = item.group || item.groups[0];
    var list = data.items.filter(function (x) { return x !== item && inGroup(x, gid); }).slice(0, 3);
    if (!list.length) return "";
    return '<section class="kho-more"><h3>' + (tab === "skills" ? "Cùng nhóm việc" : "Bài cùng chủ đề") + '</h3><div class="kho-grid">' +
      list.map(function (x) { return tab === "skills" ? skillCard(x, data) : postCard(x, data); }).join("") + "</div></section>";
  }
  /* Cách cài chung cho mọi skill. {name} là tên thư mục skill, cũng là tên để gọi lệnh. */
  var COPY_STEP = "Giải nén file ZIP. Tìm thư mục <b>{name}</b> có file SKILL.md bên trong.";
  var AGENTS_DIR = "Chép cả thư mục đó vào <code>~/.agents/skills/</code>. Trên Windows là <code>%USERPROFILE%\\.agents\\skills\\</code>. Chưa có thư mục này thì tạo mới.";
  var PLATFORMS = {
    "claude": {
      name: "Claude web, app", call: "Dùng skill {name}: ",
      steps: [
        "Mở claude.ai, vào <b>Settings › Capabilities</b> và bật quyền chạy mã, tạo file.",
        "Vào <b>Customize › Skills</b>, bấm dấu <b>+</b>, chọn <b>Create skill</b> rồi <b>Upload a skill</b>.",
        "{zip}",
        "Mở cuộc trò chuyện mới và dán câu lệnh mẫu ở phần Cách dùng."
      ]
    },
    "claude-code": {
      name: "Claude Code", call: "/{name} ",
      steps: [
        COPY_STEP,
        "Chép cả thư mục đó vào <code>~/.claude/skills/</code>. Trên Windows là <code>%USERPROFILE%\\.claude\\skills\\</code>. Chưa có thư mục này thì tạo mới.",
        "Mở Claude Code, gõ <code>/{name}</code> kèm yêu cầu. Chưa thấy skill thì chạy <code>/reload-skills</code>."
      ]
    },
    "codex": {
      name: "Codex", call: "${name} ",
      steps: [
        COPY_STEP,
        AGENTS_DIR,
        "Mở Codex, gõ <code>${name}</code> kèm yêu cầu. Trong app ChatGPT trên máy tính thì gõ <code>@</code> rồi chọn skill. Chưa thấy skill thì khởi động lại ứng dụng."
      ]
    },
    "antigravity": {
      name: "Antigravity", call: "/{name} ",
      steps: [
        COPY_STEP,
        AGENTS_DIR + " Codex cũng đọc thư mục này nên chỉ cần chép một lần.",
        "Mở Antigravity, gõ <code>/{name}</code> kèm yêu cầu."
      ]
    }
  };
  var platform = null; /* nền tảng khách chọn gần nhất, giữ khi chuyển sang skill khác */

  function fill(text, name) {
    /* Gói này để SKILL.md ở ngoài cùng, Claude web lại đòi file nằm trong thư mục trùng tên skill */
    var zip = name === "ke-chuyen-ban-hang"
      ? "Giải nén file ZIP, đặt SKILL.md vào thư mục tên <b>{name}</b>, nén lại thư mục đó rồi tải lên. Gạt công tắc để bật skill."
      : "Chọn file ZIP vừa tải về, không cần giải nén. Gạt công tắc để bật skill.";
    return text.replace("{zip}", zip).split("{name}").join(name);
  }
  function pick(s) { return s.platforms.indexOf(platform) >= 0 ? platform : s.platforms[0]; }
  function bullets(list) { return "<ul>" + list.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; }
  function pairs(list, tag, cls) {
    return "<" + tag + ' class="' + cls + '">' + list.map(function (x) {
      return "<li><h4>" + esc(x.t) + "</h4><p>" + esc(x.d) + "</p></li>";
    }).join("") + "</" + tag + ">";
  }
  function installHtml(s) {
    var on = pick(s);
    return '<div class="kho-plats" role="group" aria-label="Chọn công cụ AI bạn dùng">' + s.platforms.map(function (id) {
      return '<button type="button" class="kho-plat" data-plat="' + id + '" aria-pressed="' + (id === on) + '">' + PLATFORMS[id].name + "</button>";
    }).join("") + '</div><ol class="kho-install">' + PLATFORMS[on].steps.map(function (x) { return "<li>" + fill(x, s.name) + "</li>"; }).join("") + "</ol>";
  }
  function promptsHtml(s) {
    var call = fill(PLATFORMS[pick(s)].call, s.name);
    return s.prompts.map(function (x) {
      return '<div class="kho-code kho-prompt"><button type="button" data-kho-copy>Sao chép</button><pre><code>' + esc(call + x) + "</code></pre></div>";
    }).join("");
  }
  function section(id, title, body) {
    return '<section class="rv-sec" id="sp-' + id + '"><h3>' + title + "</h3>" + body + "</section>";
  }
  function renderSkill(s, data) {
    var parts = [
      ["gioi-thieu", "Giới thiệu", s.intro.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("")],
      ["lam-duoc-gi", "Làm được gì", pairs(s.features, "ul", "kho-feats")],
      ["chuan-bi", "Cần chuẩn bị", pairs(s.need, "ul", "kho-needs")],
      ["cai-dat", "Cách cài đặt", '<p>Chọn công cụ AI bạn đang dùng.</p><div data-install>' + installHtml(s) + "</div>" +
        (s.platformNote ? '<p class="kho-note">' + esc(s.platformNote) + "</p>" : "") +
        (s.setup.length ? "<h4>Thiết lập thêm cho skill này</h4><ol class=\"kho-install\">" + s.setup.map(function (x) { return "<li>" + inline(x) + "</li>"; }).join("") + "</ol>" : "")],
      ["cach-dung", "Cách dùng", pairs(s.steps, "ol", "kho-steps") + "<h4>Câu lệnh mẫu</h4><p>Chép một câu, thay phần thông tin của bạn rồi gửi cho AI.</p><div data-prompts>" + promptsHtml(s) + "</div>"],
      ["gioi-han", "Giới hạn cần biết", bullets(s.limits)],
      ["hop-voi-ai", "Hợp với ai", bullets(s.audience)]
    ];
    views.skills.innerHTML = '<div class="wrap kho-detail kho-skills">' + crumb("skills", s.title) +
      '<div class="kho-product">' + cover(s.image, s.title, "").replace(' loading="lazy"', "") + "</span><div>" +
      '<div class="rv-badges"><span class="rv-badge">' + (s.kind === "agent" ? "Agent" : "Skill") + "</span>" +
      s.groups.map(function (g) { return '<span class="rv-badge-o">' + esc(groupName(data, g)) + "</span>"; }).join("") + "</div>" +
      '<h2 class="rv-title">' + esc(s.title) + '</h2><p class="rv-lead">' + esc(s.short) + "</p>" +
      '<div class="kho-io"><div><h3>Bạn đưa vào</h3>' + bullets(s.input) + '</div><div><h3>Bạn nhận về</h3>' + bullets(s.output) + "</div></div>" +
      '<p class="kho-runs"><span>Chạy trên</span>' + s.platforms.map(function (id) { return '<span class="rv-topic">' + PLATFORMS[id].name + "</span>"; }).join("") + "</p>" +
      '<div class="kho-lock"><p>Nằm trong Combo Skill gồm ' + data.items.length + " skill và agent, không bán lẻ.</p>" + packActions() + "</div>" +
      '</div></div><div class="rv-layout"><div>' + parts.map(function (x) { return section(x[0], x[1], x[2]); }).join("") +
      '</div><aside class="rv-side"><nav class="rv-toc" aria-label="Mục trong trang"><h3>Trong trang</h3>' + parts.map(function (x) {
        return '<button type="button" class="rv-toc-link" data-sec="sp-' + x[0] + '">' + x[1] + "</button>";
      }).join("") + "</nav></aside></div>" + related("skills", data, s) + "</div>";
  }
  function renderPost(p, data) {
    var root = views.blog;
    root.innerHTML = '<div class="wrap kho-detail kho-posts">' + crumb("blog", p.title) +
      '<div class="rv-badges"><span class="rv-badge-o">' + esc(groupName(data, p.group)) + "</span></div>" +
      '<h2 class="rv-title">' + esc(p.title) + '</h2><p class="rv-meta"><span>' + esc(p.author) + "</span><span>" + viDate(p.date) + "</span><span>" + p.minutes + " phút đọc</span></p>" +
      '<p class="rv-lead">' + esc(p.excerpt) + '</p><div class="rv-layout"><div>' +
      (p.cover ? '<img class="kho-post-cover" src="' + esc(p.cover) + '" alt="">' : "") +
      '<article class="kho-article"><p>Đang tải bài viết...</p></article></div><aside class="rv-side"></aside></div>' + related("blog", data, p) + "</div>";
    fetch("assets/blog/" + p.slug + ".md").then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    }).then(function (text) {
      if (current.slug !== p.slug) return;
      var article = root.querySelector(".kho-article");
      article.innerHTML = markdown(text.split("\n"));
      var heads = article.querySelectorAll(":scope > h3");
      if (heads.length > 1) {
        root.querySelector(".rv-side").innerHTML = '<nav class="rv-toc"><h3>Trong bài</h3>' + Array.prototype.map.call(heads, function (h, i) {
          return '<button type="button" class="rv-toc-link" data-head="' + i + '">' + esc(h.textContent) + "</button>";
        }).join("") + "</nav>";
      }
    }).catch(function () {
      if (current.slug === p.slug) root.querySelector(".kho-article").innerHTML = "<p>Chưa tải được bài viết. Kiểm tra kết nối mạng rồi mở lại bài.</p>";
    });
  }

  /* ---------- Điều hướng ---------- */
  function show(tab, slug) {
    var leavingList = current.tab === tab && !current.slug && slug;
    if (leavingList) listScroll[tab] = window.scrollY;
    var backToList = current.tab === tab && current.slug && !slug;
    current = { tab: tab, slug: slug };
    showKhoView(tab);
    if (!window[sources[tab].name]) views[tab].innerHTML = message("Đang tải...");
    load(tab).then(function (data) {
      if (current.tab !== tab || current.slug !== slug) return;
      var item = slug && bySlug(data, slug);
      if (item) (tab === "skills" ? renderSkill : renderPost)(item, data);
      else { current.slug = null; renderList(tab, data); }
      document.title = (item ? item.title : tab === "skills" ? "Kho Skill & Agent" : "Blog AI") + " · " + SITE;
      window.scrollTo({ top: backToList ? listScroll[tab] : 0, behavior: "instant" });
    }).catch(function () {
      if (current.tab === tab) views[tab].innerHTML = message("Chưa tải được nội dung. Kiểm tra kết nối mạng rồi mở lại trang.");
    });
  }
  function parse(hash) {
    var m = hash.match(/^#\/(skill-agent|blog)(?:\/([\w-]+))?\/?$/);
    return m && { tab: m[1] === "blog" ? "blog" : "skills", slug: m[2] || null };
  }
  function go(hash) {
    /* pushState không phát hashchange nên tự gọi show; trong khung nhúng pushState có thể bị chặn */
    try { if (location.hash !== hash) history.pushState(null, "", hash); } catch (e) {}
    var target = parse(hash);
    show(target.tab, target.slug);
  }

  window.TramKho = {
    route: function (hash) {
      var target = parse(hash);
      if (target) show(target.tab, target.slug);
      return !!target;
    },
    setActive: function (which) {
      ["skills", "blog"].forEach(function (tab) {
        views[tab].hidden = which !== tab;
        tabs[tab].classList.toggle("active", which === tab);
        /* Điện thoại: hàng tab cuộn ngang, kéo tab đang mở vào giữa */
        if (which === tab) tabs[tab].parentNode.scrollLeft = tabs[tab].offsetLeft - (tabs[tab].parentNode.clientWidth - tabs[tab].offsetWidth) / 2;
      });
      if (!sources[which] && current.tab) {
        current = { tab: null, slug: null };
        document.title = siteTitle;
      }
    }
  };

  tabs.skills.addEventListener("click", function () { go(home.skills); });
  tabs.blog.addEventListener("click", function () { go(home.blog); });
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#/skill-agent"],a[href^="#/blog"]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    go(a.getAttribute("href"));
  });
  ["skills", "blog"].forEach(function (tab) {
    var root = views[tab], f = filters[tab];
    root.addEventListener("input", function (e) {
      if (!e.target.matches("[data-search]")) return;
      f.q = e.target.value.trim();
      f.page = 1;
      renderResults(tab, window[sources[tab].name]);
    });
    root.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      if (b.classList.contains("kho-filter")) {
        var key = b.getAttribute("data-key"), value = b.getAttribute("data-value");
        /* Bấm lại bộ lọc loại đang chọn thì bỏ chọn */
        f[key] = key === "kind" && f.kind === value ? "all" : value;
        f.page = 1;
        renderResults(tab, window[sources[tab].name]);
      } else if (b.hasAttribute("data-page")) {
        f.page += Number(b.getAttribute("data-page"));
        renderResults(tab, window[sources[tab].name]);
        root.querySelector(".kho-layout").scrollIntoView({ block: "start" });
      } else if (b.hasAttribute("data-plat")) {
        platform = b.getAttribute("data-plat");
        var item = bySlug(window[sources.skills.name], current.slug);
        root.querySelector("[data-install]").innerHTML = installHtml(item);
        root.querySelector("[data-prompts]").innerHTML = promptsHtml(item);
        root.querySelector('[data-plat="' + platform + '"]').focus();
      } else if (b.hasAttribute("data-sec")) {
        document.getElementById(b.getAttribute("data-sec")).scrollIntoView({ behavior: "smooth" });
      } else if (b.hasAttribute("data-head")) {
        root.querySelectorAll(".kho-article > h3")[b.getAttribute("data-head")].scrollIntoView({ behavior: "smooth" });
      } else if (b.hasAttribute("data-kho-copy")) {
        navigator.clipboard.writeText(b.parentNode.querySelector("code").textContent).then(function () {
          b.textContent = "Đã sao chép";
          setTimeout(function () { b.textContent = "Sao chép"; }, 1800);
        });
      }
    });
    /* Ảnh không tải được thì để lộ nền có tên nhóm phía sau */
    root.addEventListener("error", function (e) {
      if (e.target.tagName !== "IMG") return;
      if (e.target.classList.contains("kho-post-cover")) e.target.classList.add("failed");
      else if (e.target.closest(".kho-cover")) e.target.remove();
    }, true);
  });
})();
