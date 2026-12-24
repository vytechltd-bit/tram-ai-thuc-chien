/* Gửi email qua Resend. Thiếu biến môi trường thì bỏ qua, việc bán và cấp mã vẫn chạy bình thường.
     TRAM_RESEND_KEY  khóa API của Resend
     TRAM_EMAIL_BAO   email của chủ trang, nhận tin có đơn hoặc tiền cần xử lý
     TRAM_EMAIL_GUI   địa chỉ gửi, ví dụ "Trạm AI <ma@ten-mien>". Tên miền phải xác minh trên Resend
                      thì mới gửi được cho khách; chưa có biến này thì chỉ báo cho chủ trang. */
const GOI = require("../assets/goi-cau-hinh.js");
const TRANG = "https://tramaithucchien.vercel.app/goi.html";

function coGuiKhach(lienHe) {
  return !!(process.env.TRAM_RESEND_KEY && process.env.TRAM_EMAIL_GUI && String(lienHe || "").includes("@"));
}

async function gui(den, tieuDe, dong, khoaTrung) {
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    signal: AbortSignal.timeout(6000),
    headers: {
      Authorization: "Bearer " + process.env.TRAM_RESEND_KEY,
      "Content-Type": "application/json",
      "Idempotency-Key": khoaTrung
    },
    body: JSON.stringify({
      from: process.env.TRAM_EMAIL_GUI || "Tram AI <onboarding@resend.dev>",
      to: [den], subject: tieuDe, text: dong.join("\n")
    })
  });
  if (!r.ok) throw new Error("Resend " + r.status + ": " + (await r.text()).slice(0, 200));
}

function tien(n) { return Number(n).toLocaleString("vi-VN") + "đ"; }

async function guiMa(lienHe, ma, sepayId) {
  if (!coGuiKhach(lienHe)) return;
  await gui(lienHe, "Mã mở khóa " + GOI.ten, [
    "Chào bạn,", "",
    "Trạm AI đã nhận được tiền. Đây là mã của bạn:", "", ma, "",
    "Mở trang " + TRANG + "#nhap-ma rồi nhập mã để tải cả kho.",
    "Mã là của riêng bạn, vui lòng không chia sẻ.", "",
    "Cần hỗ trợ, bạn nhắn Zalo: " + GOI.zalo
  ], "tram-khach-" + sepayId);
}

async function baoChu(tieuDe, dong, sepayId) {
  if (!process.env.TRAM_RESEND_KEY || !process.env.TRAM_EMAIL_BAO) return;
  await gui(process.env.TRAM_EMAIL_BAO, tieuDe, dong, "tram-chu-" + sepayId);
}

module.exports = { baoChu, coGuiKhach, guiMa, tien };
