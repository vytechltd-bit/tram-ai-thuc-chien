/* SePay gọi vào đây khi tài khoản có tiền. Trên SePay chọn kiểu xác thực "API Key".
   Trả 200 cho giao dịch không liên quan để SePay không gửi lại. */
const crypto = require("node:crypto");
const GOI = require("../assets/goi-cau-hinh.js");
const { api, bam, bien, maCuaDon, supabase, tra, vietMa } = require("./_chung");
const { baoChu, guiMa, tien } = require("./_email");

function dungKhoa(req) {
  const bamSo = (s) => crypto.createHash("sha256").update(s).digest();
  return crypto.timingSafeEqual(bamSo(req.headers.authorization || ""), bamSo("Apikey " + bien("TRAM_SEPAY_API_KEY")));
}

/* Tiền đã ghi xong mới gọi. Email lỗi thì chỉ ghi nhật ký, không để SePay hiểu là nhận tiền thất bại. */
async function baoTin(viec) {
  for (const kq of await Promise.allSettled(viec)) if (kq.status === "rejected") console.error("Email", kq.reason);
}

const TIN = {
  "da-cap-ma": ["Có đơn mới", "Khách đã trả đủ, mã đã cấp tự động."],
  "thieu-tien": ["Khách chuyển thiếu", "Trang đã báo khách chuyển bù. Chưa cấp mã."],
  "da-tra-tu-truoc": ["Khách chuyển dư", "Đơn này đã trả đủ từ trước, cần xem lại để hoàn tiền."],
  "khong-co-don": ["Tiền vào không khớp đơn", "Mã đơn trong nội dung không tồn tại, cần xử lý tay."]
};

module.exports = api({
  POST: async function (req, res) {
    if (!dungKhoa(req)) return tra(res, 401, { success: false });
    const g = req.body || {};
    const m = /TRAM\s*([A-HJ-NP-Z2-9]{8})/i.exec((g.code || "") + " " + (g.content || ""));
    const so = Number(g.transferAmount);
    const taiKhoan = bien("TRAM_SO_TAI_KHOAN");
    const dungTaiKhoan = g.accountNumber === taiKhoan || g.subAccount === taiKhoan;
    if (g.transferType !== "in" || !dungTaiKhoan || !Number.isSafeInteger(so) || so <= 0) return tra(res, 200, { success: true });
    if (!Number.isSafeInteger(Number(g.id)) || !g.id) return tra(res, 400, { success: false });
    const giaoDich = ["Số tiền: " + tien(so), "Nội dung: " + String(g.content || "").slice(0, 200), "Mã giao dịch SePay: " + g.id];
    if (!m) {
      /* Tiền riêng của chủ tài khoản thì bỏ qua, chỉ báo khi giống tiền mua gói */
      if (so === GOI.gia || /TRAM/i.test(g.content || "")) {
        await baoTin([baoChu("Tiền vào không rõ đơn: " + tien(so), ["Không đọc được mã đơn trong nội dung, cần xử lý tay.", ""].concat(giaoDich), g.id)]);
      }
      return tra(res, 200, { success: true });
    }

    const don = m[1].toUpperCase(), ma = maCuaDon(don);
    const kq = await supabase("/rest/v1/rpc/tram_nhan_tien", {
      p_sepay_id: Number(g.id), p_don_id: don, p_so_tien: so,
      p_ma_bam: bam("ma", ma), p_bon_so_cuoi: ma.slice(-4), p_so_ngay: GOI.soNgay
    });
    console.log("SePay", g.id, don, kq);
    if (TIN[kq]) {
      const d = await supabase("/rest/v1/tram_don?select=lien_he&id=eq." + don).catch((e) => { console.error(e); return []; });
      const lienHe = d[0] ? d[0].lien_he : "không rõ";
      const viec = [baoChu(TIN[kq][0] + ": " + tien(so), [TIN[kq][1], "", "Khách: " + lienHe, "Đơn: TRAM" + don].concat(giaoDich), g.id)];
      if (kq === "da-cap-ma") viec.push(guiMa(lienHe, vietMa(ma), g.id));
      await baoTin(viec);
    }
    tra(res, 200, { success: true });
  }
});
