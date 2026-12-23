/* SePay gọi vào đây khi tài khoản có tiền. Trên SePay chọn kiểu xác thực "API Key".
   Trả 200 cho giao dịch không liên quan để SePay không gửi lại. */
const crypto = require("node:crypto");
const GOI = require("../assets/goi-cau-hinh.js");
const { api, bam, bien, maCuaDon, supabase, tra } = require("./_chung");

function dungKhoa(req) {
  const bamSo = (s) => crypto.createHash("sha256").update(s).digest();
  return crypto.timingSafeEqual(bamSo(req.headers.authorization || ""), bamSo("Apikey " + bien("TRAM_SEPAY_API_KEY")));
}

module.exports = api({
  POST: async function (req, res) {
    if (!dungKhoa(req)) return tra(res, 401, { success: false });
    const g = req.body || {};
    const m = /TRAM\s*([A-HJ-NP-Z2-9]{8})/i.exec((g.code || "") + " " + (g.content || ""));
    const so = Number(g.transferAmount);
    const taiKhoan = bien("TRAM_SO_TAI_KHOAN");
    const dungTaiKhoan = g.accountNumber === taiKhoan || g.subAccount === taiKhoan;
    if (g.transferType !== "in" || !dungTaiKhoan || !m || !Number.isSafeInteger(so) || so <= 0) return tra(res, 200, { success: true });
    if (!Number.isSafeInteger(Number(g.id)) || !g.id) return tra(res, 400, { success: false });

    const don = m[1].toUpperCase(), ma = maCuaDon(don);
    const kq = await supabase("/rest/v1/rpc/tram_nhan_tien", {
      p_sepay_id: Number(g.id), p_don_id: don, p_so_tien: so,
      p_ma_bam: bam("ma", ma), p_bon_so_cuoi: ma.slice(-4), p_so_ngay: GOI.soNgay
    });
    console.log("SePay", g.id, don, kq);
    tra(res, 200, { success: true });
  }
});
