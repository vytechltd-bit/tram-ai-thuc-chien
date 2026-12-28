/* Trang Combo Skill.
   Repo này công khai: KHÔNG đặt mã, link Google Drive hay nội dung trả phí ở đây.
   Trình duyệt chỉ hỏi máy chủ, máy chủ quyết định có mở khóa hay không:
     GET    /api/kho      -> 200 {khach, hetHan} nếu cookie phiên còn hạn, 401 nếu chưa nhập mã,
                          403 mã bị khóa, 410 hết hạn
     POST   /api/mo-khoa  {ma} -> 200 {khach, hetHan} và đặt cookie httpOnly;
                          404 sai mã, 403 mã bị khóa, 409 quá số máy, 410 hết hạn, 429 thử quá nhiều
     POST   /api/tai      {slug} hoặc {tatCa: true} -> 200 {url} là link tải tạm, hết hạn sau ít phút
     DELETE /api/kho      -> 200 {} và xóa cookie phiên
     POST   /api/don      {lienHe} -> 200 thông tin chuyển khoản, kèm {guiEmail} nếu mã sẽ gửi qua email;
                          400 liên hệ sai dạng, 503 chưa mở bán
     GET    /api/don?qr=1 -> 200 ảnh QR của đơn đang có, để khách lưu về máy
     GET    /api/don      -> 200 đơn đang có, kèm {ma} khi tiền đã về; 404 chưa có đơn
*/
(function () {
  "use strict";

  var GOI = window.TRAM_GOI;

  var LOI = {
    404: "Mã này không đúng. Bạn kiểm tra lại từng ký tự, hoặc dán nguyên mã từ tin nhắn.",
    403: "Mã này đang bị khóa. Bạn nhắn Zalo để Trạm AI kiểm tra giúp.",
    409: "Mã này đã dùng đủ số máy cho phép. Bạn nhắn Zalo để được gỡ máy cũ.",
    410: "Mã này đã hết hạn. Bạn nhắn Zalo để gia hạn.",
    429: "Bạn đã thử quá nhiều lần. Vui lòng đợi ít phút rồi thử lại."
  };
  var LOI_CHUNG = "Chưa kết nối được hệ thống mã. Bạn thử lại sau, hoặc nhắn Zalo để được hỗ trợ.";

  var KHO = window.TRAM_SKILLS || { groups: [], items: [] };
  var daMo = false, nhomDangChon = "all";
  function $(id) { return document.getElementById(id); }

  function goi(duong, cach, than) {
    return fetch(duong, {
      method: cach,
      credentials: "same-origin",
      headers: than ? { "Content-Type": "application/json" } : {},
      body: than ? JSON.stringify(than) : undefined
    }).then(function (r) {
      /* API luôn trả JSON. Trang 404 dạng HTML nghĩa là máy chủ chưa có API, không phải khách nhập sai. */
      var laApi = (r.headers.get("content-type") || "").indexOf("application/json") === 0;
      if (!r.ok || !laApi) { var e = new Error("HTTP " + r.status); e.status = laApi ? r.status : 0; throw e; }
      return r.json();
    });
  }

  function tao(the, lop, chu) {
    var el = document.createElement(the);
    if (lop) el.className = lop;
    if (chu != null) el.textContent = chu;
    return el;
  }
  function dienHoacCho(el, giaTri, nhan) {
    el.textContent = "";
    if (giaTri) el.textContent = giaTri; else el.appendChild(tao("span", "cho", nhan));
  }
  function bao(el, chu, loai) { el.textContent = chu; el.className = "msg" + (loai ? " " + loai : ""); }

  function tien(n) { return Number(n).toLocaleString("vi-VN") + "đ"; }

  /* ---------- Phần giới thiệu gói ---------- */
  var tong = KHO.items.length;
  var soAgent = KHO.items.filter(function (x) { return x.kind === "agent"; }).length;
  document.querySelectorAll("[data-tong]").forEach(function (el) { el.textContent = tong; });
  dienHoacCho($("tenGoi"), GOI.ten, "Tên gói: chờ chốt");
  dienHoacCho($("gia"), GOI.gia && tien(GOI.gia), "Giá: chờ chốt");
  if (GOI.gia && GOI.giaGoc > GOI.gia) {
    $("giaGoc").textContent = tien(GOI.giaGoc);
    $("giam").textContent = "-" + Math.round((1 - GOI.gia / GOI.giaGoc) * 100) + "%";
    $("giaCu").hidden = $("uuDai").hidden = false;
  }
  [(tong - soAgent) + " skill và " + soAgent + " AI agent", GOI.thoiHan || "Thời hạn: chờ chốt", "Tải từng món hoặc cả kho trong một file"]
    .concat(KHO.groups.map(function (g) {
      return g.name + ": " + KHO.items.filter(function (x) { return x.groups.indexOf(g.id) > -1; }).length + " sản phẩm";
    }))
    .forEach(function (dong) { $("trongGoi").appendChild(tao("li", "", dong)); });

  /* Xen kẽ ảnh từ khắp danh mục để bức tường ảnh không lặp một kiểu */
  for (var i = 0; i < Math.min(25, tong); i++) {
    var anh = tao("img");
    anh.src = KHO.items[(i * 7) % tong].image;
    anh.alt = "";
    $("wall").appendChild(anh);
  }

  /* ---------- Thư viện ---------- */
  var KHOA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';

  function boDau(s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d"); }

  function veNhom() {
    [{ id: "all", name: "Tất cả" }].concat(KHO.groups).forEach(function (g) {
      var so = g.id === "all" ? tong : KHO.items.filter(function (x) { return x.groups.indexOf(g.id) > -1; }).length;
      var b = tao("button", "", g.name);
      b.type = "button";
      b.setAttribute("aria-pressed", g.id === nhomDangChon);
      b.appendChild(tao("span", "", so));
      b.addEventListener("click", function () {
        nhomDangChon = g.id;
        Array.prototype.forEach.call($("nhom").children, function (c) { c.setAttribute("aria-pressed", c === b); });
        veLuoi();
      });
      $("nhom").appendChild(b);
    });
  }

  function veLuoi() {
    var tim = boDau($("tim").value.trim()), luoi = $("luoi");
    var ds = KHO.items.filter(function (x) {
      return (nhomDangChon === "all" || x.groups.indexOf(nhomDangChon) > -1) &&
        (!tim || boDau(x.title + " " + x.short).indexOf(tim) > -1);
    });
    $("dem").textContent = ds.length + " sản phẩm";
    luoi.textContent = "";
    if (!ds.length) { luoi.appendChild(tao("p", "empty", "Không có sản phẩm nào khớp. Bạn thử từ khóa khác hoặc chọn Tất cả.")); return; }
    ds.forEach(function (x) {
      var the = tao("article", "item"), pic = tao("div", "pic"), body = tao("div", "body");
      var img = tao("img"); img.src = x.image; img.alt = ""; img.loading = "lazy";
      pic.appendChild(img);
      pic.appendChild(tao("span", "tag", x.kind === "agent" ? "AI Agent" : "Skill"));
      var h = tao("h3"), link = tao("a", "", x.title);
      link.href = "thu-vien.html#/skill-agent/" + x.slug;
      h.appendChild(link);
      body.appendChild(h);
      body.appendChild(tao("p", "", x.short));
      var nut;
      if (daMo) {
        nut = tao("button", "act on", "Tải về");
        nut.type = "button";
        nut.setAttribute("aria-label", "Tải về " + x.title);
        nut.addEventListener("click", function () { tai(nut, { slug: x.slug }, x.title); });
      } else {
        nut = tao("a", "act");
        nut.href = "#nhap-ma";
        nut.innerHTML = KHOA;
        nut.appendChild(document.createTextNode("Mở bằng mã"));
        nut.setAttribute("aria-label", "Mở bằng mã: " + x.title);
      }
      body.appendChild(nut);
      the.appendChild(pic); the.appendChild(body);
      luoi.appendChild(the);
    });
  }

  /* ---------- Nhập mã ---------- */
  /* Mã có dạng TRAM + 12 ký tự. Khách dán kiểu gì cũng đưa về TRAM-XXXX-XXXX-XXXX. */
  function chuanHoa(s) {
    var c = s.toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (c.indexOf("TRAM") === 0) c = c.slice(4);
    c = c.slice(0, 12);
    return c ? "TRAM-" + c.match(/.{1,4}/g).join("-") : "";
  }
  /* Chỉ định dạng khi khách dán hoặc rời ô, để con trỏ không nhảy lúc đang gõ */
  $("ma").addEventListener("blur", function () { this.value = chuanHoa(this.value); });
  $("ma").addEventListener("paste", function () {
    var o = this; setTimeout(function () { o.value = chuanHoa(o.value); }, 0);
  });
  $("ma").addEventListener("input", function () { this.removeAttribute("aria-invalid"); bao($("thongBao"), ""); });

  $("formMa").addEventListener("submit", function (e) {
    e.preventDefault();
    var o = $("ma"), nut = $("nutMo"), ma = chuanHoa(o.value);
    o.value = ma;
    if (ma.length !== 19) {
      o.setAttribute("aria-invalid", "true");
      bao($("thongBao"), ma ? "Mã còn thiếu ký tự. Mã đủ có dạng TRAM-XXXX-XXXX-XXXX." : "Bạn chưa nhập mã.", "bad");
      o.focus();
      return;
    }
    nut.disabled = true; nut.textContent = "Đang kiểm tra";
    bao($("thongBao"), "");
    goi("/api/mo-khoa", "POST", { ma: ma }).then(function (d) {
      o.value = "";
      moKhoa(d);
      window.scrollTo(0, 0);
      $("tieuDeMo").focus({ preventScroll: true });
    }).catch(function (err) {
      if (LOI[err.status]) o.setAttribute("aria-invalid", "true");
      bao($("thongBao"), LOI[err.status] || LOI_CHUNG, "bad");
    }).then(function () { nut.disabled = false; nut.textContent = "Mở khóa"; });
  });

  function moKhoa(d) {
    daMo = true;
    $("banHang").hidden = true;
    $("daMo").hidden = false;
    $("tieuDeKho").textContent = "Tải từng sản phẩm";
    var ngay = d.hetHan ? "Mã dùng đến " + new Date(d.hetHan).toLocaleDateString("vi-VN") + ". " : "";
    $("thongTinMa").textContent = (d.khach ? "Chào " + d.khach + ". " : "") + ngay + "Bạn tải được cả " + tong + " sản phẩm. Lần sau vào lại trên máy này không cần nhập mã.";
    veLuoi();
  }
  function khoaLai() {
    daMo = false;
    $("banHang").hidden = false;
    $("daMo").hidden = true;
    $("tieuDeKho").textContent = "Tất cả sản phẩm trong gói";
    veLuoi();
  }

  function tai(nut, than, ten) {
    var chu = than.tatCa ? "Tải cả kho trong một file" : "Tải về", tb = $("thongBaoTai");
    nut.disabled = true; nut.textContent = "Đang lấy file";
    goi("/api/tai", "POST", than).then(function (d) {
      bao(tb, "Đang tải: " + ten + ".", "ok");
      location.assign(d.url);
    }).catch(function (err) {
      if (err.status === 401 || err.status === 403 || err.status === 410) {
        khoaLai();
        bao($("thongBao"), LOI[err.status] || "Phiên đã hết. Bạn nhập lại mã để tải tiếp.", "bad");
        $("nhap-ma").scrollIntoView();
        return;
      }
      bao(tb, LOI[err.status] && err.status !== 404 ? LOI[err.status] : "Chưa tải được " + ten + ". Bạn thử lại sau ít phút.", "bad");
      tb.scrollIntoView({ block: "center" });
    }).then(function () { nut.disabled = false; nut.textContent = chu; });
  }
  $("taiHet").addEventListener("click", function () { tai(this, { tatCa: true }, "cả kho"); });
  $("thoat").addEventListener("click", function () {
    goi("/api/kho", "DELETE").then(function () { khoaLai(); window.scrollTo(0, 0); })
      .catch(function () { bao($("thongBaoTai"), "Chưa thoát được. Bạn thử lại.", "bad"); });
  });

  /* ---------- Mua gói: chuyển khoản QR, tiền về thì hiện mã ---------- */
  var hen = null, maMoi = "", donNay = null, anhQR = null;
  var LIEN_HE_SAI = "Bạn kiểm tra lại: số Zalo gồm 10 số, hoặc email dạng ten@gmail.com.";
  function hienBuoc(id) {
    ["buocLienHe", "buocQR", "buocMa"].forEach(function (b) { $(b).hidden = b !== id; });
    $("muaHang").hidden = !id;
  }
  function hienDon(d) {
    clearTimeout(hen);
    if (d.ma) {
      maMoi = d.ma;
      $("maMoi").textContent = d.ma;
      hienBuoc("buocMa");
      return;
    }
    if (!donNay || donNay.qr !== d.qr) { $("qr").src = d.qr; layAnhQR(); }
    donNay = d;
    if (d.guiEmail) $("thongBaoEmail").hidden = false;
    $("ckTien").textContent = tien(d.soTien - d.daNhan);
    $("ckNganHang").textContent = d.nganHang;
    $("ckSo").textContent = d.soTaiKhoan;
    $("ckTen").textContent = d.chuTaiKhoan;
    $("ckNoiDung").textContent = d.noiDung;
    bao($("thongBaoDon"), d.daNhan > 0
      ? "Đã nhận " + tien(d.daNhan) + ", còn thiếu " + tien(d.soTien - d.daNhan) + ". Bạn chuyển bù với đúng nội dung trên."
      : "Đang chờ tiền về. Mã sẽ tự hiện ở đây, bạn cứ để trang mở.", d.daNhan > 0 ? "bad" : "");
    hienBuoc("buocQR");
    hen = setTimeout(xemDon, 5000);
  }
  function xemDon() {
    if (daMo) return;
    /* Tab đang ẩn thì tạm dừng hỏi, mở lại tab sẽ hỏi ngay */
    if (document.hidden) { hen = setTimeout(xemDon, 5000); return; }
    goi("/api/don", "GET").then(hienDon).catch(function () { hen = setTimeout(xemDon, 15000); });
  }
  $("nutMua").addEventListener("click", function () {
    if (!GOI.gia || !GOI.thoiHan) { bao($("thongBaoMua"), "Gói chưa mở bán. Bạn nhắn Zalo để được báo khi có.", "bad"); return; }
    var nut = this;
    nut.disabled = true;
    goi("/api/don", "GET").then(hienDon).catch(function () { hienBuoc("buocLienHe"); $("lienHe").focus({ preventScroll: true }); })
      .then(function () { nut.disabled = false; $("muaHang").scrollIntoView({ block: "center" }); });
  });
  $("buocLienHe").addEventListener("submit", function (e) {
    e.preventDefault();
    var o = $("lienHe"), nut = $("nutTaoDon"), lh = GOI.chuanLienHe(o.value);
    if (!lh) {
      o.setAttribute("aria-invalid", "true");
      bao($("thongBaoLienHe"), o.value.trim() ? LIEN_HE_SAI : "Bạn nhập số Zalo hoặc email để được cấp lại mã khi cần.", "bad");
      o.focus();
      return;
    }
    nut.disabled = true;
    goi("/api/don", "POST", { lienHe: lh }).then(hienDon).catch(function (err) {
      bao($("thongBaoLienHe"), err.status === 429 ? LOI[429] : "Chưa tạo được đơn. Bạn thử lại, hoặc nhắn Zalo để được hỗ trợ.", "bad");
    }).then(function () { nut.disabled = false; });
  });
  $("lienHe").addEventListener("input", function () { this.removeAttribute("aria-invalid"); });

  $("chepMa").addEventListener("click", function () {
    var nut = this;
    navigator.clipboard.writeText(maMoi).then(function () { nut.textContent = "Đã sao chép"; })
      .catch(function () { nut.textContent = "Bạn bôi đen mã để chép"; });
  });
  document.querySelectorAll("[data-chep]").forEach(function (nut) {
    nut.addEventListener("click", function () {
      var chu = { tien: String(donNay.soTien - donNay.daNhan), so: donNay.soTaiKhoan, noiDung: donNay.noiDung }[nut.getAttribute("data-chep")];
      Promise.resolve().then(function () { return navigator.clipboard.writeText(chu); })
        .then(function () { nut.textContent = "Đã sao chép"; })
        .catch(function () {
          /* Trình duyệt trong app chặn sao chép: bôi đen sẵn để khách tự chép */
          getSelection().selectAllChildren(nut.previousElementSibling);
          nut.textContent = "Giữ để chép";
        })
        .then(function () { setTimeout(function () { nut.textContent = "Sao chép"; }, 1800); });
    });
  });

  /* Tải sẵn ảnh QR: bảng chia sẻ của điện thoại chỉ mở được ngay lúc khách bấm, không chờ mạng được */
  function layAnhQR() {
    anhQR = null;
    fetch("/api/don?qr=1", { credentials: "same-origin" }).then(function (r) {
      if (!r.ok || (r.headers.get("content-type") || "").indexOf("image/") !== 0) throw new Error("HTTP " + r.status);
      return r.blob();
    }).then(function (b) {
      anhQR = new File([b], "qr-combo-skill." + (b.type.split("/")[1] || "png"), { type: b.type });
    }).catch(function () { /* lúc bấm Lưu sẽ hướng dẫn chụp màn hình */ });
  }
  $("luuQR").addEventListener("click", function () {
    var nut = this;
    function noi(chu) { nut.textContent = chu; setTimeout(function () { nut.textContent = "Lưu ảnh QR"; }, 2500); }
    if (!anhQR) { noi("Bạn chụp màn hình nhé"); return; }
    /* iPhone chỉ lưu được vào thư viện ảnh qua bảng chia sẻ */
    if (matchMedia("(pointer:coarse)").matches && navigator.canShare && navigator.canShare({ files: [anhQR] })) {
      navigator.share({ files: [anhQR] }).catch(function (e) { if (e.name !== "AbortError") noi("Bạn chụp màn hình nhé"); });
      return;
    }
    var a = tao("a"), url = URL.createObjectURL(anhQR);
    a.href = url; a.download = anhQR.name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
    noi("Đã lưu");
  });
  $("dungNgay").addEventListener("click", function () { $("ma").value = maMoi; $("formMa").requestSubmit(); $("nhap-ma").scrollIntoView(); });

  /* Tiếng Anh: chỉ tải từ điển khi khách chọn EN. Lựa chọn dùng chung với thu-vien.html. */
  function taiTiengAnh() {
    ["assets/i18n-en.js", "assets/goi-en.js", "assets/i18n.js"].forEach(function (src) {
      var s = document.createElement("script");
      s.src = src; s.async = false;
      if (src === "assets/i18n.js") s.onload = function () { window.GL_setLang("en"); };
      document.body.appendChild(s);
    });
  }
  var dangTai = false;
  try { dangTai = localStorage.getItem("gl-lang") === "en"; } catch (e) {}
  if (dangTai) taiTiengAnh();
  $("langToggle").setAttribute("data-gl-early", "1");
  $("langToggle").addEventListener("click", function () {
    if (window.GL_setLang) { window.GL_setLang(window.GL_lang() === "en" ? "vi" : "en", true); return; }
    if (dangTai) return;
    dangTai = true;
    try { localStorage.setItem("gl-lang", "en"); } catch (e) {}
    taiTiengAnh();
  });

  $("themeBtn").addEventListener("click", function () {
    var moi = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", moi);
    try { localStorage.setItem("gl-theme", moi); } catch (e) {}
  });

  $("tim").addEventListener("input", veLuoi);
  veNhom();
  veLuoi();
  goi("/api/kho", "GET").then(moKhoa).catch(function () { /* chưa nhập mã, giữ trang giới thiệu */ });
})();
