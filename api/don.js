const crypto = require("node:crypto");
const GOI = require("../assets/goi-cau-hinh.js");
const { coGuiKhach } = require("./_email");
const { api, bam, bien, chuNgauNhien, datPhien, docPhien, maCuaDon, supabase, tra, vietMa } = require("./_chung");

/* Số tài khoản chỉ nằm trong biến môi trường và chỉ hiện sau khi khách bấm mua */
function thongTinDon(id, soTien, daNhan) {
  const nganHang = bien("TRAM_NGAN_HANG"), so = bien("TRAM_SO_TAI_KHOAN"), ten = bien("TRAM_CHU_TAI_KHOAN");
  const noiDung = "TRAM" + id;
  const q = new URLSearchParams({ acc: so, bank: nganHang, amount: String(soTien - daNhan), des: noiDung, template: "qronly" });
  return { soTien, daNhan, noiDung, nganHang, soTaiKhoan: so, chuTaiKhoan: ten, qr: "https://vietqr.app/img?" + q };
}

/* Ảnh QR nằm ở tên miền khác nên trình duyệt không cho lưu thẳng, phải chuyển qua đây */
async function guiAnhQR(res, url) {
  const r = await fetch(url, { signal: AbortSignal.timeout(8000) });
  const kieu = r.headers.get("content-type") || "";
  if (!r.ok || !kieu.startsWith("image/")) throw new Error("Ảnh QR " + r.status + " " + kieu);
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", kieu);
  res.status(200).send(Buffer.from(await r.arrayBuffer()));
}

module.exports = api({
  GET: async function (req, res) {
    const p = docPhien(req, "tram_don");
    const d = p && await supabase("/rest/v1/rpc/tram_xem_don", { p_phien_bam: bam("don", p) });
    if (!d) return tra(res, 404);
    if (req.query && req.query.qr) return d.daTra ? tra(res, 404) : guiAnhQR(res, thongTinDon(d.id, d.soTien, d.daNhan).qr);
    if (d.daTra) return tra(res, 200, { ma: vietMa(maCuaDon(d.id)) });
    tra(res, 200, thongTinDon(d.id, d.soTien, d.daNhan));
  },
  POST: async function (req, res) {
    if (!Number.isInteger(GOI.gia) || GOI.gia <= 0 || !GOI.thoiHan) return tra(res, 503);
    const lienHe = GOI.chuanLienHe(req.body && req.body.lienHe);
    if (!lienHe) return tra(res, 400);
    const id = chuNgauNhien(8), phien = crypto.randomBytes(32).toString("hex");
    const don = thongTinDon(id, GOI.gia, 0);
    const kq = await supabase("/rest/v1/rpc/tram_tao_don", {
      p_id: id, p_phien_bam: bam("don", phien), p_lien_he: lienHe, p_so_tien: GOI.gia,
      p_ip_bam: bam("ip", req.headers["x-real-ip"] || "khong-ro")
    });
    if (kq.ma !== 200) return tra(res, kq.ma);
    datPhien(res, phien, "tram_don");
    tra(res, 200, Object.assign(don, { guiEmail: coGuiKhach(lienHe) }));
  }
});
