/* Thông tin gói, dùng chung cho trang và máy chủ nên giá hiển thị luôn khớp giá thu.
   Giá trị null hiện thành ô "chờ chốt". Khi gia hoặc thoiHan còn null, trang chưa nhận thanh toán. */
(function (goc) {
  var GOI = {
    ten: null,       // ví dụ "Gói Trạm AI Trọn Bộ"
    gia: 999000,     // số tiền đồng
    thoiHan: null,   // chữ hiển thị, ví dụ "Dùng trọn đời" hoặc "Dùng trong 1 năm"
    soNgay: null,    // số ngày mã còn hạn, ví dụ 365; null là không hết hạn
    zalo: "https://zalo.me/0968126922"
  };
  if (typeof module === "object" && module.exports) module.exports = GOI; else goc.TRAM_GOI = GOI;
})(this);
