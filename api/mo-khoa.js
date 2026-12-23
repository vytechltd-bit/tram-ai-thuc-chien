const crypto = require("node:crypto");
const { api, bam, chuanHoa, datPhien, docPhien, supabase, tra } = require("./_chung");

module.exports = api({
  POST: async function (req, res) {
    const ma = chuanHoa(req.body && req.body.ma);
    if (!ma) return tra(res, 404);
    const cu = docPhien(req), moi = crypto.randomBytes(32).toString("hex");
    /* Vercel tự đặt x-real-ip, khách không giả được */
    const ip = req.headers["x-real-ip"] || "khong-ro";
    const kq = await supabase("/rest/v1/rpc/tram_mo_khoa", {
      p_ma_bam: bam("ma", ma),
      p_phien_bam: bam("phien", moi),
      p_phien_cu: cu ? bam("phien", cu) : null,
      p_ip_bam: bam("ip", ip)
    });
    if (kq.ma !== 200) return tra(res, kq.ma);
    datPhien(res, moi);
    tra(res, 200, { khach: kq.khach, hetHan: kq.hetHan });
  }
});
