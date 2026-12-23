/* Cấp link tải tạm từ kho riêng (bucket "tram-goi" để chế độ private trên Supabase Storage).
   Từng món: skills/<slug>.zip. Cả kho: kho-skill-thuc-chien.zip. */
const { api, kiemTraPhien, supabase, tra } = require("./_chung");
const KHO = "tram-goi", HAN_GIAY = 120;

module.exports = api({
  POST: async function (req, res) {
    const p = await kiemTraPhien(req);
    if (!p) return tra(res, 401);
    if (p.ma !== 200) return tra(res, p.ma);

    const than = req.body || {}, slug = String(than.slug || "");
    if (than.tatCa !== true && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) return tra(res, 400);
    const file = than.tatCa === true ? "kho-skill-thuc-chien.zip" : "skills/" + slug + ".zip";

    const d = await supabase("/storage/v1/object/sign/" + KHO + "/" + file, { expiresIn: HAN_GIAY });
    await supabase("/rest/v1/tram_luot_tai", { ma_id: p.id, mon: than.tatCa === true ? "tat-ca" : slug });
    const goc = process.env.SUPABASE_URL.replace(/\/$/, "");
    tra(res, 200, { url: goc + "/storage/v1" + d.signedURL + "&download=" + encodeURIComponent(file.split("/").pop()) });
  }
});
