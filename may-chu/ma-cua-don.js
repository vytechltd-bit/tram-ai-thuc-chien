/* Xem lại mã của một đơn đã trả tiền, để cấp lại cho khách làm mất mã.
   Cách dùng: TRAM_KHOA_BAM=... node may-chu/ma-cua-don.js ABCD2345
   Kiểm tra trước trong bảng tram_don rằng đơn đúng của khách và ma_id đã có giá trị. */
const { maCuaDon, vietMa } = require("../api/_chung");
const don = (process.argv[2] || "").toUpperCase().replace(/^TRAM/, "");
if (!/^[A-HJ-NP-Z2-9]{8}$/.test(don)) { console.error("Mã đơn gồm 8 ký tự."); process.exit(1); }
console.log(vietMa(maCuaDon(don)));
