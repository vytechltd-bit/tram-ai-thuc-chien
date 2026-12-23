/* Thông tin gói, dùng chung cho trang và máy chủ nên giá hiển thị luôn khớp giá thu.
   Giá trị null hiện thành ô "chờ chốt". Khi gia hoặc thoiHan còn null, trang chưa nhận thanh toán. */
(function (goc) {
  var GOI = {
    ten: "Kho Skill Thực Chiến",
    giaGoc: 1999000, // giá gạch ngang, chỉ để hiển thị; null là không hiện giảm giá
    gia: 999000,     // giá bán, máy chủ thu đúng số này
    thoiHan: "Dùng vĩnh viễn", // chữ hiển thị
    soNgay: null,    // số ngày mã còn hạn, ví dụ 365; null là không hết hạn
    zalo: "https://zalo.me/0968126922"
  };
  if (typeof module === "object" && module.exports) module.exports = GOI; else goc.TRAM_GOI = GOI;
})(this);
