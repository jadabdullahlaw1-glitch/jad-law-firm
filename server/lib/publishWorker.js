/**
 * عملية نشر مستقلة: الخادم يشغّلها من القرص عند كل ضغطة «نشر»، فتعمل دائمًا
 * بأحدث كود — حتى لو كانت اللوحة نفسها تعمل منذ أيام بنسخة أقدم.
 * ترسل حالتها للخادم سطرًا بسطر (JSON) عبر stdout.
 */
const gitPublish = require("./gitPublish");

const job = { step: "check", progress: null, size: "", log: [], updatedAt: Date.now() };
let lastSent = 0;

function send(extra) {
  process.stdout.write(`${JSON.stringify({ job, ...extra })}\n`);
  lastSent = job.updatedAt;
}

const ticker = setInterval(() => {
  if (job.updatedAt !== lastSent) send();
}, 250);

gitPublish
  .runPublishSafely(job)
  .then((result) => {
    clearInterval(ticker);
    send({ result });
    process.exitCode = 0;
  })
  .catch((err) => {
    clearInterval(ticker);
    send({ result: { ok: false, code: "git", error: String((err && err.message) || err).slice(0, 600), failedStep: job.step } });
  });
