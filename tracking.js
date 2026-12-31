/**
 * قياس إعلانات Google: ضغطات الاتصال والواتساب.
 *
 * الصق القيم الثلاث من: إعلانات Google > الأهداف > الإحالات الناجحة.
 * ما دامت adsId فارغة لا يُحمَّل أي شيء من Google ولا يُرسل أي قياس.
 */
(function () {
  "use strict";

  var config = {
    adsId: "AW-17951220829",
    callLabel: "Jf40CPiWndkdEN3I5-9C", // ضغط اتصال من الموقع
    whatsappLabel: "MOPeCPuWndkdEN3I5-9C", // ضغط واتساب من الموقع
  };

  if (!config.adsId) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = window.gtag || gtag;
  window.gtag("js", new Date());
  window.gtag("config", config.adsId);

  var tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(config.adsId);
  document.head.appendChild(tag);

  function track(label) {
    if (label) window.gtag("event", "conversion", { send_to: config.adsId + "/" + label });
  }

  document.addEventListener(
    "click",
    function (event) {
      var link = event.target.closest && event.target.closest("a[href]");
      if (!link) return;
      if (link.protocol === "tel:") track(config.callLabel);
      else if (link.hostname === "wa.me") track(config.whatsappLabel);
    },
    true,
  );

  // نموذج التواصل يفتح واتساب عند الإرسال، فيُحسب ضغطة واتساب.
  document.addEventListener(
    "submit",
    function (event) {
      if (event.target.matches(".contact-form")) track(config.whatsappLabel);
    },
    true,
  );
})();
