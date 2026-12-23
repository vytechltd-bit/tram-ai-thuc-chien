/* Tách assets/reviews-data.js thành từng file nhỏ để trang chỉ tải bài review khi người dùng mở.
   Chạy lại sau mỗi lần sửa reviews-data.js:  node tools/split-reviews.js
   Kết quả:
     assets/reviews-index.js    danh sách slug có bài review, tải cùng trang
     assets/reviews/<slug>.js   nội dung từng bài, tải khi mở trang chi tiết */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const assets = path.join(__dirname, "..", "assets");
const outDir = path.join(assets, "reviews");

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(assets, "reviews-data.js"), "utf8"), sandbox);
const reviews = sandbox.window.REVIEWS;
const slugs = Object.keys(reviews);

const bad = slugs.filter((s) => !/^[a-z0-9-]+$/.test(s));
if (!slugs.length || bad.length) {
  console.error(slugs.length ? "Slug không dùng làm tên file được: " + bad.join(", ") : "Không đọc được bài review nào.");
  process.exit(1);
}

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir);
for (const slug of slugs) {
  fs.writeFileSync(
    path.join(outDir, slug + ".js"),
    "window.REVIEWS[" + JSON.stringify(slug) + "] = " + JSON.stringify(reviews[slug]) + ";\n"
  );
}
fs.writeFileSync(
  path.join(assets, "reviews-index.js"),
  "window.REVIEWS = {};\nwindow.REVIEW_SLUGS = " + JSON.stringify(slugs) + ";\n"
);
console.log("Đã tách " + slugs.length + " bài review.");
