const { api, bam, datPhien, docPhien, kiemTraPhien, supabase, tra } = require("./_chung");

module.exports = api({
  GET: async function (req, res) {
    const p = await kiemTraPhien(req);
    if (!p) return tra(res, 401);
    if (p.ma !== 200) return tra(res, p.ma);
    tra(res, 200, { khach: p.khach, hetHan: p.hetHan });
  },
  /* Thoát mã: gỡ luôn máy này khỏi mã, để dành lượt cho máy khác */
  DELETE: async function (req, res) {
    const p = docPhien(req);
    if (p) await supabase("/rest/v1/rpc/tram_thoat", { p_phien_bam: bam("phien", p) });
    datPhien(res, null);
    tra(res, 200);
  }
});
