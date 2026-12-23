/* Bộ máy chuyển ngôn ngữ VI / EN cho Git Library.
   Nguyên tắc: luôn lưu lại nguyên văn tiếng Việt của từng nút chữ và thuộc tính,
   khi chuyển sang EN thì thay bằng bản dịch trong từ điển GL_I18N_EN,
   khi chuyển lại VI thì khôi phục nguyên văn, không tải lại trang. */
(function () {
  var EN = window.GL_I18N_EN || {};
  var ATTR = window.GL_I18N_ATTR || {};
  var ATTRS = ["placeholder", "aria-label", "title", "alt"];
  var cur = "vi";
  try { var s = localStorage.getItem("gl-lang"); if (s === "en" || s === "vi") cur = s; } catch (e) {}
  var origText = new WeakMap();
  var origAttr = new WeakMap();
  var applying = false;

  function norm(t) { return t.replace(/\s+/g, " ").trim(); }
  function lookup(core) { return Object.prototype.hasOwnProperty.call(EN, core) ? EN[core] : null; }
  /* Đổi định dạng số kiểu Việt Nam sang kiểu tiếng Anh:
     "562.700" thành "562,700", "55,9" thành "55.9", "2,5K" thành "2.5K", "1.234,5" thành "1,234.5". */
  function enCount(s) {
    var suffix = "", m = String(s).match(/^(.+?)([KkMm]\+?|\+)$/);
    if (m) { s = m[1]; suffix = m[2]; }
    if (s.indexOf(",") >= 0) {
      var parts = s.split(",");
      s = parts[0].replace(/\./g, ",") + "." + parts.slice(1).join("");
    } else if (/^\d{1,3}(\.\d{3})+$/.test(s)) {
      s = s.replace(/\./g, ",");
    }
    return s + suffix;
  }
  function enDate(s) {
    var d = String(s).match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    return d ? d[2] + "/" + d[1] + "/" + d[3] : s;
  }

  var RULES = [
    [/^([\d.,]+) sao$/, function (m) { return enCount(m[1]) + " stars"; }],
    [/^(\d{1,3}(?:\.\d{3})+)$/, function (m) { return enCount(m[1]); }],
    [/^(\d{2})\/(\d{2})\/(\d{4})$/, function (m) { return m[2] + "/" + m[1] + "/" + m[3]; }],
    [/^([\d]+(?:[.,]\d+)?)%$/, function (m) { return enCount(m[1]) + "%"; }],
    [/^· ([\d.]+) sao$/, function (m) { return "· " + enCount(m[1]) + " stars"; }],
    [/^· (\d{2})\/(\d{2})\/(\d{4})$/, function (m) { return "· " + m[2] + "/" + m[1] + "/" + m[3]; }],
    [/^· ([\d.,]+)%$/, function (m) { return "· " + enCount(m[1]) + "%"; }],
    [/^([\d.]+) · ([\d,]+)%$/, function (m) { return enCount(m[1]) + " · " + enCount(m[2]) + "%"; }],
    [/^repo · ([\d,]+)%$/, function (m) { return "repos · " + enCount(m[1]) + "%"; }],
    [/^(.+?) ·$/, function (m) { var t = lookup(m[1]); return t ? t + " ·" : null; }],
    [/^Chương (\d+) · (\d+) bài học$/, function (m) { return "Chapter " + m[1] + " · " + m[2] + " lessons"; }],
    [/^Thời lượng ([\d:]+)$/, function (m) { return "Duration " + m[1]; }],
    [/^Bài ([\d.]+) của lộ trình$/, function (m) { return "Lesson " + m[1] + " of the roadmap"; }],
    [/^Tên gốc: (.+)$/, function (m) { return "Original title: " + m[1]; }],
    [/^(\d+)\. (.+)$/, function (m) { var t = lookup(m[2]); return t ? m[1] + ". " + t : null; }],
    [/^Đang hiện ([\d.]+) \/ 101\+ mục$/, function (m) { return "Showing " + enCount(m[1]) + " / 101+ items"; }],
    [/^Đang hiện ([\d.]+) quy trình \+ ([\d.]+) prompt bổ sung thuộc ([\d.]+) ngành nghề\. Bấm vào từng mục để xem bước làm, prompt và ví dụ, bấm 'Đào sâu ngành này' để xem bản đồ việc và lộ trình 30 ngày\.$/, function (m) { return "Showing " + enCount(m[1]) + " workflows + " + enCount(m[2]) + " extra prompts across " + enCount(m[3]) + " industries. Click each item to see the steps, prompt and example, click 'Go deep on this industry' to see the work map and the 30-day roadmap."; }],
    [/^Đang hiện ([\d.]+) \/ ([\d.]+) mục\. Bấm vào tên để mở repo trên GitHub\. Trước khi cài skill cộng đồng, đọc kỹ mục an toàn ở đầu phần này\.$/, function (m) { return "Showing " + enCount(m[1]) + " / " + enCount(m[2]) + " items. Click a name to open the repo on GitHub. Before installing a community skill, read the safety section at the top of this part carefully."; }],
    [/^★ ([\d.,KkMm+]+) sao$/, function (m) { return "★ " + enCount(m[1]) + " stars"; }],
    [/^★ ([\d.,KkMm+]+)$/, function (m) { return "★ " + enCount(m[1]); }],
    [/^(\d+,\d+[KkMm]\+?)$/, function (m) { return enCount(m[1]); }],
    [/^([\d.,KkMm+]+) fork$/, function (m) { return enCount(m[1]) + " forks"; }],
    [/^([\d.]+) repo phù hợp$/, function (m) { return enCount(m[1]) + " matching repos"; }],
    [/^Trang ([\d/]+)$/, function (m) { return "Page " + m[1]; }],
    [/^Toàn bộ thư viện · ([\d.]+) repo$/, function (m) { return "Full library · " + enCount(m[1]) + " repos"; }],
    [/^([\d.]+) chủ đề · ([\d.]+) nhóm$/, function (m) { return enCount(m[1]) + " topics · " + enCount(m[2]) + " groups"; }],
    [/^([\d.]+) nhóm lớn gồm ([\d.]+) chủ đề\.$/, function (m) { return enCount(m[1]) + " large groups covering " + enCount(m[2]) + " topics. "; }],
    [/^Thuộc chủ đề · (.+)$/, function (m) { var t = lookup(m[1]); return "Topic · " + (t || m[1]); }],
    [/^Repo cùng chủ đề · (.+)$/, function (m) { var t = lookup(m[1]); return "Repos in this topic · " + (t || m[1]); }],
    [/^Tạo năm (\d{4})$/, function (m) { return "Created in " + m[1]; }],
    [/^Nhánh mặc định: (.+)$/, function (m) { return "Default branch: " + m[1]; }],
    [/^Vào thư viện: (.+)$/, function (m) { return "Added to library: " + enDate(m[1]); }],
    [/^khoảng (\d+) phút$/, function (m) { return "about " + m[1] + " minutes"; }],
    [/^([\d.,]+) phút$/, function (m) { return enCount(m[1]) + " minutes"; }],
    [/^Chương (\d+): (.+)$/, function (m) { var t = lookup(m[2]); return "Chapter " + m[1] + ": " + (t || m[2]); }],
    [/^Chương (\d+)\. (.+)$/, function (m) { var t = lookup(m[2]); return "Chapter " + m[1] + ". " + (t || m[2]); }],
    [/^Chương (\d+)$/, function (m) { return "Chapter " + m[1]; }],
    [/^Bài (\d+)$/, function (m) { return "Lesson " + m[1]; }],
    [/^Tìm thấy ([\d.]+) bài học khớp với “(.+)”$/, function (m) { return "Found " + enCount(m[1]) + " lessons matching “" + m[2] + "”"; }],
    [/^(\d+) mục · ([\d.]+) từ · (\d+) ảnh$/, function (m) { return m[1] + " sections · " + enCount(m[2]) + " words · " + m[3] + " images"; }],
    [/^(\d+) mục · ([\d.]+) từ$/, function (m) { return m[1] + " sections · " + enCount(m[2]) + " words"; }],
    [/^(\d+) mục$/, function (m) { return m[1] + " sections"; }],
    [/^([\d.]+) từ$/, function (m) { return enCount(m[1]) + " words"; }],
    [/^(\d+) ảnh$/, function (m) { return m[1] + " images"; }],
    [/^(\d+) skill và (\d+) agent nằm chung trong một gói\. Mua một lần, nhận một mã, nhập mã là mở khóa tất cả\.$/, function (m) { return m[1] + " skills and " + m[2] + " agents in a single bundle. Buy once, get one code, enter it and everything unlocks."; }],
    [/^Sản phẩm này nằm trong gói trọn bộ (\d+) skill và agent, không bán lẻ\.$/, function (m) { return "This product is part of the bundle of " + m[1] + " skills and agents. It is not sold separately."; }],
    [/^(\d+) ([^0-9].+)$/, function (m) { var t = lookup(m[2]); return t ? m[1] + " " + t : null; }],
    [/^(.+) · ([\d:]+) · Chuyên đề (\d+)\/(\d+)$/, function (m) { var t = lookup(m[1]); return (t || m[1]) + " · " + m[2] + " · Topic " + m[3] + "/" + m[4]; }],
    [/^(.+) · ([\d.]+) repo$/, function (m) { var t = lookup(m[1]); return t ? t + " · " + m[2] + " repos" : null; }]
  ];
  if (window.GL_I18N_RULES) RULES = RULES.concat(window.GL_I18N_RULES); /* luật riêng của từng trang */

  var ATTR_RULES = [
    [/^Xem phong cách (.+)$/, function (m) { var t = lookup(m[1]); return "View the style " + (t || m[1]); }],
    [/^(.+ sao): ([\d.]+) repo$/, function (m) { var t = lookup(m[1]); return t ? t + ": " + enCount(m[2]) + " repos" : null; }],
    [/^Phát phim mẫu phong cách (.+)$/, function (m) { var t = lookup(m[1]); return "Play the sample film in the style " + (t || m[1]); }],
    [/^Xem giới thiệu (.+)$/, function (m) { return "View the introduction of " + m[1]; }],
    [/^Ảnh giới thiệu repo (.+) trên GitHub$/, function (m) { return "Introduction image of repo " + m[1] + " on GitHub"; }],
    [/^Ảnh giới thiệu repo (.+)$/, function (m) { return "Introduction image of repo " + m[1]; }],
    [/^Mở repo (.+) trên GitHub$/, function (m) { return "Open repo " + m[1] + " on GitHub"; }],
    [/^Ảnh xem trước của repo (.+)$/, function (m) { return "Preview image of repo " + m[1]; }],
    [/^Mở mục lục chủ đề, nhóm (.+)$/, function (m) { var t = lookup(m[1]); return "Open the topic index, group " + (t || m[1]); }]
  ];

  function translateCore(core, rules) {
    var hit = lookup(core);
    if (hit !== null) return hit;
    for (var i = 0; i < rules.length; i++) {
      var m = core.match(rules[i][0]);
      if (m) { var out = rules[i][1](m); if (out) return out; }
    }
    return null;
  }
  function translateTextValue(v) {
    var lead = v.match(/^\s*/)[0], trail = v.match(/\s*$/)[0];
    var core = norm(v);
    if (!core) return null;
    var t = translateCore(core, RULES);
    return t === null ? null : lead + t + trail;
  }
  function translateAttrValue(v) {
    var core = norm(v);
    if (!core) return null;
    if (Object.prototype.hasOwnProperty.call(ATTR, core)) return ATTR[core];
    var t = translateCore(core, ATTR_RULES);
    if (t !== null) return t;
    return translateCore(core, RULES);
  }

  function skipNode(node) {
    var el = node.parentElement;
    while (el) {
      if (el.tagName === "SCRIPT" || el.tagName === "STYLE" || el.tagName === "NOSCRIPT") return true;
      if (el.id === "langToggle") return true;
      el = el.parentElement;
    }
    return false;
  }
  function processTextNode(node) {
    if (skipNode(node)) return;
    if (cur === "en") {
      /* Luôn dịch từ nguyên văn tiếng Việt đã lưu, không dịch từ bản đã dịch:
         các luật hoán đổi như ngày tháng (30/11/2026 thành 11/30/2026) nếu dịch qua lại
         sẽ tự kích hoạt vô hạn qua MutationObserver. */
      var orig;
      if (origText.has(node)) {
        orig = origText.get(node);
        var storedT = translateTextValue(orig);
        if (node.nodeValue !== orig && node.nodeValue !== storedT) { origText.set(node, node.nodeValue); orig = node.nodeValue; }
      } else {
        origText.set(node, node.nodeValue);
        orig = node.nodeValue;
      }
      var t = translateTextValue(orig);
      if (t !== null && t !== node.nodeValue) node.nodeValue = t;
    } else {
      if (origText.has(node)) {
        var o = origText.get(node);
        if (node.nodeValue !== o) node.nodeValue = o;
      }
    }
  }
  function processAttrs(el) {
    if (!el || el.nodeType !== 1) return;
    if (el.id === "langToggle") return;
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      if (!el.hasAttribute || !el.hasAttribute(a)) continue;
      var store = origAttr.get(el);
      if (cur === "en") {
        if (!store) { store = {}; origAttr.set(el, store); }
        if (!(a in store)) store[a] = el.getAttribute(a);
        var curVal = el.getAttribute(a);
        var storedT = translateAttrValue(store[a]);
        if (curVal !== store[a] && curVal !== storedT) store[a] = curVal;
        var t = translateAttrValue(store[a]);
        if (t !== null && t !== curVal) el.setAttribute(a, t);
      } else if (store && (a in store)) {
        if (el.getAttribute(a) !== store[a]) el.setAttribute(a, store[a]);
      }
    }
  }
  function processRoot(root) {
    if (!root) return;
    applying = true;
    try {
      if (root.nodeType === 3) { processTextNode(root); return; }
      if (root.nodeType !== 1 && root.nodeType !== 9) return;
      var scope = root.nodeType === 9 ? root.body : root;
      if (!scope) return;
      processAttrs(scope);
      var tw = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, null);
      var nodes = [], n;
      while ((n = tw.nextNode())) nodes.push(n);
      for (var i = 0; i < nodes.length; i++) processTextNode(nodes[i]);
      if (scope.querySelectorAll) {
        var els = scope.querySelectorAll("[placeholder],[aria-label],[title],[alt]");
        for (var j = 0; j < els.length; j++) processAttrs(els[j]);
      }
      if (cur === "en") { var tt = lookup(norm(document.title)); if (tt) document.title = tt; }
      else if (window.GL_TITLE_VI) document.title = window.GL_TITLE_VI;
    } finally { applying = false; }
  }

  function updateToggle() {
    var btn = document.getElementById("langToggle");
    if (!btn) return;
    var opts = btn.querySelectorAll(".lang-opt");
    for (var i = 0; i < opts.length; i++) {
      var on = opts[i].getAttribute("data-lang-opt") === cur;
      if (on) opts[i].classList.add("active"); else opts[i].classList.remove("active");
    }
    btn.setAttribute("aria-label", cur === "en" ? "Switch language, chuyển ngôn ngữ" : "Chuyển ngôn ngữ, switch language");
  }
  function setLang(l, save) {
    cur = l;
    document.documentElement.setAttribute("lang", l);
    document.documentElement.setAttribute("data-lang", l);
    if (save) { try { localStorage.setItem("gl-lang", l); } catch (e) {} }
    updateToggle();
    processRoot(document);
  }

  window.GL_TITLE_VI = document.title;
  var btn = document.getElementById("langToggle");
  /* Nếu script gắn sớm ngay sau header đã gắn nút (data-gl-early) thì không gắn thêm ở đây,
     tránh một lần bấm bị xử lý hai lần. Script gắn sớm sẽ gọi GL_setLang khi bộ máy đã sẵn sàng. */
  if (btn && !btn.hasAttribute("data-gl-early")) btn.addEventListener("click", function () { setLang(cur === "en" ? "vi" : "en", true); });
  updateToggle();
  if (cur === "en") processRoot(document);

  var mo = new MutationObserver(function (muts) {
    if (applying || cur !== "en") return;
    for (var i = 0; i < muts.length; i++) {
      var mu = muts[i];
      if (mu.type === "characterData") processTextNode(mu.target);
      else for (var j = 0; j < mu.addedNodes.length; j++) processRoot(mu.addedNodes[j]);
    }
  });
  mo.observe(document.body, { childList: true, subtree: true, characterData: true });
  window.GL_setLang = setLang;
  window.GL_lang = function () { return cur; };
})();
