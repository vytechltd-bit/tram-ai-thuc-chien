/* Phần dùng chung của các API. Tên file bắt đầu bằng "_" nên Vercel không mở thành đường dẫn. */
const crypto = require("node:crypto");

/* 32 ký tự, bỏ I O 0 1 cho khỏi nhầm khi đọc */
const BANG_CHU = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const MOT_NAM = 60 * 60 * 24 * 365;

function bien(ten) {
  const v = process.env[ten];
  if (!v) throw new Error("Thiếu biến môi trường " + ten);
  return v;
}

/* Băm có khóa: lộ cơ sở dữ liệu cũng không dò ngược ra mã được */
function bam(loai, s) {
  return crypto.createHmac("sha256", bien("TRAM_KHOA_BAM")).update(loai + ":" + s).digest("hex");
}

/* Giữ khớp với chuanHoa() trong assets/goi.js */
function chuanHoa(s) {
  let c = String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (c.startsWith("TRAM")) c = c.slice(4);
  return c.length === 12 ? c : null;
}

/* Có "than" thì gửi POST, không có thì GET */
async function supabase(duong, than) {
  const khoa = bien("SUPABASE_SERVICE_ROLE_KEY");
  const r = await fetch(bien("SUPABASE_URL").replace(/\/$/, "") + duong, {
    method: than ? "POST" : "GET",
    headers: { apikey: khoa, Authorization: "Bearer " + khoa, "Content-Type": "application/json" },
    body: than && JSON.stringify(than)
  });
  if (!r.ok) throw new Error("Supabase " + r.status + " " + duong + ": " + (await r.text()).slice(0, 300));
  const chu = await r.text();
  return chu ? JSON.parse(chu) : null;
}

function chuNgauNhien(soKyTu, nguon) {
  return Array.from(nguon || crypto.randomBytes(soKyTu)).slice(0, soKyTu).map((b) => BANG_CHU[b & 31]).join("");
}
/* Mã tính ra từ mã đơn và khóa bí mật, nên không cần lưu mã gốc mà vẫn cho khách xem lại được */
function maCuaDon(donId) { return chuNgauNhien(12, Buffer.from(bam("ma-cua-don", donId), "hex")); }
function vietMa(ma) { return "TRAM-" + ma.match(/.{4}/g).join("-"); }

/* Hai cookie: tram_phien (đã nhập mã) và tram_don (đang mua) */
function docPhien(req, ten = "tram_phien") {
  const m = new RegExp("(?:^|;\\s*)" + ten + "=([a-f0-9]{64})(?:;|$)").exec(req.headers.cookie || "");
  return m ? m[1] : null;
}
function datPhien(res, giaTri, ten = "tram_phien") {
  res.setHeader("Set-Cookie", `${ten}=${giaTri || ""}; Path=/api; HttpOnly; Secure; SameSite=Strict; Max-Age=${giaTri ? MOT_NAM : 0}`);
}

/* Trả thông tin phiên {ma, id, khach, hetHan}, hoặc null nếu chưa nhập mã */
async function kiemTraPhien(req) {
  const p = docPhien(req);
  return p ? supabase("/rest/v1/rpc/tram_phien", { p_phien_bam: bam("phien", p) }) : null;
}

function tra(res, ma, than) {
  res.setHeader("Cache-Control", "no-store");
  res.status(ma).json(than || {});
}

/* Bọc handler: chặn sai phương thức, giấu chi tiết lỗi với khách, ghi lỗi vào nhật ký Vercel */
function api(cach) {
  return async function (req, res) {
    const lam = cach[req.method];
    if (!lam) { res.setHeader("Allow", Object.keys(cach).join(", ")); return tra(res, 405); }
    if (req.method === "POST" && !/^application\/json/i.test(req.headers["content-type"] || "")) return tra(res, 415);
    try { await lam(req, res); }
    catch (e) { console.error(e); tra(res, 500); }
  };
}

module.exports = { api, bam, bien, chuNgauNhien, chuanHoa, datPhien, docPhien, kiemTraPhien, maCuaDon, supabase, tra, vietMa };
