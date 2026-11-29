/**
 * بصمة كود اللوحة على القرص. الخادم يحسبها عند تشغيله ويعرضها على /api/version،
 * والمشغّل (tools/start.js) يقارنها بالكود الحالي: إن اختلفت — لأن تحديثًا وصل
 * أثناء عمل اللوحة (مثلًا عبر مزامنة النشر) — يعيد تشغيل اللوحة بالكود الجديد.
 * لا تعتمد على أي مكتبة خارجية لأن المشغّل يستدعيها قبل تثبيت الحزم أحيانًا.
 */
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..", "..");
const TARGETS = ["server", "package.json", "package-lock.json"];

function walk(abs, out) {
  let stat;
  try {
    stat = fs.statSync(abs);
  } catch {
    return;
  }
  if (stat.isDirectory()) {
    if (path.basename(abs) === "node_modules") return;
    for (const name of fs.readdirSync(abs).sort()) walk(path.join(abs, name), out);
  } else if (stat.isFile()) {
    out.push(abs);
  }
}

function codeVersion() {
  const files = [];
  for (const t of TARGETS) walk(path.join(ROOT, t), files);
  const hash = crypto.createHash("sha1");
  for (const file of files) {
    hash.update(path.relative(ROOT, file).replace(/\\/g, "/"));
    hash.update("\0");
    try {
      hash.update(fs.readFileSync(file));
    } catch {
      /* unreadable file: name alone still counts */
    }
    hash.update("\0");
  }
  return hash.digest("hex").slice(0, 16);
}

module.exports = { codeVersion };
